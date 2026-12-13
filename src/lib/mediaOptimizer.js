const SUPABASE_FREE_MAX_BYTES = 48 * 1024 * 1024 // Stay safely under Supabase Free Tier 50MB limit
const IMAGE_MAX_DIMENSION = 1920
const IMAGE_TARGET_MAX_BYTES = 1.2 * 1024 * 1024
const VIDEO_SKIP_THRESHOLD_BYTES = 6 * 1024 * 1024
const VIDEO_MAX_DIMENSION = 1280
const VIDEO_TARGET_BITRATE = 1_400_000

export function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  const val = bytes / Math.pow(1024, idx)
  return `${val >= 10 || idx === 0 ? Math.round(val) : val.toFixed(1)} ${units[idx]}`
}

function replaceExtension(filename, newExt) {
  const dot = filename.lastIndexOf('.')
  const base = dot > 0 ? filename.slice(0, dot) : filename
  return `${base}.${newExt}`
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new window.Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not decode image'))
    }
    img.src = url
  })
}

function canvasToBlob(canvas, mimeType, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality)
  })
}

async function encodeImagePass(img, maxDim, quality) {
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height))
  const width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale))
  const height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, 0, 0, width, height)

  let blob = await canvasToBlob(canvas, 'image/webp', quality)
  let ext = 'webp'
  let mime = 'image/webp'

  if (!blob || blob.type !== 'image/webp') {
    blob = await canvasToBlob(canvas, 'image/jpeg', quality)
    ext = 'jpg'
    mime = 'image/jpeg'
  }

  return blob ? { blob, ext, mime } : null
}

/**
 * Automatically resizes and compresses raster images to WebP (with JPEG fallback).
 * Preserves SVG and GIF files untouched, and keeps the original if compression isn't smaller.
 */
export async function optimizeImage(file) {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml' || file.type === 'image/gif') {
    return file
  }

  try {
    const img = await loadImage(file)
    let result = await encodeImagePass(img, IMAGE_MAX_DIMENSION, 0.82)

    if (result && result.blob.size > IMAGE_TARGET_MAX_BYTES) {
      const smaller = await encodeImagePass(img, 1440, 0.72)
      if (smaller && smaller.blob.size < result.blob.size) {
        result = smaller
      }
    }

    if (!result || result.blob.size >= file.size) {
      return file
    }

    return new File([result.blob], replaceExtension(file.name, result.ext), {
      type: result.mime,
      lastModified: Date.now(),
    })
  } catch {
    return file
  }
}

function pickSupportedVideoMime() {
  if (typeof MediaRecorder === 'undefined') return null
  const candidates = [
    { mime: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4', type: 'video/mp4' },
    { mime: 'video/webm;codecs=vp9,opus', ext: 'webm', type: 'video/webm' },
    { mime: 'video/webm;codecs=vp8,opus', ext: 'webm', type: 'video/webm' },
    { mime: 'video/webm', ext: 'webm', type: 'video/webm' },
  ]
  return candidates.find((c) => MediaRecorder.isTypeSupported(c.mime)) || null
}

/**
 * Automatically downscales and re-encodes large videos (> 6 MB) to 720p using MediaRecorder.
 * Falls back safely to the original file if already small or if browser transcoding is unsupported.
 */
export async function optimizeVideo(file, { onProgress } = {}) {
  if (!file.type.startsWith('video/') || file.size <= VIDEO_SKIP_THRESHOLD_BYTES) {
    return file
  }

  const format = pickSupportedVideoMime()
  if (!format || typeof document === 'undefined') {
    return file
  }

  const url = URL.createObjectURL(file)
  const video = document.createElement('video')
  video.muted = true
  video.playsInline = true
  video.preload = 'auto'
  video.src = url

  try {
    await new Promise((resolve, reject) => {
      video.onloadedmetadata = resolve
      video.onerror = () => reject(new Error('Could not load video metadata'))
    })

    const srcW = video.videoWidth || 1280
    const srcH = video.videoHeight || 720
    const scale = Math.min(1, VIDEO_MAX_DIMENSION / Math.max(srcW, srcH))
    // Keep even dimensions for video encoders
    const width = Math.max(2, Math.round((srcW * scale) / 2) * 2)
    const height = Math.max(2, Math.round((srcH * scale) / 2) * 2)

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx || typeof canvas.captureStream !== 'function') {
      return file
    }

    const canvasStream = canvas.captureStream(24)
    const tracks = [...canvasStream.getVideoTracks()]

    // Preserve audio track when browser supports video.captureStream
    const sourceStream = typeof video.captureStream === 'function'
      ? video.captureStream()
      : typeof video.mozCaptureStream === 'function'
        ? video.mozCaptureStream()
        : null
    if (sourceStream) {
      tracks.push(...sourceStream.getAudioTracks())
    }

    const combinedStream = new MediaStream(tracks)
    const recorder = new MediaRecorder(combinedStream, {
      mimeType: format.mime,
      videoBitsPerSecond: VIDEO_TARGET_BITRATE,
      audioBitsPerSecond: 96_000,
    })

    const chunks = []
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data)
    }

    const stopped = new Promise((resolve) => {
      recorder.onstop = resolve
    })

    let rafId = 0
    const drawFrame = () => {
      if (video.paused || video.ended) return
      ctx.drawImage(video, 0, 0, width, height)
      if (onProgress && video.duration > 0) {
        onProgress(Math.min(99, Math.round((video.currentTime / video.duration) * 100)))
      }
      rafId = requestAnimationFrame(drawFrame)
    }

    recorder.start(500)
    await video.play()
    drawFrame()

    await new Promise((resolve, reject) => {
      video.onended = resolve
      video.onerror = () => reject(new Error('Video playback interrupted during optimization'))
    })

    cancelAnimationFrame(rafId)
    if (recorder.state !== 'inactive') recorder.stop()
    await stopped

    const compressedBlob = new Blob(chunks, { type: format.type })
    if (!compressedBlob.size || compressedBlob.size >= file.size) {
      return file
    }

    return new File([compressedBlob], replaceExtension(file.name, format.ext), {
      type: format.type,
      lastModified: Date.now(),
    })
  } catch {
    return file
  } finally {
    video.pause()
    video.removeAttribute('src')
    URL.revokeObjectURL(url)
  }
}

export async function optimizeMediaFile(file, { onProgress } = {}) {
  const originalSize = file.size
  let optimizedFile = file

  if (file.type.startsWith('image/')) {
    optimizedFile = await optimizeImage(file)
  } else if (file.type.startsWith('video/')) {
    optimizedFile = await optimizeVideo(file, { onProgress })
  }

  if (optimizedFile.size > SUPABASE_FREE_MAX_BYTES) {
    throw new Error(
      `${file.name} (${formatBytes(optimizedFile.size)}) exceeds the 50 MB Supabase Free Tier upload limit.`
    )
  }

  return {
    file: optimizedFile,
    originalSize,
    optimizedSize: optimizedFile.size,
    wasOptimized: optimizedFile.size < originalSize,
  }
}

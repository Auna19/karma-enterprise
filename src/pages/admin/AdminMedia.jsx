import { useEffect, useState, useRef } from 'react'
import { Upload, Trash2, Search, Image } from 'lucide-react'
import { uploadMedia, getMediaLibrary, deleteMedia } from '../../lib/api.js'
import { formatBytes } from '../../lib/mediaOptimizer.js'
import toast from 'react-hot-toast'
import styles from './AdminMedia.module.css'

export default function AdminMedia() {
  const [media, setMedia] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')
  const [progress, setProgress] = useState(0)
  const inputRef = useRef()

  useEffect(() => { load() }, [search])

  async function load() {
    setLoading(true)
    try {
      const data = await getMediaLibrary(search)
      setMedia(data)
    } catch { toast.error('Failed to load media') }
    finally { setLoading(false) }
  }

  async function handleUpload(files) {
    if (!files.length) return
    setUploading(true)
    const total = files.length
    let done = 0
    let totalSaved = 0
    const errors = []

    for (const file of files) {
      // Validate type and pre-optimization size (optimizer will shrink below Supabase 50MB limit)
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
        errors.push(`${file.name}: unsupported file type`)
        done++; continue
      }
      if (file.size > 200 * 1024 * 1024) {
        errors.push(`${file.name}: file too large (max 200MB before optimization)`)
        done++; continue
      }
      try {
        await uploadMedia(file, 'media', {
          onProgress: (pct) => {
            const overall = Math.round(((done + pct / 100) / total) * 100)
            setProgress(overall)
          },
          onOptimized: ({ originalSize, optimizedSize, wasOptimized }) => {
            if (wasOptimized) totalSaved += (originalSize - optimizedSize)
          },
        })
        done++
        setProgress(Math.round((done / total) * 100))
      } catch (err) {
        errors.push(err?.message || `${file.name}: upload failed`)
        done++
      }
    }

    setUploading(false)
    setProgress(0)
    if (errors.length) {
      toast.error(errors[0])
    } else if (totalSaved > 0) {
      toast.success(`${total} file(s) uploaded (saved ${formatBytes(totalSaved)})`)
    } else {
      toast.success(`${total} file(s) uploaded successfully`)
    }
    load()
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete "${item.filename}"? This cannot be undone.`)) return
    try {
      await deleteMedia(item.id, item.storage_path)
      setMedia(m => m.filter(x => x.id !== item.id))
      toast.success('Media deleted')
    } catch { toast.error('Failed to delete media') }
  }

  function handleDrop(e) {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    handleUpload(files)
  }

  function handleDragOver(e) { e.preventDefault() }

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h1 className={styles.title}>Media Library</h1>
          <p className={styles.sub}>{media.length} file{media.length !== 1 ? 's' : ''} in library</p>
        </div>
        <button className="btn-primary" onClick={() => inputRef.current?.click()}>
          <Upload size={16} /> Upload Files
        </button>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          style={{ display:'none' }}
          onChange={e => handleUpload(Array.from(e.target.files))}
        />
      </div>

      {/* Upload drop zone */}
      <div
        className={styles.dropZone}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => inputRef.current?.click()}
      >
        {uploading ? (
          <div className={styles.uploadProgress}>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `${progress}%` }} />
            </div>
            <span>Optimizing & uploading... {progress}%</span>
          </div>
        ) : (
          <>
            <Upload size={24} />
            <span>Drag & drop files here, or click to select</span>
            <span className={styles.dropSub}>JPG, PNG, WebP, MP4 · Auto-optimized before upload (max 200MB input, 50MB final)</span>
          </>
        )}
      </div>

      {/* Search */}
      <div className={styles.searchWrap}>
        <Search size={16} className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          placeholder="Search files..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Grid */}
      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:'40px' }}><div className="spinner" /></div>
      ) : media.length === 0 ? (
        <div className={styles.empty}>
          <Image size={40} />
          <p>No media files. Upload your event photos and videos above.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {media.map(item => (
            <div key={item.id} className={styles.mediaItem}>
              {item.mime_type?.startsWith('video') ? (
                <video src={item.url} className={styles.mediaThumbnail} />
              ) : (
                <img src={item.url} alt={item.filename} className={styles.mediaThumbnail} loading="lazy" />
              )}
              <div className={styles.mediaOverlay}>
                <span className={styles.mediaFilename}>{item.filename}</span>
                <span className={styles.mediaSize}>{Math.round(item.size_bytes / 1024)}KB</span>
                <div className={styles.mediaActions}>
                  <button
                    className={styles.copyBtn}
                    onClick={() => { navigator.clipboard.writeText(item.url); toast.success('URL copied!') }}
                    title="Copy URL"
                  >
                    Copy URL
                  </button>
                  <button
                    className={styles.delBtn}
                    onClick={() => handleDelete(item)}
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

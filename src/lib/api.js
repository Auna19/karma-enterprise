import { supabase } from './supabase.js'
import { optimizeMediaFile } from './mediaOptimizer.js'

// ─── Auth ───────────────────────────────────────────
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getSession() {
  const { data: { session } } = await supabase.auth.getSession()
  return session
}

export async function resetPassword(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/admin/reset-password`,
  })
  if (error) throw error
}

export async function updatePassword(newPassword) {
  const { error } = await supabase.auth.updateUser({ password: newPassword })
  if (error) throw error
}

// ─── Enquiries ──────────────────────────────────────
export async function submitEnquiry(data) {
  const dbPromise = supabase.from('enquiries').insert([{
    full_name: data.fullName,
    phone: data.phone,
    email: data.email,
    event_type: data.eventType,
    event_package: data.eventPackage || null,
    event_date: data.eventDate || null,
    event_location: data.eventLocation,
    guest_count: data.guestCount || null,
    message: data.message,
    status: 'new',
  }])

  const emailPromise = fetch('/api/send-enquiry-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  const [dbRes, emailRes] = await Promise.allSettled([dbPromise, emailPromise])

  let dbSaved = false
  let dbError = null
  if (dbRes.status === 'fulfilled') {
    if (dbRes.value.error) dbError = dbRes.value.error
    else dbSaved = true
  } else {
    dbError = dbRes.reason
  }

  let emailSent = false
  let emailError = null
  if (emailRes.status === 'fulfilled') {
    const res = emailRes.value
    const json = await res.json().catch(() => ({}))
    if (res.ok && json.sent) emailSent = true
    else emailError = json.error || `HTTP ${res.status}`
  } else {
    emailError = emailRes.reason?.message || 'Network error'
  }

  if (!dbSaved && !emailSent) {
    console.error('Enquiry submission failed:', { dbError, emailError })
    throw new Error(emailError || dbError?.message || 'Could not submit enquiry')
  }
}

export async function getEnquiries({ status, search } = {}) {
  let query = supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false })
  if (status && status !== 'all') query = query.eq('status', status)
  if (search) query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`)
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function updateEnquiryStatus(id, status) {
  const { error } = await supabase.from('enquiries').update({ status }).eq('id', id)
  if (error) throw error
}

export async function updateEnquiryNote(id, notes) {
  const { error } = await supabase.from('enquiries').update({ notes }).eq('id', id)
  if (error) throw error
}

export async function deleteEnquiry(id) {
  const { error } = await supabase.from('enquiries').delete().eq('id', id)
  if (error) throw error
}

// ─── Services ───────────────────────────────────────
export async function getServices(publishedOnly = true) {
  let query = supabase.from('services').select('*').order('sort_order')
  if (publishedOnly) query = query.eq('published', true)
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function upsertService(service) {
  const { data, error } = await supabase.from('services').upsert(service).select().single()
  if (error) throw error
  return data
}

export async function deleteService(id) {
  const { error } = await supabase.from('services').delete().eq('id', id)
  if (error) throw error
}

// ─── Portfolio ──────────────────────────────────────
export async function getPortfolioItems(publishedOnly = true) {
  let query = supabase.from('portfolio').select('*, portfolio_media(*)').order('sort_order')
  if (publishedOnly) query = query.eq('published', true)
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function upsertPortfolioItem(item) {
  const { data, error } = await supabase.from('portfolio').upsert(item).select().single()
  if (error) throw error
  return data
}

export async function deletePortfolioItem(id) {
  const { error } = await supabase.from('portfolio').delete().eq('id', id)
  if (error) throw error
}

// ─── Homepage Content ───────────────────────────────
export async function getHomepageContent() {
  const { data, error } = await supabase.from('homepage_content').select('*').single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

export async function updateHomepageContent(content) {
  const { data: existing } = await supabase.from('homepage_content').select('id').single()
  if (existing) {
    const { error } = await supabase.from('homepage_content').update(content).eq('id', existing.id)
    if (error) throw error
  } else {
    const { error } = await supabase.from('homepage_content').insert([content])
    if (error) throw error
  }
}

// ─── CEO Profile ────────────────────────────────────
export async function getCEOProfile() {
  const { data, error } = await supabase.from('ceo_profile').select('*').single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

export async function updateCEOProfile(profile) {
  const { data: existing } = await supabase.from('ceo_profile').select('id').single()
  if (existing) {
    const { error } = await supabase.from('ceo_profile').update(profile).eq('id', existing.id)
    if (error) throw error
  } else {
    const { error } = await supabase.from('ceo_profile').insert([profile])
    if (error) throw error
  }
}

// ─── Testimonials ───────────────────────────────────
export async function getTestimonials(publishedOnly = true) {
  let query = supabase.from('testimonials').select('*').order('created_at', { ascending: false })
  if (publishedOnly) query = query.eq('published', true)
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function upsertTestimonial(t) {
  const { data, error } = await supabase.from('testimonials').upsert(t).select().single()
  if (error) throw error
  return data
}

export async function deleteTestimonial(id) {
  const { error } = await supabase.from('testimonials').delete().eq('id', id)
  if (error) throw error
}

// ─── Site Settings ───────────────────────────────────
export async function getSiteSettings() {
  const { data, error } = await supabase.from('site_settings').select('*').single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

export async function updateSiteSettings(settings) {
  const { data: existing } = await supabase.from('site_settings').select('id').single()
  if (existing) {
    const { error } = await supabase.from('site_settings').update(settings).eq('id', existing.id)
    if (error) throw error
  } else {
    const { error } = await supabase.from('site_settings').insert([settings])
    if (error) throw error
  }
}

// ─── Media Library ──────────────────────────────────
export async function uploadMedia(file, bucket = 'media', { onProgress, onOptimized } = {}) {
  const { file: optimizedFile, originalSize, optimizedSize, wasOptimized } = await optimizeMediaFile(file, { onProgress })
  if (onOptimized) {
    onOptimized({ originalSize, optimizedSize, wasOptimized, file: optimizedFile })
  }

  const ext = optimizedFile.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
  const { data, error } = await supabase.storage.from(bucket).upload(fileName, optimizedFile, {
    cacheControl: '3600',
    contentType: optimizedFile.type || undefined,
    upsert: false,
  })
  if (error) throw error
  const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(data.path)
  const { error: dbError } = await supabase.from('media_library').insert([{
    filename: optimizedFile.name,
    storage_path: data.path,
    url: publicUrl,
    mime_type: optimizedFile.type,
    size_bytes: optimizedFile.size,
  }])
  if (dbError) throw dbError
  return publicUrl
}

export async function getMediaLibrary(search = '') {
  let query = supabase.from('media_library').select('*').order('created_at', { ascending: false })
  if (search) query = query.ilike('filename', `%${search}%`)
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function deleteMedia(id, storagePath) {
  await supabase.storage.from('media').remove([storagePath])
  const { error } = await supabase.from('media_library').delete().eq('id', id)
  if (error) throw error
}

// ─── Dashboard Stats ─────────────────────────────────
export async function getDashboardStats() {
  const [enquiriesRes, servicesRes, portfolioRes, newEnquiriesRes] = await Promise.all([
    supabase.from('enquiries').select('id', { count: 'exact', head: true }),
    supabase.from('services').select('id', { count: 'exact', head: true }).eq('published', true),
    supabase.from('portfolio').select('id', { count: 'exact', head: true }).eq('published', true),
    supabase.from('enquiries').select('id', { count: 'exact', head: true }).eq('status', 'new'),
  ])
  return {
    totalEnquiries: enquiriesRes.count || 0,
    publishedServices: servicesRes.count || 0,
    publishedProjects: portfolioRes.count || 0,
    newEnquiries: newEnquiriesRes.count || 0,
  }
}

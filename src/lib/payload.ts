import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Media, Service } from '@/payload-types'

export const getClient = cache(() => getPayload({ config }))

export const getSettings = cache(async () => {
  const payload = await getClient()
  return payload.findGlobal({ slug: 'site-settings' })
})

export const getServices = cache(async () => {
  const payload = await getClient()
  const { docs } = await payload.find({ collection: 'services', sort: 'order', limit: 50, depth: 1 })
  return docs
})

export const asMedia = (value: number | Media | null | undefined): Media | null =>
  value && typeof value === 'object' ? value : null

export const asServices = (value: (number | Service)[] | null | undefined): Service[] =>
  (value ?? []).filter((s): s is Service => typeof s === 'object' && s !== null)

export const formatDate = (iso?: string | null, opts: Intl.DateTimeFormatOptions = {}) =>
  iso
    ? new Intl.DateTimeFormat('en-CA', { month: 'short', day: 'numeric', year: 'numeric', ...opts }).format(
        new Date(iso),
      )
    : ''

// Numbers written with a country code (e.g. "+91 70095 85170") are dialled as written;
// numbers without one are treated as North American (+1).
export const telHref = (phone?: string | null) => {
  const value = (phone ?? '').trim()
  const digits = value.replace(/\D/g, '')
  return value.startsWith('+') ? `tel:+${digits}` : `tel:+1${digits}`
}

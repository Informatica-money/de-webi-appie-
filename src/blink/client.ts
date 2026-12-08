import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'roadwise-rally-bo65w40m',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_QNdQ-0Y2Bv4Nf2aH250vm26vkpUzkHn8',
  authRequired: false,
  auth: { mode: 'managed' },
})

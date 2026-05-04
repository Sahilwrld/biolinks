// Admin status is determined server-side via is_admin flag — not by email comparison.

// ─── PLAN FEATURE FLAGS ────────────────────────────────────────────────────
export const PLAN_FEATURES = {
  standard: {
    analytics:           true,   // basic analytics
    emailCapture:        false,  // Pro only
    appointmentBooking:  false,  // Pro only
    advancedAnalytics:   false,
    videoBlock:          false,
    passwordLinks:       false,
  },
  creator: {
    analytics:           true,
    emailCapture:        true,   // Pro only
    appointmentBooking:  true,   // Pro only
    advancedAnalytics:   true,
    videoBlock:          true,
    passwordLinks:       true,
  },
}

// ─── PRICING CONFIG ────────────────────────────────────────────────────────
// To change prices, update here. All UI reads from this object.
export const PLANS = {
  standard: {
    id: 'standard',
    name: 'Standard',
    tagline: 'For professionals.',
    price: 4.59,
    yearlyPrice: 3.49,
    currency: 'USD',
    trialDays: 7,
    badge: null,
    color: '#6366f1',
    features: [
      '50+ premium themes',
      'Live animated backgrounds',
      'Profession icon patterns',
      'Unlimited links',
      'Analytics dashboard',
      'Custom domain',
      'Mobile-optimised pages',
      'QR code generator',
    ],
    notIncluded: [
      'Email capture widget',
      'Appointment booking',
      'Featured video block',
      'Product / service showcase',
      'Creator custom section',
      'Priority support',
    ],
  },
  creator: {
    id: 'creator',
    name: 'Creator Pro',
    tagline: 'Next-level features.',
    price: 8.59,
    yearlyPrice: 6.49,
    currency: 'USD',
    trialDays: 7,
    badge: 'Most Popular',
    color: '#ec4899',
    features: [
      'Everything in Standard',
      'Email capture widget',
      'Appointment booking',
      'Featured video block (YouTube, TikTok)',
      'Product & service showcase block',
      'Creator custom "About me" section',
      'A/B link testing',
      'Advanced heatmap analytics',
      'Password-protected links',
      'Priority 24h support',
      'White-label (no biolinks branding)',
    ],
    notIncluded: [],
  },
}

// ─── TRIAL & REFUND POLICY ─────────────────────────────────────────────────
export const POLICY = {
  trialDays: 7,
  refundWindowDays: 7,
  refundNote:
    '7-day trial period. Full cashback available if you are not satisfied — but only within the 7-day trial window (7-day return policy). After the trial period ends, charges are non-refundable.',
}

// ─── APP CONFIG ────────────────────────────────────────────────────────────
export const APP = {
  name: 'biolinks',
  urlPrefix: 'biolinks/',        // biolinks/username
  baseUrl: 'https://biolinks.io',
  supportEmail: 'hello@biolinks.io',
}

// ─── SOCIAL PLATFORMS ──────────────────────────────────────────────────────
// Add more social platforms here as needed.
export const SOCIAL_PLATFORMS = [
  { id: 'instagram',  label: 'Instagram',  placeholder: '@yourhandle',   icon: '📸', color: '#E1306C' },
  { id: 'tiktok',     label: 'TikTok',     placeholder: '@yourhandle',   icon: '♪',  color: '#010101' },
  { id: 'youtube',    label: 'YouTube',    placeholder: 'Channel URL',   icon: '▶️', color: '#FF0000' },
  { id: 'x',          label: 'X (Twitter)',placeholder: '@yourhandle',   icon: '𝕏',  color: '#000000' },
  { id: 'snapchat',   label: 'Snapchat',   placeholder: '@yourhandle',   icon: '👻', color: '#FFFC00' },
  { id: 'whatsapp',   label: 'WhatsApp',   placeholder: '+1234567890',   icon: '💬', color: '#25D366' },
  { id: 'linkedin',   label: 'LinkedIn',   placeholder: 'Profile URL',   icon: '💼', color: '#0A66C2' },
  { id: 'spotify',    label: 'Spotify',    placeholder: 'Profile URL',   icon: '🎵', color: '#1DB954' },
  { id: 'twitch',     label: 'Twitch',     placeholder: 'twitch.tv/you', icon: '🎮', color: '#9146FF' },
  { id: 'pinterest',  label: 'Pinterest',  placeholder: 'Profile URL',   icon: '📌', color: '#E60023' },
  { id: 'facebook',   label: 'Facebook',   placeholder: 'Profile URL',   icon: '👤', color: '#1877F2' },
  { id: 'github',     label: 'GitHub',     placeholder: 'github.com/you',icon: '⌨️', color: '#333333' },
]

// מדידת כניסות אנונימית ב-Google Analytics.
// בלי מזהה, או מחוץ לכתובת של האתר החי, לא נטען ולא נשלח דבר.
const GA_ID = 'G-PH9EJ8V2BG'
const LIVE_HOST = 'gandganitnew.onrender.com'

let started = false
let lastPath = null

function gtag() {
  // gtag.js מצפה לאובייקט arguments ולא למערך
  window.dataLayer.push(arguments)
}

function start() {
  started = true
  window.dataLayer = window.dataLayer || []
  // בלי פרסום, בלי Google signals ובלי התאמה אישית
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  })
  gtag('js', new Date())
  gtag('config', GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)
}

// נשלחת רק כתובת העמוד. הכתובות באתר מבוססות hash, ו-Analytics מתעלם ממנו
// בדוחות, לכן העמוד נשלח ככתובת רגילה (למשל /now).
export function trackPage(path) {
  if (!GA_ID || window.location.hostname !== LIVE_HOST || path === lastPath) return
  lastPath = path
  const page = { page_location: window.location.origin + path }
  if (!started) {
    window.dataLayer = window.dataLayer || []
    gtag('set', page)
    start()
  } else {
    gtag('set', page)
  }
  gtag('event', 'page_view', page)
}

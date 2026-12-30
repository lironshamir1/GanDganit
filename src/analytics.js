// ספירת כניסות עם GoatCounter: בלי עוגיות ובלי פרטים מזהים.

// ---------- ההגדרה היחידה: שם החשבון ב-GoatCounter ----------
// למשל 'my-gan' עבור my-gan.goatcounter.com. כל עוד ריק, לא נטען ולא נספר דבר.
const GOATCOUNTER_CODE = 'gandganit'

const LIVE_HOST = 'gandganitnew.onrender.com'

let started = false
let lastPath = null
const waiting = []

function send(vars) {
  if (window.goatcounter?.count) window.goatcounter.count(vars)
  else waiting.push(vars)
}

function start() {
  started = true
  // no_onload: הסקריפט לא סופר לבד בטעינה, אחרת העמוד הראשון ייספר פעמיים
  window.goatcounter = { no_onload: true }

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://gc.zgo.at/count.js'
  script.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`
  script.onload = () => waiting.splice(0).forEach(send)
  document.head.appendChild(script)

  // ביקור באתר כולו. GoatCounter סופר כל שם פעם אחת ל-8 שעות לכל מבקר,
  // ולכן גם פתיחה חוזרת של האתר באותו זמן לא נספרת שוב.
  send({ path: 'site-visit', title: 'ביקור באתר', event: true })
}

// צפייה בעמוד. הכתובות באתר מבוססות hash, לכן הנתיב נשלח במפורש (למשל /now).
export function trackPage(path) {
  if (!GOATCOUNTER_CODE || window.location.hostname !== LIVE_HOST || path === lastPath) return
  lastPath = path
  if (!started) start()
  send({ path })
}

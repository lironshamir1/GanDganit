import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projectsData'
import './Projects.css'

/* דף להדפסה נפתח בתוך האפליקציה ולא בכרטיסייה חדשה: באפליקציה מותקנת
   אין כפתור "חזור" של הדפדפן. בחלון יש "סגירה", "הדפסה" ו"שמירה". */
function SheetViewer({ sheet, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      document.body.classList.remove('printing-sheet')
    }
  }, [onClose])

  /* בזמן ההדפסה מסתירים את כל השאר (ב-CSS), כך שיודפס רק הדף */
  const print = () => {
    document.body.classList.add('printing-sheet')
    const done = () => {
      document.body.classList.remove('printing-sheet')
      window.removeEventListener('afterprint', done)
    }
    window.addEventListener('afterprint', done)
    window.print()
  }

  return createPortal(
    <div className="sheet-viewer" role="dialog" aria-label={sheet.title}>
      <div className="sheet-viewer-bar">
        <button type="button" className="sheet-viewer-btn" onClick={onClose}>✕ סגירה</button>
        <div className="sheet-viewer-actions">
          <button type="button" className="sheet-viewer-btn sheet-viewer-btn-main" onClick={print}>🖨️ הדפסה</button>
          <a className="sheet-viewer-btn" href={sheet.src} download>⬇️ שמירה</a>
        </div>
      </div>
      <div className="sheet-viewer-scroll">
        <img className="sheet-viewer-image" src={sheet.src} alt={sheet.alt || sheet.title} />
      </div>
    </div>,
    document.body
  )
}

/* עמוד לקריאה בלבד. התוכן נכתב ב-src/data/projectsData.js
   /projects — חלונית לכל פרויקט; /projects/:id — העמוד של הפרויקט */
export default function Projects() {
  return (
    <div className="page projects-page">
      <h1 className="page-title">🧩 פרויקטים</h1>

      {projects.length === 0 ? (
        <div className="card projects-empty">
          <p>כשיהיה פרויקט חדש בגן, הוא יופיע כאן</p>
        </div>
      ) : (
        <div className="projects-list">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="project-tile"
              style={project.color ? { '--tile-bg': project.color } : undefined}
            >
              <span className="project-tile-icon">{project.icon}</span>
              <span className="project-tile-body">
                <span className="project-tile-title">{project.title}</span>
                {project.summary && <span className="project-tile-text">{project.summary}</span>}
              </span>
              <span className="project-tile-arrow">←</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export function ProjectPage() {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id)
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <div className="page projects-page">
      <h1 className="page-title">🧩 פרויקטים</h1>
      <div className="project-back-row">
        <Link to="/projects" className="project-back">→ לכל הפרויקטים</Link>
      </div>

      {!project ? (
        <div className="card projects-empty">
          <p>הפרויקט לא נמצא</p>
        </div>
      ) : (
        <article className="card project-card">
          <header className="project-header">
            <span className="project-icon">{project.icon}</span>
            <h2 className="project-title">{project.title}</h2>
            {project.status && <span className="project-status">{project.status}</span>}
          </header>

          {project.description?.map((paragraph, idx) => (
            <p key={idx} className="project-text">{paragraph}</p>
          ))}

          {project.spotlight && (
            <aside className="project-spotlight">
              <span className="project-spotlight-icon">{project.spotlight.icon}</span>
              <span className="project-spotlight-body">
                <strong className="project-spotlight-title">{project.spotlight.title}</strong>
                <span className="project-spotlight-text">{project.spotlight.text}</span>
              </span>
            </aside>
          )}

          {project.tips?.length > 0 && (
            <section className="project-tips">
              {project.tipsTitle && <h3 className="project-tips-title">{project.tipsTitle}</h3>}
              {project.tipsIntro && <p className="project-tips-intro">{project.tipsIntro}</p>}
              <ul className="project-tips-list">
                {project.tips.map((tip) => (
                  <li key={tip.title} className="project-tip">
                    <span className="project-tip-icon">{tip.icon}</span>
                    <span className="project-tip-body">
                      <strong className="project-tip-title">{tip.title}</strong>
                      <span className="project-tip-text">{tip.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* דף להורדה/להדפסה (למשל טופס שממלאים בבית) */}
          {project.sheet?.src && (
            <section className="project-sheet">
              {project.sheet.title && <h3 className="project-tips-title">{project.sheet.title}</h3>}
              {project.sheet.intro && <p className="project-tips-intro">{project.sheet.intro}</p>}
              <button type="button" className="project-sheet-image" onClick={() => setSheetOpen(true)}>
                <img src={project.sheet.src} alt={project.sheet.alt || project.sheet.title} loading="lazy" />
              </button>
              <button type="button" className="project-sheet-link" onClick={() => setSheetOpen(true)}>
                {project.sheet.label || 'לפתיחה ולהדפסה'} ←
              </button>
            </section>
          )}
          {sheetOpen && project.sheet?.src && (
            <SheetViewer sheet={project.sheet} onClose={() => setSheetOpen(false)} />
          )}

          {project.closing && (
            <footer className="project-closing">
              {project.closing.title && <p className="project-closing-title">{project.closing.title}</p>}
              {project.closing.text && <p className="project-closing-text">{project.closing.text}</p>}
            </footer>
          )}
        </article>
      )}
    </div>
  )
}

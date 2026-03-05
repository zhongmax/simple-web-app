import { useState } from 'react'
import './BookmarkCard.css'

function getFavicon(url) {
  try {
    const domain = new URL(url).hostname
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`
  } catch {
    return null
  }
}

function formatDate(ts) {
  const d = new Date(ts)
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BookmarkCard({ bookmark, onEdit, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [imgError, setImgError] = useState(false)
  const favicon = getFavicon(bookmark.url)

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(bookmark.id)
    } else {
      setConfirmDelete(true)
    }
  }

  return (
    <div className="bookmark-card" onMouseLeave={() => setConfirmDelete(false)}>
      <div className="card-icon">
        {favicon && !imgError ? (
          <img
            src={favicon}
            alt=""
            width="20"
            height="20"
            onError={() => setImgError(true)}
          />
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        )}
      </div>

      <div className="card-content">
        <div className="card-header">
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card-title"
          >
            {bookmark.title}
          </a>
          {bookmark.category && (
            <span className="card-category">{bookmark.category}</span>
          )}
        </div>
        <a
          href={bookmark.url}
          target="_blank"
          rel="noopener noreferrer"
          className="card-url"
        >
          {bookmark.url}
        </a>
        {bookmark.description && (
          <p className="card-desc">{bookmark.description}</p>
        )}
        <div className="card-date">{formatDate(bookmark.createdAt)}</div>
      </div>

      <div className="card-actions">
        <button
          className="action-btn edit-btn"
          onClick={() => onEdit(bookmark)}
          title="编辑"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
        <button
          className={`action-btn delete-btn ${confirmDelete ? 'confirm' : ''}`}
          onClick={handleDelete}
          title={confirmDelete ? '再次点击确认删除' : '删除'}
        >
          {confirmDelete ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}

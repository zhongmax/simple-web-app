import BookmarkCard from './BookmarkCard.jsx'
import './BookmarkList.css'

export default function BookmarkList({ bookmarks, onEdit, onDelete }) {
  if (bookmarks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <h3 className="empty-title">没有找到书签</h3>
        <p className="empty-desc">尝试修改搜索条件，或添加新的书签</p>
      </div>
    )
  }

  return (
    <div className="bookmark-list">
      {bookmarks.map(bookmark => (
        <BookmarkCard
          key={bookmark.id}
          bookmark={bookmark}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

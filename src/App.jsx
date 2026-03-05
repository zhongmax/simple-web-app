import { useState, useEffect, useCallback } from 'react'
import BookmarkList from './components/BookmarkList.jsx'
import BookmarkForm from './components/BookmarkForm.jsx'
import SearchBar from './components/SearchBar.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import './App.css'

const STORAGE_KEY = 'bookmark-manager-data'

const SAMPLE_BOOKMARKS = [
  { id: '1', title: 'GitHub', url: 'https://github.com', category: '开发', description: '代码托管平台', createdAt: Date.now() - 5000 },
  { id: '2', title: 'MDN Web Docs', url: 'https://developer.mozilla.org', category: '开发', description: 'Web 开发文档', createdAt: Date.now() - 4000 },
  { id: '3', title: 'React 官方文档', url: 'https://react.dev', category: '开发', description: 'React 框架官方文档', createdAt: Date.now() - 3000 },
  { id: '4', title: '知乎', url: 'https://www.zhihu.com', category: '社区', description: '中文问答社区', createdAt: Date.now() - 2000 },
  { id: '5', title: 'Bilibili', url: 'https://www.bilibili.com', category: '娱乐', description: '视频弹幕网站', createdAt: Date.now() - 1000 },
]

function loadBookmarks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) return JSON.parse(data)
  } catch {}
  return SAMPLE_BOOKMARKS
}

function saveBookmarks(bookmarks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks))
}

export default function App() {
  const [bookmarks, setBookmarks] = useState(loadBookmarks)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('全部')
  const [showForm, setShowForm] = useState(false)
  const [editingBookmark, setEditingBookmark] = useState(null)
  const [sortBy, setSortBy] = useState('newest')

  useEffect(() => {
    saveBookmarks(bookmarks)
  }, [bookmarks])

  const categories = ['全部', ...Array.from(new Set(bookmarks.map(b => b.category).filter(Boolean)))]

  const filtered = bookmarks
    .filter(b => {
      const matchSearch = !search ||
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.url.toLowerCase().includes(search.toLowerCase()) ||
        (b.description && b.description.toLowerCase().includes(search.toLowerCase()))
      const matchCategory = selectedCategory === '全部' || b.category === selectedCategory
      return matchSearch && matchCategory
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return b.createdAt - a.createdAt
      if (sortBy === 'oldest') return a.createdAt - b.createdAt
      if (sortBy === 'az') return a.title.localeCompare(b.title)
      if (sortBy === 'za') return b.title.localeCompare(a.title)
      return 0
    })

  const handleAdd = useCallback((data) => {
    const bookmark = { ...data, id: Date.now().toString(), createdAt: Date.now() }
    setBookmarks(prev => [bookmark, ...prev])
    setShowForm(false)
  }, [])

  const handleEdit = useCallback((data) => {
    setBookmarks(prev => prev.map(b => b.id === editingBookmark.id ? { ...b, ...data } : b))
    setEditingBookmark(null)
    setShowForm(false)
  }, [editingBookmark])

  const handleDelete = useCallback((id) => {
    setBookmarks(prev => prev.filter(b => b.id !== id))
  }, [])

  const openEdit = useCallback((bookmark) => {
    setEditingBookmark(bookmark)
    setShowForm(true)
  }, [])

  const openAdd = () => {
    setEditingBookmark(null)
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingBookmark(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <div className="brand-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="brand-title">书签管理器</h1>
              <p className="brand-subtitle">管理你的网络收藏</p>
            </div>
          </div>
          <button className="btn btn-primary" onClick={openAdd}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            添加书签
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <div className="toolbar-right">
            <select
              className="sort-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="newest">最新添加</option>
              <option value="oldest">最早添加</option>
              <option value="az">名称 A-Z</option>
              <option value="za">名称 Z-A</option>
            </select>
          </div>
        </div>

        <div className="content-layout">
          <aside className="sidebar">
            <CategoryFilter
              categories={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
              bookmarks={bookmarks}
            />
          </aside>
          <div className="main-content">
            <div className="result-info">
              {search || selectedCategory !== '全部' ? (
                <span className="result-count">
                  找到 <strong>{filtered.length}</strong> 个书签
                  {search && <span className="filter-tag">搜索: "{search}"</span>}
                  {selectedCategory !== '全部' && <span className="filter-tag">{selectedCategory}</span>}
                  <button className="clear-filters" onClick={() => { setSearch(''); setSelectedCategory('全部') }}>清除筛选</button>
                </span>
              ) : (
                <span className="result-count">共 <strong>{bookmarks.length}</strong> 个书签</span>
              )}
            </div>
            <BookmarkList
              bookmarks={filtered}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </main>

      {showForm && (
        <BookmarkForm
          bookmark={editingBookmark}
          categories={categories.filter(c => c !== '全部')}
          onSubmit={editingBookmark ? handleEdit : handleAdd}
          onClose={closeForm}
        />
      )}
    </div>
  )
}

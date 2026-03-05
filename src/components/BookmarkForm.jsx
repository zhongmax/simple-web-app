import { useState, useEffect, useRef } from 'react'
import './BookmarkForm.css'

function isValidUrl(str) {
  try {
    const url = new URL(str)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export default function BookmarkForm({ bookmark, categories, onSubmit, onClose }) {
  const isEdit = !!bookmark
  const [form, setForm] = useState({
    title: bookmark?.title || '',
    url: bookmark?.url || '',
    category: bookmark?.category || '',
    description: bookmark?.description || '',
  })
  const [newCategory, setNewCategory] = useState('')
  const [useNewCategory, setUseNewCategory] = useState(false)
  const [errors, setErrors] = useState({})
  const titleRef = useRef(null)

  useEffect(() => {
    titleRef.current?.focus()
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors(er => ({ ...er, [field]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = '请输入书签名称'
    if (!form.url.trim()) {
      errs.url = '请输入网址'
    } else {
      let url = form.url.trim()
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url
      }
      if (!isValidUrl(url)) errs.url = '请输入有效的网址'
    }
    const finalCat = useNewCategory ? newCategory.trim() : form.category.trim()
    if (!finalCat) errs.category = '请选择或创建分类'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    let url = form.url.trim()
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url
    }

    const category = useNewCategory ? newCategory.trim() : form.category.trim()
    onSubmit({ ...form, url, category })
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2 className="modal-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            {isEdit ? '编辑书签' : '添加书签'}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="关闭">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="title">
              书签名称 <span className="required">*</span>
            </label>
            <input
              ref={titleRef}
              id="title"
              type="text"
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="例如：GitHub"
              value={form.title}
              onChange={set('title')}
            />
            {errors.title && <div className="form-error">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="url">
              网址 <span className="required">*</span>
            </label>
            <input
              id="url"
              type="url"
              className={`form-input ${errors.url ? 'error' : ''}`}
              placeholder="https://example.com"
              value={form.url}
              onChange={set('url')}
            />
            {errors.url && <div className="form-error">{errors.url}</div>}
          </div>

          <div className="form-group">
            <label className="form-label">
              分类 <span className="required">*</span>
            </label>
            <div className="category-tabs">
              <button
                type="button"
                className={`cat-tab ${!useNewCategory ? 'active' : ''}`}
                onClick={() => setUseNewCategory(false)}
              >
                选择已有分类
              </button>
              <button
                type="button"
                className={`cat-tab ${useNewCategory ? 'active' : ''}`}
                onClick={() => setUseNewCategory(true)}
              >
                创建新分类
              </button>
            </div>
            {!useNewCategory ? (
              <select
                className={`form-input ${errors.category ? 'error' : ''}`}
                value={form.category}
                onChange={set('category')}
              >
                <option value="">-- 请选择分类 --</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                className={`form-input ${errors.category ? 'error' : ''}`}
                placeholder="输入新分类名称"
                value={newCategory}
                onChange={e => {
                  setNewCategory(e.target.value)
                  if (errors.category) setErrors(er => ({ ...er, category: '' }))
                }}
              />
            )}
            {errors.category && <div className="form-error">{errors.category}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">
              描述 <span className="optional">（可选）</span>
            </label>
            <textarea
              id="description"
              className="form-input form-textarea"
              placeholder="简短描述这个网站的用途..."
              value={form.description}
              onChange={set('description')}
              rows={3}
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? '保存修改' : '添加书签'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

import './CategoryFilter.css'

export default function CategoryFilter({ categories, selected, onSelect, bookmarks }) {
  const countByCategory = (cat) => {
    if (cat === '全部') return bookmarks.length
    return bookmarks.filter(b => b.category === cat).length
  }

  return (
    <div className="category-filter">
      <div className="category-title">分类</div>
      <ul className="category-list">
        {categories.map(cat => (
          <li key={cat}>
            <button
              className={`category-item ${selected === cat ? 'active' : ''}`}
              onClick={() => onSelect(cat)}
            >
              <span className="category-name">{cat}</span>
              <span className="category-count">{countByCategory(cat)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

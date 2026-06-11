import { useState, useMemo } from 'react';
import GalleryCard from './GalleryCard';

export default function Gallery({ works, onWorkClick }) {
  const [activeTag, setActiveTag] = useState('全部');

  // 从所有作品中提取唯一标签
  const allTags = useMemo(() => {
    const tags = new Set();
    works.forEach((work) => work.tags.forEach((tag) => tags.add(tag)));
    return ['全部', ...Array.from(tags)];
  }, [works]);

  // 根据选中标签筛选作品
  const filteredWorks = useMemo(() => {
    if (activeTag === '全部') return works;
    return works.filter((work) => work.tags.includes(activeTag));
  }, [works, activeTag]);

  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        <span className="section-label">Portfolio</span>
        <h2 className="section-heading">作品集</h2>

        {/* 标签筛选栏 */}
        <div className="gallery__filters">
          {allTags.map((tag) => (
            <button
              key={tag}
              className={`gallery__filter-btn${activeTag === tag ? ' gallery__filter-btn--active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* 作品网格 */}
        {filteredWorks.length > 0 ? (
          <div className="gallery__grid">
            {filteredWorks.map((work) => (
              <GalleryCard key={work.id} work={work} onClick={onWorkClick} />
            ))}
          </div>
        ) : (
          <p className="gallery__empty">该分类下暂无作品</p>
        )}
      </div>
    </section>
  );
}

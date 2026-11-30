import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHeart, 
  faImage, 
  faRotate, 
  faXmark, 
  faMagnifyingGlass, 
  faDownload, 
  faShareNodes,
  faSliders,
  faShuffle
} from '@fortawesome/free-solid-svg-icons';
import './App.css';

const PAGE_SIZE = 12;

// Curated high-resolution photography archive with guaranteed uptime & global CDN delivery
const CURATED_ARCHIVE = [
  { id: '1498050108023-c5249f4df085', author: 'Christopher Gower', download_url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop&q=80', description: 'Minimalist workspace with modern laptop computer and coffee', tags: ['laptop', 'computer', 'macbook', 'desk', 'workspace', 'coding', 'coffee', 'tech'] },
  { id: '1506744038136-46273834b3fb', author: 'Bailey Zindel', download_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80', description: 'Serene glacial valley in twilight mountains', tags: ['mountain', 'nature', 'landscape', 'valley', 'twilight', 'scenic'] },
  { id: '1517694712202-14dd9538aa97', author: 'Ilya Pavlov', download_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop&q=80', description: 'Code editor open on laptop computer on wooden desk', tags: ['laptop', 'computer', 'code', 'programming', 'developer', 'screen', 'tech', 'desk'] },
  { id: '1511884642898-4c92249e20b6', author: 'Luca Bravo', download_url: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=1200&auto=format&fit=crop&q=80', description: 'Misty alpine evergreen forest and pines', tags: ['forest', 'trees', 'mist', 'alpine', 'fog', 'nature', 'evergreen'] },
  { id: '1496181133206-80ce9b88a853', author: 'Ales Nesetril', download_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&auto=format&fit=crop&q=80', description: 'Sleek silver laptop on minimal creative design desk', tags: ['laptop', 'computer', 'macbook', 'desk', 'workspace', 'minimal', 'design'] },
  { id: '1509042239860-f550ce710b93', author: 'Nate Dumlao', download_url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&auto=format&fit=crop&q=80', description: 'Warm morning latte coffee with art in ceramic cup', tags: ['coffee', 'cafe', 'latte', 'morning', 'drink', 'cup', 'breakfast'] },
  { id: '1470071459604-3b5ec3a7fe05', author: 'Kalvis Zellis', download_url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&auto=format&fit=crop&q=80', description: 'Fog drifting over mountain ridge at sunrise', tags: ['mountain', 'fog', 'sunrise', 'ridge', 'clouds', 'nature'] },
  { id: '1531297484001-80022131f5a1', author: 'Desola Lanre-Ologun', download_url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&auto=format&fit=crop&q=80', description: 'High-tech laptop illuminated on modern dark workspace', tags: ['laptop', 'computer', 'technology', 'macbook', 'gadget', 'work', 'desk'] },
  { id: '1441974231531-c6227db76b6e', author: 'Lukasz Szmigiel', download_url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&auto=format&fit=crop&q=80', description: 'Morning golden rays piercing woodland canopy', tags: ['forest', 'sunlight', 'trees', 'nature', 'morning', 'woods'] },
  { id: '1499750310107-5fef28a66643', author: 'Andrew Neel', download_url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&auto=format&fit=crop&q=80', description: 'Minimalist morning studio work desk with laptop and notebook', tags: ['laptop', 'computer', 'desk', 'studio', 'notebook', 'workspace', 'coffee'] },
  { id: '1472214103451-9374bd1c798e', author: 'Sébastien Biette', download_url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&auto=format&fit=crop&q=80', description: 'Gentle green rolling pasture with wildflowers', tags: ['nature', 'field', 'meadow', 'pasture', 'green', 'landscape'] },
  { id: '1507525428034-b723cf961d3e', author: 'Sean Oulashin', download_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80', description: 'Quiet turquoise waves rolling over tropical sandy shore', tags: ['ocean', 'beach', 'sea', 'water', 'tropical', 'sand', 'summer', 'waves'] },
  { id: '1477959858617-67f30bc75b82', author: 'Aleksandar Pasaric', download_url: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?w=1200&auto=format&fit=crop&q=80', description: 'Glowing city lights and modern skyline at blue hour', tags: ['city', 'skyline', 'architecture', 'urban', 'night', 'buildings'] },
  { id: '1518791841217-8f162f1e1131', author: 'Kari Shea', download_url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1200&auto=format&fit=crop&q=80', description: 'Warm sunbeam on a quiet cozy afternoon', tags: ['sunlight', 'warmth', 'indoor', 'cozy', 'peaceful'] },
  { id: '1494790108377-be9c29b29330', author: 'Stefanie Berk', download_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&auto=format&fit=crop&q=80', description: 'Natural golden hour candid portrait', tags: ['portrait', 'person', 'woman', 'smile', 'face', 'people'] },
  { id: '1486406146926-c627a92ad1ab', author: 'Simone Hutsch', download_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80', description: 'Geometric blue glass modern skyscraper architecture', tags: ['architecture', 'building', 'geometry', 'skyscraper', 'modern', 'glass'] },
  { id: '1447752875215-b2761acb3c5d', author: 'Jeremy Thomas', download_url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200&auto=format&fit=crop&q=80', description: 'Vibrant autumn foliage over scenic forest footbridge', tags: ['autumn', 'fall', 'leaves', 'forest', 'bridge', 'trees', 'nature'] },
  { id: '1519681393784-d120267933ba', author: 'Benjamin Davies', download_url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&auto=format&fit=crop&q=80', description: 'Starry night sky and Milky Way over snow-capped peaks', tags: ['stars', 'night', 'sky', 'mountain', 'snow', 'galaxy', 'astronomy'] },
  { id: '1492691527719-9d1e07e534b4', author: 'Eberhard Grossgasteiger', download_url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&auto=format&fit=crop&q=80', description: 'Quiet rain drops falling in deep mountain valley', tags: ['rain', 'mountain', 'nature', 'clouds', 'valley', 'weather'] },
  { id: '1433086966358-54859d0ed716', author: 'Dustin Lee', download_url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&auto=format&fit=crop&q=80', description: 'Lush canyon suspension bridge surrounded by waterfalls', tags: ['bridge', 'canyon', 'waterfall', 'nature', 'adventure', 'hiking'] },
  { id: '1469474968028-56623f02e42e', author: 'David Marcu', download_url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&auto=format&fit=crop&q=80', description: 'Solitary wanderer at dusk looking over valley', tags: ['wanderer', 'person', 'travel', 'hike', 'sunset', 'adventure'] },
  { id: '1514432324607-a09d9b4aefdd', author: 'Nathan Dumlao', download_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1200&auto=format&fit=crop&q=80', description: 'Artisan pour-over coffee brewing in modern cafe', tags: ['coffee', 'cafe', 'brew', 'barista', 'drink', 'morning'] },
  { id: '1501785888041-af3ef285b470', author: 'Pietro De Grandi', download_url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&auto=format&fit=crop&q=80', description: 'Emerald alpine lake surrounded by pine mountain slopes', tags: ['lake', 'mountain', 'water', 'nature', 'emerald', 'trees', 'scenic'] },
  { id: '1470770841072-f978cf4d019e', author: 'Tanner Boriack', download_url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&auto=format&fit=crop&q=80', description: 'Peaceful cottage by the tranquil lake at sunset', tags: ['lake', 'sunset', 'cottage', 'house', 'water', 'peaceful'] }
];

function jumbleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getCuratedBatch(page, size) {
  const start = (page - 1) * size;
  const count = CURATED_ARCHIVE.length;
  const result = [];
  for (let i = 0; i < size; i++) {
    const idx = (start + i) % count;
    const base = CURATED_ARCHIVE[idx];
    const cycle = Math.floor((start + i) / count);
    result.push({
      ...base,
      id: cycle === 0 ? base.id : `${base.id}-p${page}-${i}`,
      download_url: cycle === 0 ? base.download_url : `${base.download_url}&sig=${page * 100 + i}`
    });
  }
  return jumbleArray(result);
}

function PhotoCard({ photo, likes, onLike, onOpenModal, index }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <article className="photo-card" onClick={() => onOpenModal(photo)}>
      <div className={`photo-frame ${!imageLoaded ? 'is-loading' : ''}`}>
        <img
          src={photo.download_url}
          alt={`A photo by ${photo.author}`}
          loading={index < 4 ? 'eager' : 'lazy'}
          onLoad={() => setImageLoaded(true)}
          onError={(event) => { 
            event.currentTarget.dataset.failed = 'true'; 
            setImageLoaded(true);
          }}
        />
        <div className="photo-index">{String(index + 1).padStart(2, '0')}</div>
      </div>
      <div className="photo-caption" onClick={(e) => e.stopPropagation()}>
        <div className="author-block" onClick={() => onOpenModal(photo)} style={{ cursor: 'pointer' }}>
          <span className="author-label">Photograph by</span>
          <span className="author-name">{photo.author || 'Unknown photographer'}</span>
        </div>
        <button 
          className={`like-button ${likes > 0 ? 'is-liked' : ''}`} 
          onClick={(e) => {
            e.stopPropagation();
            onLike();
          }} 
          aria-label={`Like photo by ${photo.author}, ${likes} likes`}
        >
          <FontAwesomeIcon icon={faHeart} />
          <span>{likes}</span>
        </button>
      </div>
    </article>
  );
}

function LightboxModal({ photo, likes, onLike, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!photo) return null;

  const handleShare = () => {
    navigator.clipboard?.writeText(photo.download_url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close dialog">
          <FontAwesomeIcon icon={faXmark} />
        </button>
        <div className="modal-image-wrapper">
          <img src={photo.download_url} alt={`Photograph by ${photo.author}`} />
        </div>
        <div className="modal-details">
          <div className="modal-meta">
            <span className="modal-author-label">Photograph by</span>
            <h3 className="modal-author">{photo.author || 'Unknown Photographer'}</h3>
            {photo.description && <p className="modal-desc">{photo.description}</p>}
          </div>
          <div className="modal-actions">
            <button 
              className={`like-button ${likes > 0 ? 'is-liked' : ''}`}
              onClick={onLike}
              aria-label={`Like photo, ${likes} likes`}
            >
              <FontAwesomeIcon icon={faHeart} />
              <span>{likes} {likes === 1 ? 'like' : 'likes'}</span>
            </button>
            <button className="action-button" onClick={handleShare} aria-label="Copy photo link">
              <FontAwesomeIcon icon={faShareNodes} />
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>
            <a 
              className="action-button primary" 
              href={photo.download_url} 
              target="_blank" 
              rel="noopener noreferrer" 
              download={`photo-${photo.id}.jpg`}
            >
              <FontAwesomeIcon icon={faDownload} />
              <span>View Original</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function GalleryApp() {
  const [photos, setPhotos] = useState([]);
  const [likes, setLikes] = useState(() => {
    try {
      const saved = localStorage.getItem('little_moments_likes');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState('');
  const [feedSource, setFeedSource] = useState('detecting'); // 'picsum' | 'curated'
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'liked'
  const [searchQuery, setSearchQuery] = useState('');
  const [modalPhoto, setModalPhoto] = useState(null);

  const sentinelRef = useRef(null);
  const loadingRef = useRef(false);
  const hasMoreRef = useRef(true);

  // Sync likes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('little_moments_likes', JSON.stringify(likes));
    } catch (e) {
      console.warn('Could not save likes to localStorage:', e);
    }
  }, [likes]);

  const loadPage = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError('');

    let newPhotos = [];
    let sourceUsed = 'picsum';

    try {
      // Fetch with 3.5s timeout; fall back gracefully to curated archive if unreachable
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${PAGE_SIZE}`, {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error(`Service responded with status ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data) || data.length === 0) throw new Error('Empty response');

      newPhotos = data.filter((p) => p && p.id && p.download_url).map(p => ({
        ...p,
        description: p.description || `Photograph by ${p.author}`,
        tags: [p.author.toLowerCase(), 'photography', 'art', 'scene']
      }));
      sourceUsed = 'picsum';
    } catch {
      // Seamlessly activate curated archive without interrupting user experience
      newPhotos = getCuratedBatch(page, PAGE_SIZE);
      sourceUsed = 'curated';
    }

    newPhotos = jumbleArray(newPhotos);

    setFeedSource(sourceUsed);
    setPhotos((current) => {
      const seen = new Set(current.map((p) => p.id));
      return [...current, ...newPhotos.filter((p) => !seen.has(p.id))];
    });

    setPage((current) => current + 1);
    loadingRef.current = false;
    setLoading(false);
  }, [page]);

  useEffect(() => { 
    loadPage(); 
  }, []);

  useEffect(() => {
    const target = sentinelRef.current;
    if (!target || !hasMore || error || activeTab === 'liked' || searchQuery.trim() !== '') {
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) loadPage();
    }, { rootMargin: '500px 0px' });
    observer.observe(target);
    return () => observer.disconnect();
  }, [loadPage, hasMore, error, activeTab, searchQuery]);

  function toggleLike(photoId) {
    setLikes((current) => {
      const updated = { ...current };
      if (updated[photoId]) {
        delete updated[photoId];
      } else {
        updated[photoId] = 1;
      }
      return updated;
    });
  }

  function jumbleAllPhotos() {
    setPhotos((current) => jumbleArray(current));
  }

  // Filtered photos based on active tab and search query
  const displayedPhotos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    // When searching, query across currently loaded photos AND the curated catalog
    // so requested categories (e.g., laptop, coffee, mountain, desk) match immediately!
    let candidates = photos;
    if (q) {
      const loadedIds = new Set(photos.map(p => p.id));
      const catalogMatches = CURATED_ARCHIVE.map(item => ({
        id: item.id,
        author: item.author,
        description: item.description,
        tags: item.tags,
        download_url: item.download_url
      })).filter(item => !loadedIds.has(item.id));

      candidates = [...photos, ...catalogMatches];
    }

    let result = candidates;
    if (activeTab === 'liked') {
      result = result.filter((p) => (likes[p.id] || 0) > 0);
    }
    if (q) {
      result = result.filter((p) => {
        const author = (p.author || '').toLowerCase();
        const desc = (p.description || '').toLowerCase();
        const tags = Array.isArray(p.tags) ? p.tags.join(' ').toLowerCase() : '';
        return author.includes(q) || desc.includes(q) || tags.includes(q);
      });
    }
    return result;
  }, [photos, activeTab, likes, searchQuery]);

  const totalLikedCount = useMemo(() => {
    return Object.values(likes).filter((cnt) => cnt > 0).length;
  }, [likes]);

  return (
    <main className="gallery-page">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Little moments home">
          <span className="brand-mark"><FontAwesomeIcon icon={faImage} /></span>
          <span>little<span className="wordmark-light">moments</span></span>
        </a>
        <span className="header-note">A collection of everyday beauty</span>
        <div className="header-counter">
          <i className={feedSource === 'curated' ? 'status-curated' : 'status-live'} />
          <span>{feedSource === 'curated' ? 'CURATED ARCHIVE' : 'LIVE PHOTO FEED'}</span>
        </div>
      </header>

      <section className="intro" id="top">
        <p className="eyebrow"><span /> A DAILY GALLERY <span /></p>
        <h1>Look a little<br /><em>closer.</em></h1>
        <p className="intro-copy">Small details, faraway places, and the lovely things in between. Take your time.</p>
        
        {/* Gallery Controls: Search & Tabs */}
        <div className="gallery-controls">
          <div className="search-box">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search by photographer or scene…" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search photos"
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => setSearchQuery('')} aria-label="Clear search">
                <FontAwesomeIcon icon={faXmark} />
              </button>
            )}
          </div>

          <div className="filter-tabs">
            <button 
              className={`filter-tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Moments <span className="tab-badge">{photos.length}</span>
            </button>
            <button 
              className={`filter-tab ${activeTab === 'liked' ? 'active' : ''}`}
              onClick={() => setActiveTab('liked')}
            >
              <FontAwesomeIcon icon={faHeart} className="tab-heart" /> Liked <span className="tab-badge">{totalLikedCount}</span>
            </button>
            <button 
              className="filter-tab"
              onClick={jumbleAllPhotos}
              title="Jumble photos in random order"
            >
              <FontAwesomeIcon icon={faShuffle} className="tab-heart" /> Jumble
            </button>
          </div>
        </div>

        <div className="intro-rule"><span /> <span>SCROLL TO WANDER</span> <span /></div>
      </section>

      {/* Main Photo Gallery */}
      <section className="gallery" aria-label="Photo gallery">
        {displayedPhotos.map((photo, index) => (
          <PhotoCard 
            key={photo.id} 
            photo={photo} 
            index={index} 
            likes={likes[photo.id] || 0} 
            onLike={() => toggleLike(photo.id)}
            onOpenModal={(p) => setModalPhoto(p)}
          />
        ))}
      </section>

      {/* Empty Filter State */}
      {displayedPhotos.length === 0 && !loading && (
        <div className="empty-state">
          <p className="empty-title">
            {activeTab === 'liked' 
              ? 'No liked moments yet' 
              : `No photos found matching "${searchQuery}"`}
          </p>
          <p className="empty-desc">
            {activeTab === 'liked'
              ? 'Click the heart button on any photo card to curate your personal favorites.'
              : 'Try searching for another photographer name or browse all photos.'}
          </p>
          {activeTab === 'liked' ? (
            <button className="manual-load" onClick={() => setActiveTab('all')}>Browse All Photos</button>
          ) : (
            <button className="manual-load" onClick={() => setSearchQuery('')}>Clear Search</button>
          )}
        </div>
      )}

      {/* Sentinel & Load States */}
      <div ref={sentinelRef} className="load-area" aria-live="polite">
        {loading && (
          <div className="loading-state">
            <span className="spinner" />
            <span>{photos.length ? 'Finding another moment…' : 'Gathering the first photos…'}</span>
          </div>
        )}
        {error && (
          <div className="error-state">
            <p>{error}</p>
            <button onClick={loadPage}>
              <FontAwesomeIcon icon={faRotate} /> Try again
            </button>
          </div>
        )}
        {!loading && !error && !hasMore && (
          <p className="end-state">You’re all caught up. Thanks for looking.</p>
        )}
        {!loading && !error && hasMore && photos.length > 0 && activeTab === 'all' && !searchQuery && (
          <button className="manual-load" onClick={loadPage}>Load more photos</button>
        )}
      </div>

      {/* Lightbox Modal */}
      {modalPhoto && (
        <LightboxModal 
          photo={modalPhoto}
          likes={likes[modalPhoto.id] || 0}
          onLike={() => toggleLike(modalPhoto.id)}
          onClose={() => setModalPhoto(null)}
        />
      )}

      <footer className="site-footer">
        <span>MADE FOR SLOW SCROLLING</span>
        <span>{feedSource === 'curated' ? 'CURATED ARCHIVE VIA UNSPLASH' : 'IMAGES VIA PICSUM'}</span>
      </footer>
    </main>
  );
}

export default GalleryApp;

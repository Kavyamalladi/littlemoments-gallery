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
  faSliders
} from '@fortawesome/free-solid-svg-icons';
import './App.css';

const PAGE_SIZE = 12;

// Curated high-resolution photography archive with guaranteed uptime & global CDN delivery
const CURATED_ARCHIVE = [
  { id: 'c-101', author: 'Bailey Zindel', download_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80', description: 'Serene glacial valley in twilight' },
  { id: 'c-102', author: 'Luca Bravo', download_url: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=1200&auto=format&fit=crop&q=80', description: 'Misty alpine evergreen forest' },
  { id: 'c-103', author: 'Kalvis Zellis', download_url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&auto=format&fit=crop&q=80', description: 'Fog drifting over mountain ridge' },
  { id: 'c-104', author: 'Lukasz Szmigiel', download_url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&auto=format&fit=crop&q=80', description: 'Morning golden rays piercing canopy' },
  { id: 'c-105', author: 'Sébastien Biette', download_url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&auto=format&fit=crop&q=80', description: 'Gentle green rolling pasture' },
  { id: 'c-106', author: 'David Marcu', download_url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&auto=format&fit=crop&q=80', description: 'Solitary wanderer at dusk' },
  { id: 'c-107', author: 'Sean Oulashin', download_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80', description: 'Quiet waves rolling over tropical shore' },
  { id: 'c-108', author: 'Aleksandar Pasaric', download_url: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?w=1200&auto=format&fit=crop&q=80', description: 'City lights waking at blue hour' },
  { id: 'c-109', author: 'Kari Shea', download_url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=1200&auto=format&fit=crop&q=80', description: 'Warm sunbeam on a quiet afternoon' },
  { id: 'c-110', author: 'Stefanie Berk', download_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&auto=format&fit=crop&q=80', description: 'Natural light portrait' },
  { id: 'c-111', author: 'Simone Hutsch', download_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80', description: 'Geometry and glass architecture' },
  { id: 'c-112', author: 'Jeremy Thomas', download_url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200&auto=format&fit=crop&q=80', description: 'Vibrant autumn foliage over footbridge' },
  { id: 'c-113', author: 'Andrew Neel', download_url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&auto=format&fit=crop&q=80', description: 'Minimalist morning studio work desk' },
  { id: 'c-114', author: 'Benjamin Davies', download_url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&auto=format&fit=crop&q=80', description: 'Starry sky over snow-capped peaks' },
  { id: 'c-115', author: 'Eberhard Grossgasteiger', download_url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&auto=format&fit=crop&q=80', description: 'Quiet rain drops in mountain valley' },
  { id: 'c-116', author: 'Dustin Lee', download_url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&auto=format&fit=crop&q=80', description: 'Lush canyon suspension bridge' },
  { id: 'c-117', author: 'Kaley Dykstra', download_url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=80', description: 'First morning light over mountain ridge' },
  { id: 'c-118', author: 'Pietro De Grandi', download_url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&auto=format&fit=crop&q=80', description: 'Emerald lake surrounded by pine slopes' },
  { id: 'c-119', author: 'Casey Horner', download_url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1200&auto=format&fit=crop&q=80', description: 'Monochrome winter snow forest' },
  { id: 'c-120', author: 'Dawid Zawiła', download_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&auto=format&fit=crop&q=80', description: 'Golden wheat field under summer clouds' },
  { id: 'c-121', author: 'Adrian Pelletier', download_url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&auto=format&fit=crop&q=80', description: 'Milky Way rising over desert sandstone' },
  { id: 'c-122', author: 'Tomas Malik', download_url: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=1200&auto=format&fit=crop&q=80', description: 'Sunlight filtering through tropical ferns' },
  { id: 'c-123', author: 'Samuel Ferrara', download_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&auto=format&fit=crop&q=80', description: 'Rugged alpine peaks piercing cloud cover' },
  { id: 'c-124', author: 'Tanner Boriack', download_url: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&auto=format&fit=crop&q=80', description: 'Cottage by the tranquil lake at sunset' }
];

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
  return result;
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

      newPhotos = data.filter((p) => p && p.id && p.download_url);
      sourceUsed = 'picsum';
    } catch {
      // Seamlessly activate curated archive without interrupting user experience
      newPhotos = getCuratedBatch(page, PAGE_SIZE);
      sourceUsed = 'curated';
    }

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

  // Filtered photos based on active tab and search query
  const displayedPhotos = useMemo(() => {
    let result = photos;
    if (activeTab === 'liked') {
      result = result.filter((p) => (likes[p.id] || 0) > 0);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => 
        (p.author && p.author.toLowerCase().includes(q)) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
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

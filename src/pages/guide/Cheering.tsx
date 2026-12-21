import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import '../../App.css';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChantModal, { ChantItem } from '../../components/ChantModal';
import GuideMenu from '../../components/GuideMenu';
import { usePreventZoom } from '../../hooks/usePreventZoom';
import chantData from '../../data/sungkyu-chant';
import infiniteChantData from '../../data/infinite-chant.json';
import { getYoutubeVideoId } from '../../utils/youtube';

type ArtistType = 'sungkyu' | 'infinite';
type ViewMode = 'list' | 'thumbnail';

const VIEW_MODE_STORAGE_KEY = 'cheering-view-mode';



// Album cover mapping


const albumCovers: { [key: string]: string } = {
  '60초': '/album-another-me.png',
  'Shine': '/album-another-me.png',
  '너여야만 해': '/album-27.png',
  'Kontrol': '/album-27.png',
  'Daydream': '/album-27.png',
  '답가': '/album-27.png',
  '머물러줘': '/album-10stories.png',
  'True Love': '/album-10stories.png',
  '끌림': '/album-10stories.png',
  'Sentimental': '/album-10stories.png',
  "DIVIN'": '/album-inside-me.png',
  'Climax': '/album-inside-me.png',
  'HUSH': '/album-hush.png',
  'You': '/album-hush.png',
  '나의 하루': '/album-hush.png',
  'Ready To Go': '/album-ready-to-go.png',
  'Savior': '/album-project-s.png',
  '안개': '/album-project-s.png',
  '꼭 (Like a dream)': '/album-like-a-dream.png',
  'Small Talk': '/album-small-talk.png',
  'It Will Be': '/album-small-talk.png',
  'Go Again': '/album-small-talk.png',
  '모범답안 (Answer)': '/album-otm.png',

  '다시 돌아와': '/infinite/infinite-album-first-invasion.jpg',
  "She's Back": '/infinite/infinite-album-first-invasion.jpg',
  'BTD (Before The Dawn)': '/infinite/infinite-album-evolution.jpg',
  "Nothing's Over": '/infinite/infinite-album-inspirit.jpg',
  'Can U Smile': '/infinite/infinite-album-inspirit.jpg',
  내꺼하자: '/infinite/infinite-album-over-the-top.jpg',
  '파라다이스 (Paradise)': '/infinite/infinite-album-paradise.jpg',
  추격자: '/infinite/infinite-album-infinitize.jpg',
  'Man In Love (남자가 사랑할 때)':
    '/infinite/infinite-album-new-challenge.jpg',
  '그리움이 닿는 곳에': '/infinite/infinite-album-new-challenge.jpg',
  Destiny: '/infinite/infinite-album-destiny.jpg',
  'Last Romeo': '/infinite/infinite-album-season-2.jpg',
  소나기: '/infinite/infinite-album-season-2.jpg',
  Back: '/infinite/infinite-album-be-back.jpg',
  Bad: '/infinite/infinite-album-reality.jpg',
  '태풍 (The Eye)': '/infinite/infinite-album-infinite-only.jpg',
  'Tell Me': '/infinite/infinite-album-top-seed.jpg',
  'New Emotions': '/infinite/infinite-album-13egin.jpg',
  Dangerous: '/infinite/infinite-album-like-infinite.jpg',
};

const getAlbumCover = (title: string): string => {
  return albumCovers[title] || '';
};

// Normalize text for search (lowercase, remove spaces)
const normalizeText = (text: string): string => {
  return text.toLowerCase().replace(/\s+/g, '');
};

const ChantThumbnail = ({ item }: { item: ChantItem }) => {
  const videoId = getYoutubeVideoId(item.youtube_url);

  return (
    <>
      <span className="cheering-thumbnail">
        <span aria-hidden="true">{item.title}</span>
        {videoId && (
          <img
            src={`https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`}
            alt=""
            loading="lazy"
            onError={(event) => { event.currentTarget.hidden = true; }}
          />
        )}
        {item.is_fanchat && <span className="cheering-item-badge fanchat">응원법</span>}
      </span>
      <span className="cheering-item-title">{item.title}</span>
    </>
  );
};

const Cheering: React.FC = () => {
  usePreventZoom();

  const { artist: artistParam } = useParams();
  const initialArtist: ArtistType = artistParam === 'infinite' ? 'infinite' : 'sungkyu';
  const [fanchatOnly, setFanchatOnly] = useState(false);
  const [artist, setArtist] = useState<ArtistType>(initialArtist);
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    try {
      return window.localStorage.getItem(VIEW_MODE_STORAGE_KEY) === 'thumbnail' ? 'thumbnail' : 'list';
    } catch {
      return 'list';
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<ChantItem | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const previousViewMode = useRef(viewMode);
  const previousPositions = useRef<Map<Element, DOMRect> | null>(null);

  useEffect(() => {
    const nextArtist: ArtistType = artistParam === 'infinite' ? 'infinite' : 'sungkyu';
    setArtist(nextArtist);
    setFanchatOnly(false);
  }, [artistParam]);

  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    try {
      window.localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
    } catch {
      // 브라우저 저장소에 접근할 수 없어도 보기 전환은 동작한다.
    }
  };

  const handleFanchatFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const results = resultsRef.current;
    if (results?.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      previousPositions.current = new Map(
        Array.from(results.children, (card) => [card, card.getBoundingClientRect()]),
      );
    }
    setFanchatOnly(event.target.checked);
  };

  useLayoutEffect(() => {
    const results = resultsRef.current;
    const viewChanged = previousViewMode.current !== viewMode;
    const positions = previousPositions.current;
    previousViewMode.current = viewMode;
    previousPositions.current = null;

    if (!results?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (viewChanged) {
      const animation = results.animate(
        [{ opacity: 0.55, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
        { duration: 200, easing: 'ease-out' },
      );
      return () => animation.cancel();
    }

    if (!positions) return;

    const options = { duration: 220, easing: 'ease-out' };
    const animations = Array.from(results.children, (card) => {
      const previous = positions.get(card);
      if (!previous) return card.animate([{ opacity: 0 }, { opacity: 1 }], options);

      const current = card.getBoundingClientRect();
      const x = previous.left - current.left;
      const y = previous.top - current.top;
      if (x === 0 && y === 0) return null;

      return card.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], options);
    });

    return () => animations.forEach((animation) => animation?.cancel());
  }, [fanchatOnly, viewMode]);

  const activeChantData =
    artist === 'sungkyu'
      ? (chantData as ChantItem[])
      : (infiniteChantData as ChantItem[]);

  const filteredData = activeChantData.filter((item) => {
    if (fanchatOnly && !item.is_fanchat) return false;

    // Filter by search query
    if (searchQuery.trim()) {
      const normalizedQuery = normalizeText(searchQuery);
      const titleMatch = normalizeText(item.title).includes(normalizedQuery);
      const aliasMatch = item.aliases.some((alias) =>
        normalizeText(alias).includes(normalizedQuery),
      );
      const chantText = typeof item.chant === 'string' ? item.chant : item.chant.join('\n');
      const chantMatch = normalizeText(chantText).includes(normalizedQuery);

      if (!titleMatch && !aliasMatch && !chantMatch) return false;
    }

    return true;
  });
  const sortedData =
    [...filteredData].sort((a, b) => {
      const dateA = new Date(a.releaseDate).getTime();
      const dateB = new Date(b.releaseDate).getTime();

      return dateA - dateB;
    });

  const handleItemClick = (item: ChantItem) => setSelectedItem(item);
  const handleCloseModal = () => setSelectedItem(null);

  return (
    <div className="app">
      <Header />
      <GuideMenu />
      <main className="main-content cheering-main">
        <div className="cheering-search-container">
          <div className="cheering-search-box">
            <img
              src={process.env.PUBLIC_URL + '/search-icon.svg'}
              alt="Search"
              className="cheering-search-icon"
            />
            <input
              type="text"
              className="cheering-search-input"
              placeholder="곡명 또는 가사를 입력하세요."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="cheering-filter-row">
            <label className="cheering-fanchat-filter">
              <input
                type="checkbox"
                checked={fanchatOnly}
                onChange={handleFanchatFilterChange}
              />
              <span>응원법이 있는 곡만 보기</span>
            </label>
            <div className="cheering-view-toggle" data-view={viewMode} role="group" aria-label="응원법 보기 방식">
              <button
                type="button"
                aria-label="목록형"
                aria-pressed={viewMode === 'list'}
                onClick={() => handleViewModeChange('list')}
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M7 5h10M7 10h10M7 15h10M3 5h.5M3 10h.5M3 15h.5" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="썸네일형"
                aria-pressed={viewMode === 'thumbnail'}
                onClick={() => handleViewModeChange('thumbnail')}
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="3" y="3" width="5" height="5" rx="1" />
                  <rect x="12" y="3" width="5" height="5" rx="1" />
                  <rect x="3" y="12" width="5" height="5" rx="1" />
                  <rect x="12" y="12" width="5" height="5" rx="1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div ref={resultsRef} className={viewMode === 'thumbnail' ? 'cheering-thumbnail-grid' : 'cheering-list'}>
          {sortedData.map((item) => (
            <button
              type="button"
              key={item.title}
              className={viewMode === 'thumbnail' ? 'cheering-thumbnail-card' : 'cheering-item'}
              onClick={() => handleItemClick(item)}
            >
              {viewMode === 'thumbnail' ? <ChantThumbnail item={item} /> : (
                <>
                  <span className="cheering-item-left">
                    <span className="cheering-item-album">
                      {getAlbumCover(item.title) ? (
                        <img
                          src={process.env.PUBLIC_URL + getAlbumCover(item.title)}
                          alt=""
                          className="cheering-item-album-img"
                        />
                      ) : (
                        <span className="cheering-item-album-placeholder" />
                      )}
                    </span>
                    <span className="cheering-item-title">{item.title}</span>
                  </span>
                  <span className="cheering-item-right">
                    {item.is_fanchat && <span className="cheering-item-badge fanchat">응원법</span>}
                    <img
                      src={process.env.PUBLIC_URL + '/arrow-icon.svg'}
                      alt=""
                      className="cheering-item-arrow"
                    />
                  </span>
                </>
              )}
            </button>
          ))}
          {filteredData.length === 0 && (
            <div className="cheering-empty-message">
              {artist === 'infinite' && activeChantData.length === 0
                ? '인피니트 응원법을 준비 중입니다.'
                : '검색 결과가 없습니다.'}
            </div>
          )}
        </div>
        <div className="cheering-footer-message">
          <p>제안 또는 오류 제보는</p>
          <p>음총팀 이메일로 부탁드립니다!</p>
          <p>sungkyustream@gmail.com</p>
        </div>
      </main>
      <Footer />

      {selectedItem && <ChantModal item={selectedItem} onClose={handleCloseModal} artist={artist} />}
    </div>
  );
};

export default Cheering;

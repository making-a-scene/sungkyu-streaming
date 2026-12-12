import React, { useCallback, useEffect, useRef, useState } from 'react';
import '../App.css';
import { getYoutubeVideoId } from '../utils/youtube';

export type ChantItem = {
  title: string;
  releaseDate: string;
  is_fanchat: boolean;
  is_chorus?: boolean;
  aliases: string[];
  chant: string | string[];
  tag?: string;
  youtube_url?: string;
};

const getYoutubeEmbedUrl = (url: string): string => {
  const videoId = getYoutubeVideoId(url);
  return videoId && !url.includes('/embed/') ? `https://www.youtube.com/embed/${videoId}` : url;
};

type ChantColor = 'chant-yellow' | 'chant-blue' | 'chant-green';
type ChantHighlights = Record<ChantColor, boolean>;

const chantMarkers: Record<string, { end: string; className: ChantColor }> = {
  '<<': { end: '>>', className: 'chant-yellow' },
  '[[': { end: ']]', className: 'chant-blue' },
  '{{': { end: '}}', className: 'chant-green' },
};

const parseChant = (chant: ChantItem['chant'], highlights: ChantHighlights) => {
  const lines = typeof chant === 'string' ? chant.split('\n') : chant;
  return lines.map((line, lineIndex) => {
    const parts: React.ReactNode[] = [];
    let remaining = line;
    let keyCounter = 0;

    while (remaining.length > 0) {
      const opening = /<<|\[\[|\{\{/.exec(remaining);
      if (!opening) {
        parts.push(<span key={`${lineIndex}-${keyCounter++}`}>{remaining}</span>);
        break;
      }

      const nextMarkerStart = opening.index;
      const marker = chantMarkers[opening[0]];

      if (nextMarkerStart > 0) {
        parts.push(
          <span key={`${lineIndex}-${keyCounter++}`}>
            {remaining.substring(0, nextMarkerStart)}
          </span>,
        );
      }

      const endIndex = remaining.indexOf(marker.end, nextMarkerStart + 2);
      const coloredText = remaining.slice(nextMarkerStart + 2, endIndex === -1 ? undefined : endIndex);
      parts.push(
        <span key={`${lineIndex}-${keyCounter++}`} className={highlights[marker.className] ? marker.className : undefined}>
          {coloredText}
        </span>,
      );

      if (endIndex === -1) break;
      remaining = remaining.substring(endIndex + 2);
    }

    return (
      <p key={lineIndex} className="chant-line">
        {parts.length > 0 ? parts : '\u00A0'}
      </p>
    );
  });
};

const ChantModal = ({ item, onClose, artist = 'sungkyu' }: {
  item: ChantItem;
  onClose: () => void;
  artist?: 'sungkyu' | 'infinite';
}) => {
  const [isClosing, setIsClosing] = useState(false);
  const [highlights, setHighlights] = useState<ChantHighlights>({
    'chant-yellow': true,
    'chant-blue': true,
    'chant-green': true,
  });
  const lead = artist === 'sungkyu' ? '성규' : '멤버';
  const legend = [
    { color: 'chant-yellow', desktop: '노래 가사 같이 부르기', mobile: '가사 같이 부르기' },
    { color: 'chant-blue', desktop: '응원법 크게 외치기', mobile: '크게 외치기' },
    { color: 'chant-green', desktop: lead + '의 리드에 맞춰 떼창', mobile: lead + ' 리드에 맞춰 떼창' },
  ] as const;
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const handleClose = useCallback(() => {
    if (closeTimer.current) return;
    setIsClosing(true);
    closeTimer.current = setTimeout(onClose, 250);
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
      if (event.key === 'Tab') {
        const controls = Array.from(
          dialog.current?.querySelectorAll<HTMLElement>('button, iframe, a[href], input, [tabindex="0"]') ?? [],
        ).filter(control => control.getClientRects().length > 0);
        if (!controls.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [handleClose]);

  return (
        <div
          className={`cheering-modal-overlay ${isClosing ? 'closing' : ''}`}
          onClick={handleClose}
        >
          <div
            role="dialog"
            ref={dialog}
            aria-modal="true"
            aria-label={`${item.title} 가사·응원법`}
            className={`cheering-modal ${isClosing ? 'closing' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cheering-modal-header">
              <div className="cheering-modal-title-container">
                <span className="cheering-modal-title">
                  {item.title}
                </span>
                {item.is_fanchat && (
                  <span className="cheering-modal-badge fanchat">응원법</span>
                )}
              </div>
              <button
                type="button"
                aria-label="가사·응원법 닫기"
                ref={closeButton}
                className="cheering-modal-close"
                onClick={handleClose}
              >
                <img
                  src={process.env.PUBLIC_URL + '/close-icon.svg'}
                  alt="Close"
                />
              </button>
            </div>
            <div className="cheering-modal-content">
              {(['desktop', 'mobile'] as const).map(layout => (
                <div key={layout} className={`cheering-modal-info-box cheering-modal-info-box-${layout}`}>
                  {legend.map(({ color, ...labels }) => (
                    <button
                      key={color}
                      type="button"
                      className={color}
                      aria-pressed={highlights[color]}
                      onClick={() => setHighlights(previous => ({ ...previous, [color]: !previous[color] }))}
                    >
                      {layout === 'desktop' && <span className="cheering-modal-heart" aria-hidden="true" />}{' '}
                      {labels[layout]}
                    </button>
                  ))}
                </div>
              ))}
              {item.youtube_url && (
                <div className="cheering-modal-youtube">
                  <iframe
                    src={getYoutubeEmbedUrl(item.youtube_url)}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
              <div className="cheering-modal-lyrics">
                {parseChant(item.chant, highlights)}
              </div>
            </div>
          </div>
        </div>
  );
};

export default ChantModal;

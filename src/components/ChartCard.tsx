import React from 'react';
import type { ChartEntry } from '../data/charts';
import '../App.css';

export type { ChartEntry } from '../data/charts';

// 차트명 키워드 → 플랫폼 아이콘
const PLATFORM_ICONS: [string, string][] = [
    ['멜론', '/assets/b8af7c06789987325e94b2ffdf106371ee381a1f.png'],
    ['지니', '/assets/d6b1c5cb4ff44286079e79d7ad0682bd8ed1f357.png'],
    ['벅스', '/assets/f7b71e5a8c6270a1b988ea59fa800e1a12dcf81d.png'],
    ['플로', '/assets/661c8273b064e8efd3a9aa68a0a26e191cb6c129.png'],
    ['바이브', '/assets/eba6020c5e645ff8c96da96b2367bb65f6a57e25.png'],
];

function getPlatformIcon(chartName: string): string {
    for (const [keyword, icon] of PLATFORM_ICONS) {
        if (chartName.includes(keyword)) return icon;
    }
    return '';
}

// API 차트명 → 피그마 디자인 차트명 매핑
const CHART_NAME_MAP: Record<string, string> = {
    '멜론 TOP 100': '멜론 TOP100',
    '멜론 HOT 100(30일)': '멜론 HOT100(30일)',
    '멜론 HOT 100(100일)': '멜론 HOT100(100일)',
    '지니 TOP 200': '지니 TOP200',
    '벅스': '벅스 실시간',
    '플로': '플로 차트',
    '바이브 TOP 100': '바이브 TOP100',
};

function displayChartName(name: string): string {
    return CHART_NAME_MAP[name] ?? name;
}

function AlbumArt({ song }: { song: ChartEntry }) {
    const [failed, setFailed] = React.useState(false);
    if (!song.albumArt || failed) {
        return <span className="chart-song-art chart-song-art-placeholder" aria-hidden="true">♪</span>;
    }
    return (
        <img
            className="chart-song-art"
            src={song.albumArt}
            alt={song.albumName || song.title}
            onError={() => setFailed(true)}
        />
    );
}

interface ChartCardProps {
    chartName: string;
    songs: ChartEntry[];
    updatedAt: string;
    prevSongs?: ChartEntry[];
}

// "2026-02-24 20:28" → "2026.02.24. 20:00"
function formatTime(dt: string): string {
    const [datePart, timePart] = dt.split(' ');
    const hour = timePart?.split(':')[0] || '00';
    return `${datePart.replace(/-/g, '.')}. ${hour}:00`;
}

const ChartCard: React.FC<ChartCardProps> = ({ chartName, songs, updatedAt, prevSongs }) => {
    const icon = getPlatformIcon(chartName);

    const getRankChange = (song: ChartEntry): number | null => {
        const sameTitle = (s: ChartEntry) => s.title === song.title && s.artist === song.artist;
        const matches = prevSongs?.filter(sameTitle);
        if (!matches?.length) return null;

        const sameAlbum = matches.find(s => s.albumName && s.albumName === song.albumName);
        if (sameAlbum) return sameAlbum.rank - song.rank;

        // 앨범 정보가 없는 이력은 양쪽에서 곡을 하나로 특정할 수 있을 때만 비교한다.
        if (matches.length !== 1 || songs.filter(sameTitle).length !== 1) return null;
        const [prev] = matches;
        return prev.albumName && song.albumName ? null : prev.rank - song.rank;
    };

    return (
        <div className="chart-card">
            <div className="chart-card-header">
                <div className="chart-card-platform">
                    {icon && <img src={icon} alt="" className="chart-platform-icon" />}
                    <span className="chart-card-name">{displayChartName(chartName)}</span>
                </div>
                <span className="chart-card-time">{formatTime(updatedAt)}</span>
            </div>
            {songs.length > 0 ? (
                <ul className="chart-card-songs">
                    {songs.map(song => {
                        const change = getRankChange(song);
                        return (
                            <li className="chart-song-entry" key={`${song.title}-${song.rank}`}>
                                <div className="chart-song-left">
                                    <AlbumArt key={song.albumArt} song={song} />
                                    <div className="chart-song-info">
                                        <span className="chart-song-title">{song.title}</span>
                                        {song.albumName && <span className="chart-song-album">{song.albumName}</span>}
                                    </div>
                                </div>
                                <div className="chart-song-rank">
                                    <span className="chart-rank-number">{song.rank}위</span>
                                    {change !== null && (
                                        <span className={`chart-rank-change ${change > 0 ? 'up' : change < 0 ? 'down' : 'same'}`}>
                                            {change > 0 ? `${change}↑` : change < 0 ? `${Math.abs(change)}↓` : '-'}
                                        </span>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <div className="chart-card-empty">차트 아웃</div>
            )}
        </div>
    );
};

export default ChartCard;

import type { CrawlData } from './crawlers';

const TITLE_SONG = 'Break The Silence';
const TWEET_ARTIST = '김성규';

function findTitleSongRank(
    chart: { chart_name: string; artist_ranks: { rank: number; title: string; artist: string }[] },
): number | null {
  const entry = chart.artist_ranks.find(
      (e) => e.artist.includes(TWEET_ARTIST) && e.title.toLowerCase().includes(TITLE_SONG.toLowerCase()),
  );
  return entry ? entry.rank : null;
}

function formatRankChange(currentRank: number | null, previousRank: number | null): string | null {
  if (currentRank === null || previousRank === null) return null;
  const diff = previousRank - currentRank;
  if (diff > 0) return `🔺${diff}`;
  if (diff < 0) return `🔻${Math.abs(diff)}`;
  return '-';
}

function formatViewCount(count: number): string {
  return count.toLocaleString('en-US');
}

function parseDateTime(updatedAt: string): { dateStr: string; hour: number } {
  // updated_at format: "2026-02-24 20:28" or "2026-02-24 20:28:59"
  const [datePart, timePart] = updatedAt.split(' ');
  const [year, month, day] = datePart.split('-');
  const hour = parseInt(timePart.split(':')[0], 10);
  return {
    dateStr: `${year}.${month}.${day}`,
    hour,
  };
}

/**
 * 차트인된 차트만 포함하여 트윗 포맷팅.
 * 하나도 차트인되어 있지 않으면 null 반환.
 */
export function formatChartInTweet(current: CrawlData, previous: CrawlData | null): string | null {
  const chartInCharts = current.charts.filter((chart) => findTitleSongRank(chart) !== null);
  if (chartInCharts.length === 0) {
    return null;
  }

  return formatTweet({ ...current, charts: chartInCharts }, previous);
}

/** 전달받은 차트 순위와 타이틀곡 MV 조회수를 함께 표시한다. */
export function formatTweet(current: CrawlData, previous: CrawlData | null): string {
  const { dateStr, hour } = parseDateTime(current.updated_at);
  const hashtag = `#${TITLE_SONG.replace(/ /g, '')}`;

  const lines: string[] = [];

  // Header
  lines.push(`${dateStr} ${hour}시`);
  lines.push(`김성규 ${hashtag} 음원 차트 순위`);
  lines.push('');

  // Chart lines
  for (const chart of current.charts) {
    const currentRank = findTitleSongRank(chart);

    let previousRank: number | null = null;
    if (previous) {
      const prevChart = previous.charts.find((c) => c.chart_name === chart.chart_name);
      if (prevChart) {
        previousRank = findTitleSongRank(prevChart);
      }
    }

    const rankStr = currentRank !== null ? `${currentRank}위` : '-';
    const changeStr = formatRankChange(currentRank, previousRank);

    if (changeStr !== null) {
      lines.push(`${chart.chart_name} ${rankStr} (${changeStr})`);
    } else {
      lines.push(`${chart.chart_name} ${rankStr}`);
    }
  }

  // YouTube MV view count
  const titleVideo = current.youtube?.find((v) =>
      v.title.toLowerCase().includes(TITLE_SONG.toLowerCase()),
  );
  if (titleVideo && Number.isFinite(titleVideo.viewCount)) {
    let mvLine = `MV ${formatViewCount(titleVideo.viewCount)}회`;
    const prevVideo = previous?.youtube?.find((v) => v.id === titleVideo.id);
    if (prevVideo && titleVideo.viewCount > prevVideo.viewCount) {
      mvLine += ` (🔺${formatViewCount(titleVideo.viewCount - prevVideo.viewCount)})`;
    }
    lines.push('', mvLine);
  }

  // Footer hashtags
  lines.push('');
  lines.push('#김성규 #KIMSUNGKYU #BreakTheSilence');

  return lines.join('\n');
}

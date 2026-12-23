import axios from 'axios';
import * as cheerio from 'cheerio';
import { albumInfo, chartResult, joinArtists, type ArtistFilter, type ChartEntry, type ChartResult } from './chart';

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
};

function multiArtistNames(onClick?: string): string {
  // 벅스는 첫 가수만 노출하고 '아티스트 전체보기'에 이름||표시명||ID||상태 목록을 담는다.
  const list = onClick?.match(/openMultiArtistSearchResultPopLayer\(\s*this\s*,\s*(['"])([\s\S]*?)\1\s*,/)?.[2];
  if (!list) return '';

  return joinArtists(list.split(/\\+n|\r?\n/).map(item => {
    const [name, displayName] = item.split('||');
    return displayName || name;
  }));
}

export async function crawlBugs(artists?: ArtistFilter): Promise<ChartResult> {
  const { data: html } = await axios.get('https://music.bugs.co.kr/chart', {
    headers: HEADERS,
  });
  const $ = cheerio.load(html);
  const chart: ChartEntry[] = [];

  $('p.title').each((i, el) => {
    const row = $(el).closest('tr');
    const artist = row.find('p.artist');
    const credits = multiArtistNames(artist.find('a.more').attr('onclick'));
    const links = artist.find('a:not(.more)').toArray();
    chart.push({
      rank: i + 1,
      title: $(el).text().trim().split('\n')[0],
      artist: credits || joinArtists(links.map(link => $(link).text())) || artist.text().trim(),
      ...albumInfo(row.find('a.album').first().text(), row.find('a.thumbnail img').attr('src')),
    });
  });

  return chartResult('벅스', chart, artists);
}

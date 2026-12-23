import axios from 'axios';
import * as cheerio from 'cheerio';
import { albumInfo, type ChartEntry, type ChartResult } from './chart';

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
};

export async function crawlBugs(artist: string): Promise<ChartResult> {
  const { data: html } = await axios.get('https://music.bugs.co.kr/chart', {
    headers: HEADERS,
  });
  const $ = cheerio.load(html);
  const chart: ChartEntry[] = [];

  $('p.title').each((i, el) => {
    const row = $(el).closest('tr');
    chart.push({
      rank: i + 1,
      title: $(el).text().trim().split('\n')[0],
      artist: row.find('p.artist').first().text().trim().split('\n')[0],
      ...albumInfo(row.find('a.album').first().text(), row.find('a.thumbnail img').attr('src')),
    });
  });

  return {
    chart_name: '벅스',
    artist_ranks: chart.filter((entry) => entry.artist === artist),
  };
}

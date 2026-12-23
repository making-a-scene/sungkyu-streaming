import axios from 'axios';
import * as cheerio from 'cheerio';
import { albumInfo, chartResult, joinArtists, type ArtistFilter, type ChartEntry, type ChartResult } from './chart';

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
};

async function fetchGeniePage(page: number): Promise<ChartEntry[]> {
  const url = `https://www.genie.co.kr/chart/top200?ditc=D&rtm=Y&pg=${page}`;
  const { data: html } = await axios.get(url, { headers: HEADERS });
  const $ = cheerio.load(html);
  const chart: ChartEntry[] = [];

  $('table.list-wrap a.title.ellipsis').each((j, el) => {
    const row = $(el).closest('tr');
    chart.push({
      rank: (page - 1) * 50 + j + 1,
      title: $(el).text().trim(),
      artist: joinArtists(row.find('a.artist.ellipsis').toArray().map(link => $(link).text())),
      ...albumInfo(row.find('a.albumtitle').first().text(), row.find('a.cover img').attr('src')),
    });
  });

  return chart;
}

export async function crawlGenie(artists?: ArtistFilter): Promise<ChartResult> {
  const pages = await Promise.all([1, 2, 3, 4].map(fetchGeniePage));
  return chartResult('지니 TOP 200', pages.flat(), artists);
}

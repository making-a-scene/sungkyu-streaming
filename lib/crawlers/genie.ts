import axios from 'axios';
import * as cheerio from 'cheerio';
import { albumInfo, type ChartEntry, type ChartResult } from './chart';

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
      artist: row.find('a.artist.ellipsis').first().text().trim(),
      ...albumInfo(row.find('a.albumtitle').first().text(), row.find('a.cover img').attr('src')),
    });
  });

  return chart;
}

export async function crawlGenie(artist: string): Promise<ChartResult> {
  const pages = await Promise.all([1, 2, 3, 4].map(fetchGeniePage));
  const chart = pages.flat();

  return {
    chart_name: '지니 TOP 200',
    artist_ranks: chart.filter((entry) => entry.artist === artist),
  };
}

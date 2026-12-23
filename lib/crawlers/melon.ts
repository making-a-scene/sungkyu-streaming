import axios from 'axios';
import * as cheerio from 'cheerio';
import { albumInfo, chartResult, joinArtists, type ArtistFilter, type ChartEntry, type ChartResult } from './chart';

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
};

const MELON_CHARTS = [
  { name: '멜론 TOP 100', url: 'https://www.melon.com/chart/index.htm' },
  { name: '멜론 HOT 100(30일)', url: 'https://www.melon.com/chart/hot100/index.htm?chartType=D30' },
  { name: '멜론 HOT 100(100일)', url: 'https://www.melon.com/chart/hot100/index.htm?chartType=D100' },
];

async function fetchMelonChart(url: string): Promise<ChartEntry[]> {
  const { data: html } = await axios.get(url, { headers: HEADERS });
  const $ = cheerio.load(html);
  const chart: ChartEntry[] = [];

  $('.service_list_song tr.lst50, .service_list_song tr.lst100').each((i, el) => {
    const row = $(el);
    const title = row.find('.rank01 span a').first().text().trim();
    const artist = joinArtists(row.find('.rank02 a').toArray().map(link => $(link).text()));
    if (title && artist) {
      chart.push({
        rank: i + 1,
        title,
        artist,
        ...albumInfo(row.find('.rank03 a').first().text(), row.find('a.image_typeAll img').attr('src')),
      });
    }
  });

  return chart;
}

export async function crawlMelon(artists?: ArtistFilter): Promise<ChartResult[]> {
  return Promise.all(
    MELON_CHARTS.map(async ({ name, url }) => chartResult(name, await fetchMelonChart(url), artists))
  );
}

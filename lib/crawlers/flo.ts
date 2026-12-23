import axios from 'axios';
import { albumInfo, type ChartEntry, type ChartResult } from './chart';

interface FloTrack {
  name: string;
  artistList: { name: string }[];
  album?: {
    title?: string;
    imgList?: { size: number; url: string }[];
  };
}

export async function crawlFlo(artist: string): Promise<ChartResult> {
  const { data } = await axios.get(
    'https://www.music-flo.com/api/display/v1/browser/chart/1/track/list?size=100'
  );

  const trackList: FloTrack[] = data.data.trackList;
  const chart: ChartEntry[] = trackList.map((track, i) => {
    const imgList = track.album?.imgList;
    const images = Array.isArray(imgList) ? imgList : [];
    const cover = images.find(image => image?.size === 140 && image.url)
      ?? images.find(image => image?.url);
    return {
      rank: i + 1,
      title: track.name,
      artist: track.artistList[0].name,
      ...albumInfo(track.album?.title, cover?.url),
    };
  });

  return {
    chart_name: '플로',
    artist_ranks: chart.filter((entry) => entry.artist === artist),
  };
}

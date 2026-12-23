export interface ChartEntry {
  rank: number;
  title: string;
  artist: string;
  // 이전 차트 이력이나 일부 음원 사이트 응답에는 앨범 정보가 없을 수 있다.
  albumName?: string;
  albumArt?: string;
}

export interface ChartResult {
  chart_name: string;
  artist_ranks: ChartEntry[];
}

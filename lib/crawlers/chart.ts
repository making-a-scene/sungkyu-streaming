export type { ChartEntry, ChartResult } from '../../src/data/charts';

export function albumInfo(name: unknown, imageUrl: unknown) {
  // 지니의 //image.genie.co.kr/... 주소도 HTTPS로 저장한다.
  const url = typeof imageUrl === 'string' ? imageUrl.trim().replace(/^\/\//, 'https://') : '';
  return {
    albumName: typeof name === 'string' ? name.trim() || undefined : undefined,
    albumArt: url.startsWith('https://') ? url : undefined,
  };
}

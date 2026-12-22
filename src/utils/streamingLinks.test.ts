import { playlist } from '../data/playlist';
import { songs, type Platform } from '../data/songs';
import { getStreamingLink, type DeviceType } from './streamingLinks';

// public/streaming-list.png의 곡명과 반복 위치를 실제 재생 목록과 독립적으로 검증한다.
const imageTitles = [
    'Break The Silence', 'It Will Be', 'Climax', 'Over It',
    'Break The Silence', '60초', 'Shine', '너여야만 해',
    'Break The Silence', 'Dreaming', '널 떠올리면 (When I think about you)', '그림', '모범답안 (Answer)',
    'Break The Silence', 'Over It', '눈이 내리면', '하얀 고백 (Lately)',
];

const mobile: DeviceType[] = ['android', 'ios', 'ipad'];
const desktop: DeviceType[] = ['windows', 'mac'];
const formats: [Platform, DeviceType[], string, string, boolean][] = [
    ['melon', ['android'], 'melonapp://play?ctype=1&menuid=0&cid=', ',', true],
    ['melon', ['windows'], 'melonapp://play?cType=1&menuId=0&cList=', ',', true],
    ['melon', ['mac'], 'melonplayer://play?menuid=0&cflag=1&cid=', ',', true],
    ['melon', ['ios'], 'melonapp://play/?ctype=1&menuid=0&cid=', ',', false],
    ['melon', ['ipad'], 'melonipad://play/?ctype=1&menuid=0&cid=', ',', false],
    ['genie', ['android'], 'cromegenie://scan/?landing_type=31&landing_target=', ';', false],
    ['genie', ['ios', 'ipad'], 'ktolleh00167://landing/?landing_type=31&landing_target=', ';', false],
    ['genie', desktop, 'https://www.genie.co.kr/player/shareProcessV2?xgnm=', ';', false],
    ['bugs', mobile, 'bugs3://app/tracks/lists?title=%EC%A0%84%EC%B2%B4%EB%93%A3%EA%B8%B0&miniplay=Y&track_ids=', '|', false],
    ['bugs', desktop, 'https://music.bugs.co.kr/newPlayer?trackId=', ',', false],
    ['flo', mobile, 'flomusic://play/track?ids=', ',', false],
    ['vibe', mobile, 'vibe://listen?version=3&trackIds=', ',', true],
];

test('곡별로 플랫폼 ID가 하나씩 있고 보관곡과 연주곡도 구분된다', () => {
    const platforms: Platform[] = ['melon', 'genie', 'bugs', 'flo', 'vibe'];
    for (const platform of platforms) {
        const ids = Object.values(songs).map(song => song[platform]);
        for (const id of ids) expect(id).toMatch(/^\d+$/);
        expect(new Set(ids).size).toBe(ids.length);
    }
    expect(songs.lately.artist).toBe('인피니트');
    expect(songs.lately.flo).toBe('2520251');
    expect(playlist.slice(4, 8).map(key => songs[key].bugs)).toEqual(['6522231', '2815212', '2803792', '4332864']);
});

for (const [platform, devices, prefix, separator, grouped] of formats) {
    test.each(devices)(`${platform} %s 링크가 이미지의 17곡과 순서, 반복, 구분자를 유지한다`, device => {
        const link = getStreamingLink(platform, device);
        expect(Array.isArray(link)).toBe(grouped);
        if (!link) throw new Error('지원 기기의 링크가 없습니다.');

        const groups = (Array.isArray(link) ? link : [link]).map(url => {
            expect(url.slice(0, prefix.length)).toBe(prefix);
            const ids = url.slice(prefix.length).split(separator);
            // 빈 값, undefined, null, 잘못된 구분자와 마지막 구분자도 모두 실패한다.
            for (const id of ids) expect(id).toMatch(/^\d+$/);
            return ids;
        });

        const sizes = grouped ? [4, 4, 5, 4] : [17];
        expect(groups.map(group => group.length)).toEqual(sizes);
        expect(groups.map(group => new Set(group).size)).toEqual(grouped ? sizes : [13]);
        const ids = groups.flat();
        expect(ids).toHaveLength(17);
        expect(ids).toEqual(playlist.map(key => songs[key][platform]));
        const titles = new Map<string, string>(Object.values(songs).map(song => [song[platform], song.title]));
        expect(ids.map(id => titles.get(id))).toEqual(imageTitles);
    });
}

test.each(desktop)('%s에서는 플로와 바이브를 지원하지 않는다', device => {
    expect(getStreamingLink('flo', device)).toBeNull();
    expect(getStreamingLink('vibe', device)).toBeNull();
});

test('첫 곡이 아닌 ID가 반복되어도 그 직전까지 담고 새 그룹을 시작한다', () => {
    const prefix = 'vibe://listen?version=3&trackIds=';
    const { shine, climax, lately } = songs;
    expect(getStreamingLink('vibe', 'ios', ['shine', 'climax', 'climax', 'lately', 'climax'])).toEqual([
        prefix + [shine.vibe, climax.vibe].join(','),
        prefix + [climax.vibe, lately.vibe].join(','),
        prefix + climax.vibe,
    ]);
    expect(getStreamingLink('vibe', 'ios', [])).toEqual([]);
});

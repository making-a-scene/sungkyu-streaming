import { playlist } from '../data/playlist';
import { songs, type Platform, type SongKey } from '../data/songs';

export type DeviceType = 'android' | 'ios' | 'ipad' | 'windows' | 'mac';

const melonGroupPrefixes = {
    android: 'melonapp://play?ctype=1&menuid=0&cid=',
    windows: 'melonapp://play?cType=1&menuId=0&cList=',
    mac: 'melonplayer://play?menuid=0&cflag=1&cid=',
};

function groupedLinks(prefix: string, ids: readonly string[]): string[] {
    const groups: Set<string>[] = [];
    let group = new Set<string>();
    // 첫 중복 직전까지 최대한 담으면 순서를 유지하면서 그룹 수를 최소화할 수 있다.
    for (const id of ids) {
        if (group.has(id)) {
            groups.push(group);
            group = new Set();
        }
        group.add(id);
    }
    if (group.size) groups.push(group);
    return groups.map(ids => prefix + Array.from(ids).join(','));
}

export function getStreamingLink(
    platform: Platform,
    device: DeviceType,
    order: readonly SongKey[] = playlist,
): string | string[] | null {
    const desktop = device === 'windows' || device === 'mac';
    if (desktop && (platform === 'flo' || platform === 'vibe')) return null;

    const ids = order.map(key => songs[key][platform]);
    // 한 곡이라도 ID가 빠지면 해당 플랫폼의 불완전한 목록을 열지 않는다.
    if (!ids.length || ids.some(id => typeof id !== 'string' || !/^\d+$/.test(id))) return [];

    switch (platform) {
        case 'melon':
            if (device === 'ios' || device === 'ipad') {
                const scheme = device === 'ipad' ? 'melonipad' : 'melonapp';
                return `${scheme}://play/?ctype=1&menuid=0&cid=${ids.join(',')}`;
            }
            return groupedLinks(melonGroupPrefixes[device], ids);
        case 'genie': {
            const tracks = ids.join(';');
            if (desktop) return `https://www.genie.co.kr/player/shareProcessV2?xgnm=${tracks}`;
            const path = device === 'android' ? 'cromegenie://scan/' : 'ktolleh00167://landing/';
            return `${path}?landing_type=31&landing_target=${tracks}`;
        }
        case 'bugs':
            return desktop
                ? `https://music.bugs.co.kr/newPlayer?trackId=${ids.join(',')}`
                : `bugs3://app/tracks/lists?title=%EC%A0%84%EC%B2%B4%EB%93%A3%EA%B8%B0&miniplay=Y&track_ids=${ids.join('|')}`;
        case 'flo':
            return `flomusic://play/track?ids=${ids.join(',')}`;
        case 'vibe':
            return groupedLinks('vibe://listen?version=3&trackIds=', ids);
    }
}

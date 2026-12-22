export type Platform = 'melon' | 'genie' | 'bugs' | 'flo' | 'vibe';

type Song = {
    title: string;
    artist: string;
} & Record<Platform, string>;

// 목록에서 빠진 곡도 보관한다. 재생 순서와 반복은 playlist.ts에서만 관리한다.
export const songs = {
    sixtySeconds: {
        title: '60초', artist: '김성규',
        melon: '3964349', genie: '81626995', bugs: '2815212', flo: '2815212', vibe: '3361722',
    },
    itHasToBeYou: {
        title: '너여야만 해', artist: '김성규',
        melon: '5690596', genie: '84015417', bugs: '4332864', flo: '4332864', vibe: '5251972',
    },
    kontrol: {
        title: 'Kontrol', artist: '김성규',
        melon: '5690598', genie: '84015419', bugs: '4332866', flo: '4332866', vibe: '5251969',
    },
    theWindBlows: {
        title: '바람이 분다', artist: '김성규',
        melon: '37174657', genie: '105384302', bugs: '6232052', flo: '494763955', vibe: '82888984',
    },
    imCold: {
        title: 'I’m cold', artist: '김성규',
        melon: '33136332', genie: '91635253', bugs: '6033773', flo: '441650054', vibe: '43705378',
    },
    smallTalk: {
        title: 'Small Talk', artist: '김성규',
        melon: '36573055', genie: '102406372', bugs: '6204397', flo: '477039425', vibe: '65603274',
    },
    daydream: {
        title: 'Daydream', artist: '김성규',
        melon: '5690599', genie: '84015420', bugs: '4332867', flo: '4332867', vibe: '5251971',
    },
    trueLove: {
        title: 'True Love', artist: '김성규',
        melon: '30917488', genie: '87789346', bugs: '30964978', flo: '30964978', vibe: '20631248',
    },
    whenIThinkAboutYou: {
        title: '널 떠올리면 (When I think about you)', artist: '김성규',
        melon: '601405270', genie: '114076673', bugs: '6432119', flo: '577224475', vibe: '101375599',
    },
    overIt: {
        title: 'Over It', artist: '김성규',
        melon: '601332981', genie: '113971444', bugs: '6426606', flo: '576129937', vibe: '100900428',
    },
    dreaming: {
        title: 'Dreaming', artist: '김성규',
        melon: '601405271', genie: '114076674', bugs: '6432120', flo: '577224476', vibe: '101375600',
    },
    picture: {
        title: '그림', artist: '김성규',
        melon: '601405272', genie: '114076675', bugs: '6432121', flo: '577224477', vibe: '101375601',
    },
    answer: {
        title: '모범답안 (Answer)', artist: '김성규',
        melon: '601405273', genie: '114076676', bugs: '6432122', flo: '577224478', vibe: '101375602',
    },
    whenIThinkAboutYouInst: {
        title: '널 떠올리면 (When I think about you) (Inst.)', artist: '김성규',
        melon: '601405274', genie: '114076677', bugs: '6432123', flo: '577224479', vibe: '101375603',
    },
    breakTheSilence: {
        title: 'Break The Silence', artist: '김성규',
        melon: '604341455', genie: '118311409', bugs: '6522231', flo: '623297839', vibe: '110564978',
    },
    climax: {
        title: 'Climax', artist: '김성규',
        melon: '33136336', genie: '91635257', bugs: '6033777', flo: '441650058', vibe: '43705382',
    },
    itWillBe: {
        title: 'It Will Be', artist: '김성규',
        melon: '36573056', genie: '102406373', bugs: '6204398', flo: '477039426', vibe: '65603275',
    },
    ourSeason: {
        title: '우리의 계절', artist: '인피니트',
        melon: '602939762', genie: '116645733', bugs: '6504732', flo: '605076135', vibe: '107243478',
    },
    whenItSnows: {
        title: '눈이 내리면', artist: '김용준, 김성규',
        melon: '34400193', genie: '95300681', bugs: '6139777', flo: '449711854', vibe: '51996429',
    },
    lately: {
        title: '하얀 고백 (Lately)', artist: '인피니트',
        melon: '3635328', genie: '81182669', bugs: '2520251', flo: '2520251', vibe: '3081587',
    },
    shine: {
        title: 'Shine', artist: '김성규',
        melon: '3954116', genie: '81594637', bugs: '2803792', flo: '2803792', vibe: '3351410',
    },
} as const satisfies Record<string, Song>;

export type SongKey = keyof typeof songs;

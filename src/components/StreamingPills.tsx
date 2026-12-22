import React from 'react';
import { toast } from 'react-toastify';
import '../App.css';

type DeviceType = 'android' | 'ios' | 'ipad' | 'windows' | 'mac';

const getDeviceType = (): DeviceType => {
    const ua = navigator.userAgent;
    if (/Android/i.test(ua)) return 'android';
    if (/iPhone|iPod/i.test(ua)) return 'ios';
    // iPadOS 13+는 Macintosh로 표시되지만 터치스크린이 있음
    if (/iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ipad';
    if (/Macintosh/i.test(ua)) return 'mac';
    return 'windows';
};

const MELON_GROUPS = [
    '604341455,36573056,33136336,601332981',
    '604341455,3964349,3954116,5690596',
    '604341455,601405271,601405270,601405272,601405273',
    '604341455,601332981,34400193,3635328,'
];

const VIBE_GROUPS = [
    '110564978,65603275,43705382,100900428',
    '110564978,3361722,3351410,5251972',
    '110564978,101375600,101375599,101375601,101375602',
    '110564978,100900428,51996429,3081587',
];

const VIBE_LINKS = VIBE_GROUPS.map(ids => `vibe://listen?version=3&trackIds=${ids}`);

const PLATFORMS = [
    {
        name: '멜론',
        icon: '/assets/b8af7c06789987325e94b2ffdf106371ee381a1f.png',
        links: {
            android: MELON_GROUPS.map(ids => `melonapp://play?ctype=1&menuid=0&cid=${ids}`),
            ios: `melonapp://play/?ctype=1&menuid=0&cid=${MELON_GROUPS.join(',')}`,
            ipad: `melonipad://play/?ctype=1&menuid=0&cid=${MELON_GROUPS.join(',')}`,
            windows: MELON_GROUPS.map(ids => `melonapp://play?cType=1&menuId=0&cList=${ids}`),
            mac: MELON_GROUPS.map(ids => `melonplayer://play?menuid=0&cflag=1&cid=${ids}`)
        }
    },
    {
        name: '지니',
        icon: '/assets/d6b1c5cb4ff44286079e79d7ad0682bd8ed1f357.png',
        links: {
            android: `cromegenie://scan/?landing_type=31&landing_target=118311409;102406373;91635257;113971444;118311409;81626995;81594637;84015417;118311409;114076674;114076673;114076675;114076676;118311409;113971444;95300681;81182669`,
            ios: `ktolleh00167://landing/?landing_type=31&landing_target=118311409;102406373;91635257;113971444;118311409;81626995;81594637;84015417;118311409;114076674;114076673;114076675;114076676;118311409;113971444;95300681;81182669`,
            ipad: `ktolleh00167://landing/?landing_type=31&landing_target=118311409;102406373;91635257;113971444;118311409;81626995;81594637;84015417;118311409;114076674;114076673;114076675;114076676;118311409;113971444;95300681;81182669`,
            windows: `https://www.genie.co.kr/player/shareProcessV2?xgnm=118311409;102406373;91635257;113971444;118311409;81626995;81594637;84015417;118311409;114076674;114076673;114076675;114076676;118311409;113971444;95300681;81182669`,
            mac: `https://www.genie.co.kr/player/shareProcessV2?xgnm=118311409;102406373;91635257;113971444;118311409;81626995;81594637;84015417;118311409;114076674;114076673;114076675;114076676;118311409;113971444;95300681;81182669`,
        },
    },
    {
        name: '벅스',
        icon: '/assets/f7b71e5a8c6270a1b988ea59fa800e1a12dcf81d.png',
        links: {
            android: `bugs3://app/tracks/lists?title=%EC%A0%84%EC%B2%B4%EB%93%A3%EA%B8%B0&miniplay=Y&track_ids=6522231|6204398|6033777|6426606|6522231|6432120|6432119|6432121|6432122|6522231|6426606|6139777|2520251`,
            ios: `bugs3://app/tracks/lists?title=%EC%A0%84%EC%B2%B4%EB%93%A3%EA%B8%B0&miniplay=Y&track_ids=6522231|6204398|6033777|6426606|6522231|6432120|6432119|6432121|6432122|6522231|6426606|6139777|2520251`,
            ipad: `bugs3://app/tracks/lists?title=%EC%A0%84%EC%B2%B4%EB%93%A3%EA%B8%B0&miniplay=Y&track_ids=6522231|6204398|6033777|6426606|6522231|6432120|6432119|6432121|6432122|6522231|6426606|6139777|2520251`,
            windows: `https://music.bugs.co.kr/newPlayer?trackId=6522231,6204398,6033777,6426606,6522231,6432120,6432119,6432121,6432122,6522231,6426606,6139777,2520251`,
            mac: `https://music.bugs.co.kr/newPlayer?trackId=6522231,6204398,6033777,6426606,6522231,6432120,6432119,6432121,6432122,6522231,6426606,6139777,2520251`
        },
    },
    {
        name: '플로',
        icon: '/assets/661c8273b064e8efd3a9aa68a0a26e191cb6c129.png',
        links: {
            android: `flomusic://play/track?ids=623297839,477039426,441650058,576129937,623297839,2815212,2803792,4332864,623297839,577224476,577224475,577224477,577224478,623297839,576129937,449711854,2520251`,
            ios: `flomusic://play/track?ids=623297839,477039426,441650058,576129937,623297839,2815212,2803792,4332864,623297839,577224476,577224475,577224477,577224478,623297839,576129937,449711854,2520251`,
            ipad: `flomusic://play/track?ids=623297839,477039426,441650058,576129937,623297839,2815212,2803792,4332864,623297839,577224476,577224475,577224477,577224478,623297839,576129937,449711854,2520251`,
            windows: null,
            mac: null,
        },
    },
    {
        name: '바이브',
        icon: '/assets/eba6020c5e645ff8c96da96b2367bb65f6a57e25.png',
        links: {
            android: VIBE_LINKS,
            ios: VIBE_LINKS,
            ipad: VIBE_LINKS,
            windows: null,
            mac: null,
        },
    },
];

const StreamingPills: React.FC = () => {
    const dialog = React.useRef<HTMLDialogElement>(null);
    const [playlist, setPlaylist] = React.useState<{ name: string; links: string[] }>();
    const [next, setNext] = React.useState(0);

    const handleClick = (platform: typeof PLATFORMS[number]) => {
        const device = getDeviceType();
        const link = platform.links[device];

        if (!link) {
            toast.error(`${platform.name}는 현재 기기에서 지원하지 않습니다.`, {
                autoClose: 1500,
                hideProgressBar: true,
            });
            return;
        }

        if (Array.isArray(link)) {
            setPlaylist({ name: platform.name, links: link });
            setNext(0);
            dialog.current?.showModal();
            return;
        }

        window.location.href = link;
    };

    return (
        <div className="streaming-pills-section">
            <h2 className="home-section-title">원클릭 스밍리스트</h2>
            <div className="streaming-pills-container">
                {PLATFORMS.map((platform) => (
                    <button type="button"
                        key={platform.name}
                        className="streaming-pill"
                        onClick={() => handleClick(platform)}
                    >
                        <img
                            src={process.env.PUBLIC_URL + platform.icon}
                            alt=""
                            className="streaming-pill-icon"
                        />
                        <span className="streaming-pill-text">{platform.name}</span>
                    </button>
                ))}
            </div>
            <dialog
                ref={dialog}
                className="streaming-dialog"
                aria-labelledby="streaming-title"
                onClick={event => {
                    if (event.target === event.currentTarget) dialog.current?.close();
                }}
            >
                <div className="streaming-dialog-content">
                    <button type="button" aria-label="닫기" onClick={() => dialog.current?.close()}>×</button>
                    <h3 id="streaming-title">{playlist?.name} 원클릭 스밍리스트</h3>
                    <p>1번부터 4번까지 순서대로 모두 눌러 주세요.</p>
                    <div className="streaming-steps">
                        {playlist?.links.map((href, index) => (
                            <a
                                key={href}
                                href={href}
                                aria-current={index === next ? 'step' : undefined}
                                onClick={() => {
                                    if (index === next) setNext(index + 1);
                                }}
                            >
                                {index < next && <span aria-hidden="true">✓ </span>}
                                원클릭 {index + 1}
                            </a>
                        ))}
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default StreamingPills;

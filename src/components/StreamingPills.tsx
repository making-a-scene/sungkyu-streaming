import React from 'react';
import { toast } from 'react-toastify';
import type { Platform } from '../data/songs';
import { getStreamingLink, type DeviceType } from '../utils/streamingLinks';
import '../App.css';

const getDeviceType = (): DeviceType => {
    const ua = navigator.userAgent;
    if (/Android/i.test(ua)) return 'android';
    if (/iPhone|iPod/i.test(ua)) return 'ios';
    // iPadOS 13+는 Macintosh로 표시되지만 터치스크린이 있음
    if (/iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ipad';
    if (/Macintosh/i.test(ua)) return 'mac';
    return 'windows';
};

const PLATFORMS = [
    { id: 'melon', name: '멜론', icon: '/assets/b8af7c06789987325e94b2ffdf106371ee381a1f.png' },
    { id: 'genie', name: '지니', icon: '/assets/d6b1c5cb4ff44286079e79d7ad0682bd8ed1f357.png' },
    { id: 'bugs', name: '벅스', icon: '/assets/f7b71e5a8c6270a1b988ea59fa800e1a12dcf81d.png' },
    { id: 'flo', name: '플로', icon: '/assets/661c8273b064e8efd3a9aa68a0a26e191cb6c129.png' },
    { id: 'vibe', name: '바이브', icon: '/assets/eba6020c5e645ff8c96da96b2367bb65f6a57e25.png' },
] satisfies { id: Platform; name: string; icon: string }[];

const StreamingPills: React.FC = () => {
    const dialog = React.useRef<HTMLDialogElement>(null);
    const [playlist, setPlaylist] = React.useState<{ name: string; links: string[] }>();
    const [next, setNext] = React.useState(0);

    const handleClick = (platform: typeof PLATFORMS[number]) => {
        const link = getStreamingLink(platform.id, getDeviceType());

        if (!link?.length) {
            const message = link === null
                ? `${platform.name}는 현재 기기에서 지원하지 않습니다.`
                : `${platform.name} 스밍리스트의 음원 정보를 확인해 주세요.`;
            toast.error(message, {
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
                        key={platform.id}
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
                    {playlist && (
                        <p>{playlist.links.length === 1
                            ? '1번을 눌러 주세요.'
                            : `1번부터 ${playlist.links.length}번까지 순서대로 모두 눌러 주세요.`}</p>
                    )}
                    <div className="streaming-steps">
                        {playlist?.links.map((href, index) => (
                            <a
                                key={index}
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

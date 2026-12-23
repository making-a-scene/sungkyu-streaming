import { fireEvent, render, screen, within } from '@testing-library/react';
import ChartCard from './ChartCard';

const chart = { chartName: '멜론 TOP 100', updatedAt: '2026-12-23 19:05' };
const oldSong = { title: 'Kontrol', artist: '김성규', rank: 8 };
const song = { ...oldSong, albumName: '27', albumArt: 'https://example.com/27.jpg' };

test('다른 앨범에 실린 동명곡의 표지와 순위 변동을 각각 표시한다', () => {
    const live = { ...song, rank: 10, albumName: 'Live', albumArt: 'https://example.com/live.jpg' };
    render(<ChartCard {...chart} songs={[song, live]}
        prevSongs={[{ ...live, rank: 7 }, { ...song, rank: 9 }]} />);

    const [first, second] = screen.getAllByRole('listitem');
    expect(within(first).getByText('27')).toBeInTheDocument();
    expect(within(first).getByRole('img', { name: '27' })).toHaveAttribute('src', song.albumArt);
    expect(within(first).getByText('1↑')).toBeInTheDocument();
    expect(within(second).getByText('Live')).toBeInTheDocument();
    expect(within(second).getByRole('img', { name: 'Live' })).toHaveAttribute('src', live.albumArt);
    expect(within(second).getByText('3↓')).toBeInTheDocument();
});

test('과거 기록에 앨범 정보가 없으면 동명곡의 순위 변동은 추정하지 않는다', () => {
    const live = { ...song, rank: 10, albumName: 'Live' };
    render(<ChartCard {...chart} songs={[song, live]} prevSongs={[{ ...oldSong, rank: 9 }]} />);
    expect(screen.queryByText(/[↑↓]/)).not.toBeInTheDocument();
});

test('앨범이 없는 기존 이력은 기본 아이콘만 표시하고 순위 비교에 사용할 수 있다', () => {
    const { rerender } = render(<ChartCard {...chart} songs={[oldSong]} />);
    expect(screen.getByText('♪')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.queryByText('Break The Silence')).not.toBeInTheDocument();

    rerender(<ChartCard {...chart} songs={[song]} prevSongs={[{ ...oldSong, rank: 12 }]} />);
    expect(screen.getByText('4↑')).toBeInTheDocument();
});

test('표지 로딩에 실패해도 앨범명은 유지하고 URL이 바뀌면 새 표지를 표시한다', () => {
    const { rerender } = render(<ChartCard {...chart} songs={[song]} />);
    fireEvent.error(screen.getByRole('img', { name: '27' }));
    expect(screen.getByText('♪')).toBeInTheDocument();
    expect(screen.getByText('27')).toBeInTheDocument();

    const albumArt = 'https://example.com/new.jpg';
    rerender(<ChartCard {...chart} songs={[{ ...song, albumArt }]} />);
    expect(screen.getByRole('img', { name: '27' })).toHaveAttribute('src', albumArt);
});

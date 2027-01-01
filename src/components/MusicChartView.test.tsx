import { render, screen } from '@testing-library/react';
import axios from 'axios';
import MusicChartView from './MusicChartView';

jest.mock('axios', () => ({ get: jest.fn() }));

test('수집 중단 전에 저장된 스냅샷에서도 바이브 차트와 필터를 표시하지 않는다', async () => {
    (axios.get as jest.Mock)
        .mockResolvedValueOnce({ data: {
            updated_at: '2026-12-31 20:05',
            charts: ['멜론 TOP 100', '바이브 Top 100', '바이브 국내 급상승'].map(chart_name => ({
                chart_name,
                artist_ranks: [],
            })),
        } })
        .mockResolvedValueOnce({ data: { snapshots: [] } });

    render(<MusicChartView />);

    expect(await screen.findByText('멜론 TOP100')).toBeInTheDocument();
    expect(screen.queryByText(/바이브/)).not.toBeInTheDocument();
});

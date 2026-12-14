import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import AdminVotes from './AdminVotes';

const originalFetch = global.fetch;
afterEach(() => { global.fetch = originalFetch; });

test('로그인 후 표에서 증감 표시, 후보 필터, 로그아웃', async () => {
  const hour = Math.floor(Date.now() / 3600000) * 3600;
  global.fetch = jest.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ snapshots: [
    { hour: hour - 7200, updated_at: new Date((hour - 7200) * 1000).toISOString(), totalPollCount: 100,
      candidates: [{ id: 'a', title: '김성규', pollCount: 100, rank: 1 }] },
    { hour, updated_at: new Date(hour * 1000).toISOString(), totalPollCount: 120,
      candidates: [{ id: 'a', title: '김성규', pollCount: 115, rank: 1 }, { id: 'b', title: '후보 B', pollCount: 5, rank: 2 }] },
  ] }) });
  render(<AdminVotes />);
  fireEvent.change(screen.getByLabelText('관리자 비밀번호'), { target: { value: 'secret' } });
  fireEvent.click(screen.getByText('로그인'));
  expect(await screen.findByText('+15표')).toBeInTheDocument();
  expect(screen.getByText('2시간 전 대비')).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith(expect.not.stringContaining('secret'), expect.objectContaining({ headers: { 'x-admin-password': 'secret' } }));
  fireEvent.change(screen.getByLabelText('후보'), { target: { value: 'a' } });
  expect(screen.queryByRole('columnheader', { name: '후보 B' })).not.toBeInTheDocument();
  fireEvent.click(screen.getByText('로그아웃'));
  expect(screen.getByLabelText('관리자 비밀번호')).toHaveValue('');
  expect(screen.queryByRole('table')).not.toBeInTheDocument();
});

test('인증 성공 후 빈 데이터와 재조회 오류를 구분한다', async () => {
  global.fetch = jest.fn().mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({ snapshots: [] }) })
    .mockResolvedValueOnce({ ok: false, status: 500 });
  render(<AdminVotes />);
  fireEvent.change(screen.getByLabelText('관리자 비밀번호'), { target: { value: 'secret' } });
  fireEvent.click(screen.getByText('로그인'));
  expect(await screen.findByText('아직 저장된 집계 데이터가 없습니다.')).toBeInTheDocument();
  fireEvent.click(screen.getByText('새로고침'));
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('불러오지 못했습니다'));
});

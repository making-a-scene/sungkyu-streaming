import React from 'react';
import { render, screen, fireEvent, act, cleanup } from '@testing-library/react';
import SongChantModal from './SongChantModal';
import ChantModal from './ChantModal';
import chantData from '../data/sungkyu-chant';

beforeEach(() => jest.useFakeTimers());
afterEach(() => { cleanup(); jest.useRealTimers(); });

test.each(['60초', 'Shine', 'Small Talk'])('%s uses the existing chant data and closes with Escape', title => {
  const item = chantData.find(song => song.title === title);
  const onClose = jest.fn();
  const { container, unmount } = render(<SongChantModal title={title} onClose={onClose} />);
  expect(screen.getByRole('dialog', { name: `${title} 가사·응원법` })).toBeTruthy();
  expect(document.body.style.overflow).toBe('hidden');
  expect(container.querySelectorAll('.chant-line').length).toBe(item.chant.length);
  if (item.youtube_url) expect(container.querySelector('iframe').title).toBe(title);
  const dialog = screen.getByRole('dialog');
  fireEvent.click(dialog);
  act(() => jest.advanceTimersByTime(300));
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.keyDown(document, { key: 'Escape' });
  act(() => jest.advanceTimersByTime(250));
  expect(onClose).toHaveBeenCalledTimes(1);
  unmount();
  expect(document.body.style.overflow).toBe('');
});

test.each([
  [true, ['응원법']],
  [false, []],
])('only displays the fanchant badge when is_fanchat=%s', (is_fanchat, labels) => {
  const item = { ...chantData[0], is_fanchat, is_chorus: true, tag: '무집5' };
  const { container } = render(<ChantModal item={item} onClose={jest.fn()} />);
  const badges = container.querySelectorAll('.cheering-modal-badge');

  expect(Array.from(badges, badge => badge.textContent)).toEqual(labels);
});

test('the legend and lyric markers use the same three colors', () => {
  const item = { ...chantData[0], chant: [
    '가사 <<따라 부르기>> [[구호]] {{떼창}}',
    '<<노란 줄',
    '[[파란 줄',
    '{{초록 줄',
    '다음 줄',
  ] };
  const { container } = render(<ChantModal item={item} onClose={jest.fn()} />);

  expect(screen.getByText('노래 가사 같이 부르기').className).toBe('chant-yellow');
  expect(screen.getByText('응원법 크게 외치기').className).toBe('chant-blue');
  expect(screen.getByText('성규의 리드에 맞춰 떼창').className).toBe('chant-green');
  expect(container.querySelector('.chant-line .chant-yellow').textContent).toBe('따라 부르기');
  expect(container.querySelector('.chant-line .chant-blue').textContent).toBe('구호');
  expect(container.querySelector('.chant-line .chant-green').textContent).toBe('떼창');
  const lines = container.querySelectorAll('.chant-line');
  expect(lines[1].querySelector('.chant-yellow').textContent).toBe('노란 줄');
  expect(lines[2].querySelector('.chant-blue').textContent).toBe('파란 줄');
  expect(lines[3].querySelector('.chant-green').textContent).toBe('초록 줄');
  expect(lines[4].firstElementChild.className).toBe('');
});

test('each legend button toggles only its own lyrics and shares state across layouts', () => {
  const item = { ...chantData[0], chant: ['<<노란 가사>> [[파란 가사]] {{초록 가사}}'] };
  render(<ChantModal item={item} onClose={jest.fn()} />);

  const categories = [
    ['노래 가사 같이 부르기', '가사 같이 부르기', '노란 가사', 'chant-yellow'],
    ['응원법 크게 외치기', '크게 외치기', '파란 가사', 'chant-blue'],
    ['성규의 리드에 맞춰 떼창', '성규 리드에 맞춰 떼창', '초록 가사', 'chant-green'],
  ].map(([desktopLabel, mobileLabel, text, color]) => ({
    desktop: screen.getByRole('button', { name: desktopLabel }),
    mobile: screen.getByRole('button', { name: mobileLabel }),
    lyric: screen.getByText(text),
    color,
  }));

  categories.forEach((category, index) => {
    fireEvent.click(category.mobile);
    categories.forEach(({ desktop, mobile, lyric, color }, otherIndex) => {
      const enabled = index !== otherIndex;
      expect(desktop.getAttribute('aria-pressed')).toBe(String(enabled));
      expect(mobile.getAttribute('aria-pressed')).toBe(String(enabled));
      expect(lyric.classList.contains(color)).toBe(enabled);
    });

    fireEvent.click(category.desktop);
    expect(category.mobile.getAttribute('aria-pressed')).toBe('true');
    expect(category.lyric.classList.contains(category.color)).toBe(true);
  });
});

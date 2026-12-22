import { render, screen } from '@testing-library/react';
import App from './App';

// CRA의 Jest에서는 react-router-dom 7의 패키지 exports를 해석하지 못한다.
jest.mock('react-router-dom', () => {
  global.TextEncoder = require('util').TextEncoder;
  return jest.requireActual('react-router');
}, { virtual: true });
jest.mock('@vercel/analytics/react', () => ({ Analytics: () => null }), { virtual: true });
jest.mock('@vercel/speed-insights/react', () => ({ SpeedInsights: () => null }), { virtual: true });
jest.mock('./pages/Chart', () => () => null);

afterEach(() => { jest.restoreAllMocks(); });

test('홈에 원클릭 스밍리스트와 다섯 플랫폼 버튼이 표시된다', () => {
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  render(<App />);
  expect(screen.getByRole('heading', { name: '원클릭 스밍리스트' })).toBeInTheDocument();
  for (const name of ['멜론', '지니', '벅스', '플로', '바이브']) {
    expect(screen.getByRole('button', { name })).toBeInTheDocument();
  }
});

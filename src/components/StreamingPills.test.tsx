import { fireEvent, render, screen, within } from '@testing-library/react';
import { toast } from 'react-toastify';
import StreamingPills from './StreamingPills';

// 같은 URL의 두 그룹이 생기는 목록으로 버튼 수와 진행 상태를 확인한다.
jest.mock('../data/playlist', () => ({ playlist: ['shine', 'climax', 'shine', 'climax'] }));
jest.mock('../data/songs', () => {
    const { songs } = jest.requireActual('../data/songs');
    return { songs: { ...songs, shine: { ...songs.shine, genie: '' } } };
});

afterEach(() => { jest.restoreAllMocks(); });

test('같은 그룹이 반복돼도 순서대로 진행하고 다시 열면 초기화한다', () => {
    jest.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Android');
    const errors = jest.spyOn(console, 'error');
    render(<StreamingPills />);
    const dialog = screen.getByRole('dialog', { hidden: true }) as HTMLDialogElement;
    // jsdom에는 네이티브 다이얼로그 메서드가 없다.
    dialog.showModal = () => dialog.setAttribute('open', '');
    dialog.close = () => dialog.removeAttribute('open');
    const button = screen.getByRole('button', { name: '바이브' });
    fireEvent.click(button);

    expect(dialog).toHaveAccessibleName('바이브 원클릭 스밍리스트');
    expect(dialog).toHaveTextContent('1번부터 2번까지 순서대로 모두 눌러 주세요.');
    const links = within(dialog).getAllByRole('link');
    expect(links).toHaveLength(2);
    const [first, second] = links;
    expect(first.getAttribute('href')).toEqual(second.getAttribute('href'));
    expect(errors).not.toHaveBeenCalled();

    dialog.addEventListener('click', event => event.preventDefault());
    fireEvent.click(second);
    expect(first).toHaveAttribute('aria-current', 'step');
    fireEvent.click(first);
    expect(first).toHaveTextContent('✓ 원클릭 1');
    expect(second).toHaveAttribute('aria-current', 'step');
    fireEvent.click(second);
    expect(second).toHaveTextContent('✓ 원클릭 2');

    fireEvent.click(within(dialog).getByRole('button', { name: '닫기' }));
    expect(dialog).not.toHaveAttribute('open');
    fireEvent.click(button);
    expect(first).toHaveAttribute('aria-current', 'step');
    expect(first).not.toHaveTextContent('✓');
});

test.each([
    ['플로', '플로는 현재 기기에서 지원하지 않습니다.'],
    ['지니', '지니 스밍리스트의 음원 정보를 확인해 주세요.'],
])('%s 미지원 또는 ID 누락 시 링크를 열지 않고 원인을 안내한다', (name, message) => {
    jest.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Windows');
    const error = jest.spyOn(toast, 'error').mockReturnValue('toast');
    render(<StreamingPills />);
    fireEvent.click(screen.getByRole('button', { name }));
    expect(error).toHaveBeenCalledWith(message, {
        autoClose: 1500, hideProgressBar: true,
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

import React, { useState } from 'react';
import '../pages/admin.css';

interface Props {
  title: string;
  loading: boolean;
  error: string;
  onLogin: (password: string) => void;
}

export default function AdminLogin({ title, loading, error, onLogin }: Props) {
  const [password, setPassword] = useState('');
  return <div className="admin-login">
    <form className="admin-login-box" onSubmit={event => {
      event.preventDefault();
      if (password && !loading) onLogin(password);
    }}>
      <h1>{title}</h1>
      <p>관리자 비밀번호를 입력하세요.</p>
      <input type="password" aria-label="관리자 비밀번호" value={password}
        onChange={event => setPassword(event.target.value)} placeholder="비밀번호"
        autoComplete="current-password" autoFocus />
      <button type="submit" disabled={loading || !password}>{loading ? '확인 중…' : '로그인'}</button>
      {error && <p className="admin-error" role="alert">{error}</p>}
    </form>
  </div>;
}

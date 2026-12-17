import React from 'react';
import { Link } from 'react-router-dom';
// import { useNavigate } from 'react-router-dom';
import '../App.css';
import '../components/event/event.css';

import Header from '../components/Header';
import Footer from '../components/Footer';
import YoutubeBanner from '../components/YoutubeBanner';
// import ActionButtons from '../components/ActionButtons';
import AnnouncementSection from '../components/AnnouncementSection';
import StreamingPills from '../components/StreamingPills';
import StreamingCounter from '../components/StreamingCounter';
import RadioSchedule from '../components/RadioSchedule';
import GuideGrid from '../components/GuideGrid';
// import LyricsPracticeCard from '../components/LyricsPracticeCard';

const Home: React.FC = () => {
  return (
    <div className="app">
      <Header />

      {/* ===== 기존 홈 콘텐츠 (그대로) ===== */}
      <main className="home-content">
        <div className="home-top-group">
          <Link to="/guide/cheering" className="cheering-guide-banner home-cheering-guide-banner">
            <img src={process.env.PUBLIC_URL + '/song-icon.svg'} alt="" className="cheering-guide-icon" />
            <span className="cheering-guide-text">응원법 · 떼창곡 가이드</span>
            <img src={process.env.PUBLIC_URL + '/arrow-icon.svg'} alt="" className="cheering-guide-icon" />
          </Link>
          {/* <LyricsPracticeCard /> */}
          <YoutubeBanner youtubeSrc="https://www.youtube.com/embed/X5HTcDocEEE?si=E-jiU0tzq1TBXRud" />
          {/* <div className="home-countdown-section">
            <ActionButtons />
          </div> */}
        </div>
        <div className="home-bottom-group">
          <AnnouncementSection />
          <StreamingPills />
          <StreamingCounter releaseKST={new Date('2026-12-17T20:00:00+09:00')} songName="Break The Silence" />
          <RadioSchedule />
          <div className="home-guide-section">
            <h2 className="home-section-title">음원 총공 방법이 궁금하다면!</h2>
            <div className="home-guide-content">
              <GuideGrid />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;

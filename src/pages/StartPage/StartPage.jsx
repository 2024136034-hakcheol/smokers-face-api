import React from 'react';
import { useNavigate } from 'react-router-dom';
import './StartPage.css';

// 시작 페이지 컴포넌트
const StartPage = () => {
  // 페이지 이동을 위한 함수 호출
  const navigate = useNavigate();

  // 시작하기 버튼 클릭 시 동작하는 이벤트 핸들러
  const handleStartClick = () => {
    navigate('/main');
  };

  return (
    <div className="start-container">
      <div className="animation-box">
        <h1 className="main-title">Smokers Face API</h1>
        <p className="sub-title">얼굴 데이터 분석 솔루션</p>
        {/* 클릭 이벤트 연결 */}
        <button className="start-button" onClick={handleStartClick}>
          시작하기
        </button>
      </div>
    </div>
  );
};

export default StartPage;
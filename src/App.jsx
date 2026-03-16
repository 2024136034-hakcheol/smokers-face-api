import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'; 
import StartPage from './pages/StartPage/StartPage';
import MainPage from './pages/MainPage/MainPage';

// 애플리케이션 라우팅 및 최상위 레이아웃 설정
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          {/* 기본 경로 접속 시 StartPage 렌더링 */}
          <Route path="/" element={<StartPage />} />
          {/* /main 경로 접속 시 MainPage 렌더링 */}
          <Route path="/main" element={<MainPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
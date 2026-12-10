import { useEffect,useState } from 'react';

import ProfileSetup from "./pages/ProfileSetup";
import SplashScreen from './pages/SplashScreen';
import MyProfile from './pages/MyProfile';
import Request from './pages/Request';
import Home from './pages/Home';
import MusicLetter from './pages/MusicLetter';

import diaryIcon from './assets/diaryIcon.png';
import diaryIconWhite from './assets/diaryIcon_white.png';
import homeIcon from './assets/homeIcon.png';
import homeIconWhite from './assets/homeIcon_white.png';
import mypageIcon from './assets/mypageIcon.png';
import mypageIconWhite from './assets/mypageIcon_white.png';


import './App.css';

function App(){
  const [currentPage,setCurrentPage] = useState('splash');
  const [isVisible,setIsVisible] = useState(true);

  //最初の画面から1秒後に画面遷移
  useEffect(() => {
    const timer = setTimeout(() =>{
      setIsVisible(false);
      setTimeout(() => {
        setCurrentPage('profileSetup');
      },400);
    },1000);
    return() => clearTimeout(timer);
  },[]);
  useEffect(() => {
    if (currentPage === 'profileSetup') {
        setIsVisible(true);
    }
  }, [currentPage]);

  return(
    <div className="app">
      <div className={`pageTransition ${isVisible ? 'show' : 'hide'}`}>
        {currentPage === 'splash' && <SplashScreen />}
        {currentPage === 'profileSetup' && (
          <ProfileSetup onStart={() => setCurrentPage('request')} />
        )}
        {currentPage === 'myProfile' && <MyProfile />}
        {currentPage === 'request' && (
          <Request
            onRequestSent={() => setCurrentPage("home")}
          />
        )}
        {currentPage === 'home' && <Home />}
        {currentPage === 'musicLetter' && <MusicLetter/>}
      </div>
      {/* ナビゲーション部分 */}
      {['home','musicLetter','myProfile'].includes(currentPage) && (
            <nav className='btnNav'>
                <button type='button'
                        className={currentPage === 'musicLetter' ? 'activeNav' : ''}
                        onClick={() => setCurrentPage('musicLetter')}>
                    <img src={currentPage === 'musicLetter' ? diaryIconWhite : diaryIcon} alt="日記アイコン" />
                </button>
                <button type='button'
                        className={currentPage === 'home' ? 'activeNav' : ''}
                        onClick={() => setCurrentPage('home')}>
                    <img src={currentPage === 'home' ? homeIconWhite : homeIcon} alt="ホームアイコン" />
                </button>
                <button type='button'
                        className={currentPage === 'myProfile' ? 'activeNav' : ''}
                        onClick={() => setCurrentPage('myProfile')}>
                    <img src={currentPage === 'myProfile' ? mypageIconWhite : mypageIcon} alt="マイページアイコン" />
                </button>
            </nav>
      )}
    </div>
  )
}

export default App
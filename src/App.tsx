import { useEffect,useState } from 'react';

import ProfileSetup from "./pages/ProfileSetup";
import SplashScreen from './pages/SplashScreen';
import MyProfile from './pages/MyProfile';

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
        {currentPage === 'profileSetup' && <ProfileSetup />}
        {currentPage === 'myProfile' && <MyProfile />}
      </div>
    </div>
  )
}

export default App
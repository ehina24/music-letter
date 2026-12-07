import { useRef, useState, useEffect, use } from 'react';
import '../css/Home.css';
import { requestUsers, type RequestUser } from '../data/requestUsers';


import earphonesIcon from '../assets/earphones_icon.png';
import mailIcon from '../assets/mail_icon.png';
import playIcon from '../assets/play_icon.png';
import serachIconBlack from '../assets/serach_icon_black.png';
import diaryIcon from '../assets/diaryIcon.png';
import homeIcon from '../assets/homeIcon.png';
import mypageIcon from '../assets/mypageIcon.png';
import sendIconBlue from '../assets/send_icon_blue.png';

import jpopFront from '../assets/genre/jpopFront.png';
import jpopBack from '../assets/genre/jpopBack.png';
import citypopFront from '../assets/genre/citypopFront.png';
import citypopBack from '../assets/genre/citypopBack.png';
import rockFront from '../assets/genre/rockFront.png';
import rockBack from '../assets/genre/rockBack.png';
import edmFront from '../assets/genre/edmFront.png';
import edmBack from '../assets/genre/edmBack.png';
import hiphopFront from '../assets/genre/hiphopFront.png';
import hiphopBack from '../assets/genre/hiphopBack.png';
import classicFront from '../assets/genre/classicFront.png';
import classicBack from '../assets/genre/classicBack.png';
import rbFront from '../assets/genre/rbFront.png';
import rbBack from '../assets/genre/rbBack.png';
import jazzFront from '../assets/genre/jazzFront.png';
import jazzBack from '../assets/genre/jazzBack.png';
import metalFront from '../assets/genre/metalFront.png';
import metalBack from '../assets/genre/metalBack.png';
import popFront from '../assets/genre/popFront.png';
import popBack from '../assets/genre/popBack.png';
import folkFront from '../assets/genre/folkFront.png';
import folkBack from '../assets/genre/folkBack.png';
import indieFront from '../assets/genre/indieFront.png';
import indieBack from '../assets/genre/indieBack.png';

const playlistFolders = [
        {id:'jpop',name:'J-POP',frontImage:jpopFront,backImage:jpopBack},
        {id:'citypop',name:'CITY POP',frontImage:citypopFront,backImage:citypopBack},
        {id:'rock',name:'ROCK',frontImage:rockFront,backImage:rockBack},
        {id:'edm',name:'EDM',frontImage:edmFront,backImage:edmBack},
        {id:'hiphop',name:'HIPHOP',frontImage:hiphopFront,backImage:hiphopBack},
        {id:'classic',name:'CLASSIC',frontImage:classicFront,backImage:classicBack},
        {id:'rb',name:'R&B',frontImage:rbFront,backImage:rbBack},
        {id:'jazz',name:'JAZZ',frontImage:jazzFront,backImage:jazzBack},
        {id:'metal',name:'METAL',frontImage:metalFront,backImage:metalBack},
        {id:'pop',name:'POP',frontImage:popFront,backImage:popBack},
        {id:'fork',name:'FORK',frontImage:folkFront,backImage:folkBack},
        {id:'indie',name:'INDIE',frontImage:indieFront,backImage:indieBack}
    ];


function Home(){
    const playlistRef = useRef<HTMLDivElement>(null);
    const [scrollBar, setScrollBar] = useState({
        width: 0,
        left: 0
    });
    const updateScrollBar = () => {
        const element = playlistRef.current;
        if (!element) return;

        const visibleWidth = element.clientWidth;
        const totalWidth = element.scrollWidth;
        const maxScroll = totalWidth - visibleWidth;
        const thumbWidth = Math.max(
            (visibleWidth / totalWidth) * 100,
            15
        );
        const maxLeft = 100 - thumbWidth;
        const left = maxScroll > 0
            ? (element.scrollLeft / maxScroll) * maxLeft
            : 0;
        setScrollBar({
            width: thumbWidth,
            left: left
        });
    };
    useEffect(() => {
        updateScrollBar();
        window.addEventListener('resize', updateScrollBar);
        return () => {
            window.removeEventListener('resize', updateScrollBar);
        };
    }, []);

return (
        <>
            <div className='home'>
                {/* プレイリスト部分 */}
                <section className='homeSection'>
                    <div className='homeSectionTitle playlistTitle'>
                        <div className='sectionTitleLeft'>
                            <img src={playIcon} alt="再生アイコン" />
                            <h2>PlayList</h2>
                        </div>
                        <button type='button' className='searchBtn'>
                            <img src={serachIconBlack} alt="検索アイコン" />
                        </button>
                    </div>

                    <div className='playlistList'
                        ref={playlistRef} onScroll={updateScrollBar}>
                        {playlistFolders.map((folder) => (
                            <div className='playlistFolder' key={folder.id}>
                                <img src={folder.backImage} alt="" className='folderBack' />
                                <img src={folder.frontImage} alt="" className='folderFront' />
                            </div>
                        ))}
                    </div>
                    <div className='playlistScrollTrack'>
                        <div className='playlistScrollThumb'
                            style={{
                                width: `${scrollBar.width}%`,
                                left: `${scrollBar.left}%`
                            }} />
                    </div>
                </section>

                {/* リクエストレター部分 */}
                <section className='homeSection'>
                    <div className='homeSectionTitle'>
                        <div className='titleIconBadge'>
                            <img src={mailIcon} alt="メールアイコン" />
                            <span className='badgeCount'>{requestUsers.length}</span>
                        </div>
                        <h2>Request Letter</h2>
                    </div>

                    <div className='requestLetterBox'>
                        <div className='requestLetterList'>
                            {requestUsers.map((user) => (
                                <div className='requestLetterCard' key={user.id}>
                                    <div className='requestAvatar' />
                                    <div className='requestCardInfo'>
                                        <p className='requestName'>{user.name}さん</p>
                                        {user.genres.length>0&&(
                                            <div className='requestGenreList'>
                                                {user.genres.map((genre,index) => (
                                                    <span className='requestGenreBadge'
                                                            key={`${user.id}-${index}`}
                                                            style={{backgroundColor:user.colors[index]}}>{genre}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <button type='button' className='requestSendBtn'>
                                        <img src={sendIconBlue} alt="送信ボタン" />
                                    </button>

                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ミュージックレター部分 */}
                <section className='homeSection'>
                    <div className='homeSectionTitle'>
                        <img src={earphonesIcon} alt="イヤホンアイコン" />
                        <h2>Music Letter</h2>
                    </div>
                </section>
            </div>

            <nav className='btnNav'>
                <button type='button'><img src={diaryIcon} alt="日記アイコン" /></button>
                <button type='button'><img src={homeIcon} alt="ホームアイコン" /></button>
                <button type='button'><img src={mypageIcon} alt="マイページアイコン" /></button>
            </nav>
        </>
    );}

export default Home;
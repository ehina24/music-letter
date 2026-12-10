import { useRef, useState, useEffect, useCallback } from 'react';
import '../css/Home.css';
import { requestUsers } from '../data/requestUsers';


import earphonesIcon from '../assets/earphones_icon.png';
import mailIcon from '../assets/mail_icon.png';
import playIcon from '../assets/play_icon.png';
// import serachIconBlack from '../assets/serach_icon_black.png';
// import diaryIcon from '../assets/diaryIcon.png';
// import diaryIconWhite from '../assets/diaryIcon_white.png';
// import homeIcon from '../assets/homeIcon.png';
// import homeIconWhite from '../assets/homeIcon_white.png';
// import mypageIcon from '../assets/mypageIcon.png';
// import mypageIconWhite from '../assets/mypageIcon_white.png';
import sendIconBlue from '../assets/send_icon_blue.png';
import cdImage from '../assets/cd.png';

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
    
    //MusicLetterの仮データ
    const musicLetters = [
        {
            id:1,
            name:'うさぎもち',
            message:'サビがエモくて好きなやつ！是非聴いて！'
        },
        {
            id:2,
            name:'haruto',
            message:'最近ハマった曲'
        },
        {
            id:3,
            name:'さくら',
            message:'お気に入りの曲を紹介します'
        }
    ];
    
    
    function Home(){
    const [activeTab, setActiveTab] = useState('home');

    //プレイリスト用
    const playlistRef = useRef<HTMLDivElement>(null);
    const [scrollBar, setScrollBar] = useState({
        width: 0,
        left: 0
    });
    //リクエスト用
    const requestRef = useRef<HTMLDivElement>(null);
    const [requestScrollBar,setRequestScrollBar] = useState({
        height: 0,
        top: 0
    })
    //音楽交換用
    const musicRef = useRef<HTMLDivElement>(null);
    const [musicScrollBar, setMusicScrollBar] = useState({
        height: 0,
        top: 0
    });

    const updateScrollBar = useCallback(() => {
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
    },[]);

    // Request Letter用の縦スクロールバー
    const updateRequestScrollBar = useCallback(() => {
        const element = requestRef.current;
        if (!element) return;

        const visibleHeight = element.clientHeight;
        const totalHeight = element.scrollHeight;
        const maxScroll = totalHeight - visibleHeight;

        if (totalHeight <= 0) return;

        const thumbHeight = Math.max(
            (visibleHeight / totalHeight) * 100,
            15
        );

        const maxTop = 100 - thumbHeight;

        const top = maxScroll > 0
            ? (element.scrollTop / maxScroll) * maxTop
            : 0;

        setRequestScrollBar({
            height: thumbHeight,
            top: top
        });
    },[]);

    // Music Letter用の縦スクロールバー
    const updateMusicScrollBar = useCallback(() => {
        const element = musicRef.current;
        if (!element) return;

        const visibleHeight = element.clientHeight;
        const totalHeight = element.scrollHeight;
        const maxScroll = totalHeight - visibleHeight;

        if (totalHeight <= 0) return;

        const thumbHeight = Math.max(
            (visibleHeight / totalHeight) * 100,
            15
        );

        const maxTop = 100 - thumbHeight;

        const top = maxScroll > 0
            ? (element.scrollTop / maxScroll) * maxTop
            : 0;

        setMusicScrollBar({
            height: thumbHeight,
            top
        });
    }, []);

useEffect(() => {
    // 3か所のスクロールバーを初期更新
    updateScrollBar();
    updateRequestScrollBar();
    updateMusicScrollBar();

    // Playlistの画像読み込み後に再計算
    const element = playlistRef.current;
    const images = element?.querySelectorAll('img');

    images?.forEach((img) => {
        img.addEventListener('load', updateScrollBar);
    });

    // 画面サイズが変わったときに3か所を再計算
    window.addEventListener('resize', updateScrollBar);
    window.addEventListener('resize', updateRequestScrollBar);
    window.addEventListener('resize', updateMusicScrollBar);

    return () => {
        // 画像読み込みイベントを解除
        images?.forEach((img) => {
            img.removeEventListener('load', updateScrollBar);
        });

        // resizeイベントを解除
        window.removeEventListener('resize', updateScrollBar);
        window.removeEventListener('resize', updateRequestScrollBar);
        window.removeEventListener('resize', updateMusicScrollBar);
    };
}, [
    updateScrollBar,
    updateRequestScrollBar,
    updateMusicScrollBar
]);
return (
        <>
            <div className='home'>
                {/* プレイリスト部分 */}
                <section className='homeSection playlistSection'>
                    <div className='homeSectionTitle playlistTitle'>
                        <div className='sectionTitleLeft'>
                            <img src={playIcon} alt="再生アイコン" />
                            <div className='sectionTitleText'>
                                <h2>PlayList</h2>
                                <p>みんなのプレイリスト</p>
                            </div>
                        </div>
                        {/* <button type='button' className='searchBtn'>
                            <img src={serachIconBlack} alt="検索アイコン" />
                        </button> */}
                    </div>
                    {/* プレイリストフォルダ */}
                    <div className='playlistList'
                        ref={playlistRef} onScroll={updateScrollBar}>
                        {playlistFolders.map((folder) => (
                            <div className='playlistFolder' key={folder.id}>
                                <img src={folder.backImage} alt="" className='folderBack' />
                                <img src={folder.frontImage} alt="" className='folderFront' />
                            </div>
                        ))}
                    </div>
                    {/* スクロールバー */}
                    <div className='playlistScrollTrack'>
                        <div className='playlistScrollThumb'
                            style={{
                                width: `${scrollBar.width}%`,
                                left: `${scrollBar.left}%`
                            }} />
                    </div>
                </section>

                {/* リクエストレター部分 */}
                <section className='homeSection requestSection'>
                    <div className='homeSectionTitle'>
                        <div className='titleIconBadge'>
                            <img src={mailIcon} alt="メールアイコン" />
                            <span className='badgeCount'>{requestUsers.length}</span>
                        </div>
                        <div className='sectionTitleText'>
                            <h2>Request Letter</h2>
                            <p>リクエスト</p>
                        </div>
                    </div>

                    <div className='requestLetterBox'>
                        <div className='requestLetterList'
                            ref={requestRef} onScroll={updateRequestScrollBar}>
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
                        <div className='requestScrollTrack'>
                            <div className='requestScrollThumb'
                                style={{height:`${requestScrollBar.height}%`,
                                        top:`${requestScrollBar.top}%`}}/>
                        </div>
                    </div>
                </section>

                {/* ミュージックレター部分 */}
                <section className='homeSection musicSection'>
                    <div className='homeSectionTitle'>
                        <img src={earphonesIcon} alt="イヤホンアイコン" />
                        <div className='sectionTitleText'>
                            <h2>Music Letter</h2>
                            <p>音楽交換</p>
                        </div>
                    </div>

                    <div className='musicLetterBox'>
                        <div className='musicLetterList'
                            ref={musicRef} onScroll={updateMusicScrollBar}>
                            {musicLetters.map((letter) => (
                                <div className='musicLetterCard' key={letter.id}>
                                    <img src={cdImage} alt="CD画像" className='musicLetterCd'/>
                                    <div className='musicLetterInfo'>
                                        <p className='musicLetterName'>{letter.name}</p>
                                        <p className='musicLetterMessage'>{letter.message}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className='musicScrollTrack'>
                            <div className='musicScrollThumb'
                                style={{height:`${musicScrollBar.height}%`,
                                        top:`${musicScrollBar.top}%`}}/>
                        </div>

                    </div>
                </section>
            </div>

            {/* <nav className='btnNav'>
                <button type='button'
                        className={activeTab === 'diary' ? 'activeNav' : ''}
                        onClick={() => setActiveTab('diary')}>
                    <img src={activeTab === 'diary' ? diaryIconWhite : diaryIcon} alt="日記アイコン" />
                </button>
                <button type='button'
                        className={activeTab === 'home' ? 'activeNav' : ''}
                        onClick={() => setActiveTab('home')}>
                    <img src={activeTab === 'home' ? homeIconWhite : homeIcon} alt="ホームアイコン" />
                </button>
                <button type='button'
                        className={activeTab === 'mypage' ? 'activeNav' : ''}
                        onClick={() => setActiveTab('mypage')}>
                    <img src={activeTab === 'mypage' ? mypageIconWhite : mypageIcon} alt="マイページアイコン" />
                </button>
            </nav> */}
        </>
    );}

export default Home;
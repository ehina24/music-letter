import '../css/MusicLetter.css';

import exchangeIcon from '../assets/exchange_icon.png';
import myAvatar from '../assets/avatar/avatar_one.png';
import partnerAvatar from '../assets/avatar/avatar_two.png';

// 仮データ
const exchangeRecords = [
    {
        id:1,
        name:'さくら',
        day:1,
        songCount:1,
        myIcon:myAvatar,
        partnerIcon:partnerAvatar,
    },
];

import requestIcon from '../assets/request_icon.png';

function MusicLetter(){
    return(
        <div className='musicLetter'>
            <div className='musicLetterHeader'>
                <div className='musicLetterTitle'>
                    <h1>Music Letter</h1>
                    <p>音楽交換</p>
                </div>
                <img src={requestIcon} alt="リクエスト状況確認アイコン" />
            </div>

            <div className='musicLetterContent'>
                {exchangeRecords.map((record) => (
                    <div className='exchangeCard' key={record.id}>
                        <div className='exchangeCardMain'>
                            <div className='exchangeAvatar'>
                                <img src={record.myIcon} alt="自分のアイコン" />
                            </div>
                            <span><img src={exchangeIcon} alt="交換アイコン" /></span>
                            <div className='exchangeAvatar'>
                                <img src={record.partnerIcon} alt="交換相手のアイコン" />
                            </div>
                            <div className='exchangeInfo'>
                                <p className='exchangeName'>{record.name}</p>
                                <p className='exchangeCount'>{record.day}日目/{record.songCount}曲</p>
                                <div className='exchangeProgress'>
                                    <div className='exchangeProgressBar'/>
                                </div>
                            </div>
                        </div>
                        <button type='button' className='exchangeDiaryBtn'>
                            交換日記を開く</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MusicLetter
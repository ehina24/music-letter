import { useState } from "react";
import '../css/Request.css';

import searchIcon from '../assets/search_icon.png';
import sendIcon from '../assets/send_icon.png';

type RequestUser = {
    id:number;
    name:string;
    age:number;
    gender:string;
    genres:string[];
    colors:string[];
    introduction:string;
};
type RequestProps = {
    onRequestSent:() => void;
};
const requestUsers:RequestUser[] = [
    {
        id:1,
        name:'うさぎもち',
        age:20,
        gender:'女',
        genres:['j-pop','edm'],
        colors:['#FF2F5F','#00D5A0'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
    {
        id:2,
        name:'こだま',
        age:20,
        gender:'女',
        genres:['citypop','indie'],
        colors:['#FF9E2F','#FF4BCC'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
    {
        id:3,
        name:'えんどう',
        age:20,
        gender:'女',
        genres:['classic','hiphop'],
        colors:['#E02FFF','#FF712F'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
    {
        id:4,
        name:'kotona',
        age:20,
        gender:'女',
        genres:['r&b','jazz'],
        colors:['#4FBCFF','#FFD752'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
    {
        id:5,
        name:'hina',
        age:20,
        gender:'女',
        genres:['metal','folk'],
        colors:['#613EE0','#043286'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
    {
        id:6,
        name:'りな',
        age:20,
        gender:'女',
        genres:['pop','rock'],
        colors:['#3E3E3E','#2FC4FF'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
    {
        id:7,
        name:'りゅうと',
        age:20,
        gender:'女',
        genres:['classic','jazz'],
        colors:['#E02FFF','#FFD752'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
    {
        id:8,
        name:'まりな',
        age:20,
        gender:'女',
        genres:['citypop','pop'],
        colors:['#FF9E2F','#3E3E3E'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
    {
        id:9,
        name:'玲奈',
        age:20,
        gender:'女',
        genres:['metal','j-pop'],
        colors:['#613EE0','#FF2F5F'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
    {
        id:10,
        name:'さな',
        age:20,
        gender:'女',
        genres:['indie','folk'],
        colors:['#FF4BCC','#043286'],
        introduction:'最近マルシィの「光」にハマってます！'
    },
];

function Request({onRequestSent}:RequestProps){
    const [searchOpen,setSearchOpen] = useState(false);
    const [searchText,setSearchText] = useState('');
    const [selectedUser,setSelectedUser] = useState<RequestUser | null>(null);
    const filteredUsers = requestUsers.filter((user) =>
        user.name.toLowerCase().includes(searchText.toLowerCase())
    );
    return(
        <div className="request">
            <header className="requestHeader">
                <h1>Request</h1>
                <button type="button" className="requestSearchBtn"
                        onClick={() => {setSearchOpen(!searchOpen);setSearchText('');}}>
                    <img src={searchIcon} alt="検索アイコン" />
                </button>
            </header>

            {/* {searchOpen && (
                <input type="text" className="requestSearchInput"
                        placeholder="ニックネームで検索" value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}/>
            )} */}
            <div className="requestList">
                {filteredUsers.map((user) => (
                    <div className="requestItem" key={user.id}>
                        <span className="requestNumber">{String(user.id).padStart(2,'0')}</span>
                        <div className="requestAvatar"></div>
                        <div className="requestUserInfo">
                            <p className="requestUserName">{user.name}</p>
                            <div className="requestGenreList">
                                {user.genres.map((genre,index) => (
                                    <span className="requestGenre" key={`${user.id}-${index}`}
                                            style={{backgroundColor:user.colors[index]}}>{genre}</span>
                                ))}
                            </div>
                        </div>
                        <button type="button" className="requestSendBtn"
                                onClick={() => setSelectedUser(user)}>
                            <img src={sendIcon} alt="送信アイコン" />
                        </button>
                    </div>
                ))}
                {filteredUsers.length === 0 &&(
                    <p className="requestNoResult">該当するユーザーがいません</p>
                )}
            </div>

            {/* プロフィール詳細モーダル */}
            {selectedUser && (
                <div className="requestModalOverlay"
                    onClick={() => setSelectedUser(null)}>
                    <div className="requestModal"
                        onClick={(e) => e.stopPropagation()}>
                        <button type="button" className="requestModalClose"
                                onClick={() => setSelectedUser(null)}>
                            ×
                        </button>
                        <div className="requestModalContent">
                            <div className="requestModalProfile">
                                <div className="requestModalAvatar"></div>

                                <div className="requestModalUserInfoWrap">
                                    <div className="requestModalUserInfo">
                                        <p className="requestModalUser">{selectedUser.name}</p>
                                        <p className="requestModalDetails">{selectedUser.age}/{selectedUser.gender}</p>
                                    </div>
                                    <div className="requestGenreList">
                                        {selectedUser.genres.map((genre,index) => (
                                            <span className="requestGenre" key={`${selectedUser.id}-${index}`}
                                                    style={{backgroundColor:selectedUser.colors[index]}}>
                                                {genre}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <p className="requestModalIntroduction">{selectedUser.introduction}</p>
                        </div>
                        <div className="requestModalFooter">
                            <button type="button"
                                    className="requestModalSend"
                                    onClick={() => {
                                        alert(`${selectedUser.name}さんにリクエストを送信します`);
                                        setSelectedUser(null);
                                        onRequestSent();
                                    }}>リクエストを送信する</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Request
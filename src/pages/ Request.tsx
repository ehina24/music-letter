import { useState } from "react";
import '../css/Request.css';

import searchIcon from '../assets/search_icon.png';
import sendIcon from '../assets/send_icon.png';

type RequestUser = {
    id:number;
    name:string;
    genres:string[];
    colors:string[];
};
const requestUsers:RequestUser[] = [
    {id:1,name:'うさぎもち',genres:['j-pop','edm'],colors:['#FF2F5F','#00D5A0']},
    {id:2,name:'こだま',genres:['citypop','indie'],colors:['#FF9E2F','#FF4BCC']},
    {id:3,name:'えんどう',genres:['classic','hiphop'],colors:['#E02FFF','#FF712F']},
    {id:4,name:'kotona',genres:['r&b','jazz'],colors:['#4FBCFF','#FFD752']},
    {id:5,name:'hina',genres:['metal','folk'],colors:['#613EE0','#043286']},
    {id:6,name:'りな',genres:['pop','rock'],colors:['#3E3E3E','#2FC4FF']},
    {id:7,name:'りゅうと',genres:['classic','jazz'],colors:['#E02FFF','#FFD752']},
    {id:8,name:'まりな',genres:['citypop','pop'],colors:['#FF9E2F','#3E3E3E']},
    {id:9,name:'玲奈',genres:['metal','j-pop'],colors:['#613EE0','#FF2F5F']},
    {id:10,name:'さな',genres:['indie','folk'],colors:['#FF4BCC','#043286']},
];

function Request(){
    const [searchOpen,setSearchOpen] = useState(false);
    const [searchText,setSearchText] = useState('');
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
                        <button type="button" className="requestSendBtn">
                            <img src={sendIcon} alt="送信アイコン" />
                        </button>
                    </div>
                ))}
                {filteredUsers.length === 0 &&(
                    <p className="requestNoResult">該当するユーザーがいません</p>
                )}
            </div>
        </div>
    );
}

export default Request
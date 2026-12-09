import { useState } from "react";
import '../css/Request.css';
import { requestUsers, type RequestUser } from '../data/requestUsers';

import searchIcon from '../assets/search_icon.png';
import sendIcon from '../assets/send_icon.png';

type RequestProps = {
    onRequestSent:() => void;
};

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
                <div className="requestHeaderTitle">
                    <h1>Request</h1>
                    <p>リクエスト</p>
                </div>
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
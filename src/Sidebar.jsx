import React from 'react'
import { useNavigate } from 'react-router-dom'

function SideBar() {
  const navigata=useNavigate();
  return (
    <div className=' m-3 position-fixed'>
        <div className="d-flex flex-column gap-3">
            <img className="log-text" src="src\assets\Instagram_logo.svg.png"></img>
            <div className=''><i className=" bi bi-house-door-fill"></i>Home</div>
            <div><i className="bi bi-search"></i>Search</div>
            <div><i className="bi bi-compass"></i>Explore</div>
            <div><i className="bi bi-play-btn"></i>Reels</div>
            <div><i className="bi bi-chat-dots-fill"></i>Messages</div>
            <div><i className="bi bi-heart"></i>Notification</div>
            <div><i className="bi bi-plus-square"></i>Create</div>
            <div onClick={()=>{navigata('/profile')}}><i className="bi bi-people-fill"></i>Profile</div>
        </div>

        <div className="position-fixed bottom-0  d-flex flex-column gap-3 mb-2">
            <div><i className="bi bi-threads"></i>Threads</div>
            <div><i className="bi bi-list"></i>More</div>
        </div>
    </div>
  )
}

export default SideBar
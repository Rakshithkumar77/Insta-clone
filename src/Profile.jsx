import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Profile() {
    const [Profile,setProfile]=useState(null);

    const[followers,setFollowets]=useState([])

    const [unfollowed,setUnfollowed]=useState(0)

    useEffect(()=>{
        axios.get('http://localhost:3000/profile')
        .then(data=>{setProfile(data.data);console.log(data)})
            .catch(err=>console.log(err));

            axios.get('http://localhost:3000/followers')
            .then(data=>{setFollowets(data.data);console.log(data)})
            .catch(err=>console.log(err))
    },[unfollowed]);


    function HandleOnChange(e) {
        setProfile(prev => ({
        ...prev,
        [e.target.name]: e.target.value
  }));
}
const handleUpdate=async()=>{
    axios.put('http://localhost:3000/profile',Profile)
    .then(console.log("Updated"))
    .then(err=>console.log(err))

}
const handleUnfollow = async(id)=>{
    axios.delete(`http://localhost:3000/followers /${id}`)
    .then(alert("Unfollowed"))
    .then(setUnfollowed( !unfollowed) )
     .then(err=>console.log(err))
}
    
  return (
    <div className='m-5'>
        {Profile ? (
            
            <div className='' >
                <img src={Profile.profile_pic} alt="" className='profile rounded-circle' />
                <h5>{Profile.username}</h5>

            <input
                type="text"
                value={Profile.username}
                name="username"
                className="form-control my-4"
                onChange={HandleOnChange}
            />

            <input
                type="text"
                value={Profile.profile_pic}
                name="profile_pic"
                className="form-control my-4"
                onChange={HandleOnChange}
            />
                <button className='btn btn-primary my-4'
                onClick={handleUpdate}>Update</button>
            </div>
        ):     (
            <div>Loading</div>
        )}

        <div>
            <h2>Followers:</h2>
        </div>
        {followers.length>0?(
            followers.map(follower=>(
                
                <div key={follower.id} className='d-flex my-2'>
                    
                    {follower.username}
                    <button  className='btn btn-primary ms-auto ' onClick={()=>{handleUnfollow(follower.id)}}>UnFollow</button>
                
                </div>
            ))
            
        ):(
            <div>Loading</div>
        )}
    </div>

   
  )
}

export default Profile
import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Suggestion() {

  const [profile,setProfile]=useState(null);
  const [suggestion,setSuggest]=useState([]);
  useEffect(()=>{
    fetch('http://localhost:3000/profile')
    .then(res=>res.json()).
    then((data)=>setProfile(data)).
    catch(err=>console.log(err))


    fetch('http://localhost:3000/suggestion')
    .then(res=>res.json()).
    then((data)=>setSuggest(data)).
    catch(err=>console.log(err))

  },[]);

  const handleFollower=async(id,username)=>{
    axios.post('http://localhost:3000/followers',{"id":id,"username":username})
    .then(alert('followed'))
    .catch(err=>console.log(err))
  }
  

  return (
    <div>
      <div className='suggest w-100 m-4'>
          {profile ?
        <div className='d-flex '>
            <img className=" dp rounded-circle" src={profile.profile_pic}></img>
            <h5 >{profile.username}</h5>
            <small className="ms-auto text-primary">Switch</small>
        </div>
        : <p>Loading</p>}

        <div className='d-flex ' >
          <p>Suggested for you</p>
          <b className='ms-auto d-flex'>See all</b>
        </div>

        {suggestion.length > 0 ? (
            <div>
                {suggestion.map((suggestion)=>(
                    <div className="my-2"key={suggestion.id}>
                        <div className='d-flex '>
                            <img className="dp rounded-circle" src={suggestion.profile_pic}></img>
                            <h5 className='un'>{suggestion.username}</h5>
                            <a className='text-primary ms-auto' onClick={()=>{handleFollower(suggestion.id,suggestion.username)}}>Follow</a>
                        </div>

                    </div>
                ))}
            </div>
        ):(
            <div>
                Loading Post....
            </div>
        )}
        
        
        
      </div>
      
      
                                                                                                                                                                  
    </div>
  )
}

export default Suggestion
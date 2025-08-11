import React from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'

const Player = () => {

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZmMxYWI5NTg0OGU5OWVlYzkxNGFiNDg5YmE1NTZhZiIsIm5iZiI6MTc1MDIzMjg4NC4yMjEsInN1YiI6IjY4NTI2ZjM0ZmRiOGY1OWRhMzMxMjZkYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.NrtXD6fJdpO1r2oyJw2_drD0atXL1GyADbXjXRcwt7Q'
    }
  };
  
  fetch('https://api.themoviedb.org/3/movie/693134/videos?language=en-US', options)
    .then(res => res.json())
    .then(res => console.log(res))
    .catch(err => console.error(err));  


  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" />
      <iframe width='90%' height='90%' src='https://www.youtube.com/embed/hkHHwA-vEyQ' frameborder="0" title='trailer' allowFullScreen></iframe>
      <div className="player-info">
        <p>Published Date</p>
        <p>Name</p>
        <p>Type</p>
      </div>
    </div>
  )
}

export default Player

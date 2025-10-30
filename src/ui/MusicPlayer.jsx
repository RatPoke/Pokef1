import React, {useState, useRef, useEffect} from 'react'

export default function MusicPlayer(){
  const [on, setOn] = useState(false)
  const audioRef = useRef(null)
  useEffect(()=>{
    if(on){ audioRef.current && audioRef.current.play().catch(()=>{}) } else { audioRef.current && audioRef.current.pause() }
  },[on])
  return (
    <div style={{display:'flex',gap:8,alignItems:'center'}}>
      <button onClick={()=>setOn(s=>!s)}>{on ? '🔊' : '🔈'}</button>
      <audio ref={audioRef} loop src="/music.mp3" />
    </div>
  )
}
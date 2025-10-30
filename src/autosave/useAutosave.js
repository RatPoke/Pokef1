import { useEffect, useRef } from 'react'
export default function useAutosave(state){
  const timer = useRef(null)
  useEffect(()=>{
    if(timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(()=>{
      try{
        const save = JSON.stringify(state)
        localStorage.setItem('mp_offline_state_v1', save)
      }catch(e){}
    }, 700)
    return ()=>{ if(timer.current) clearTimeout(timer.current) }
  },[state])
}
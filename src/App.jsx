import { useState } from "react";

import NavBar from './components/navbar.jsx'
import BackGround from './components/background.jsx'
import Changer from './components/changer.jsx'
export default function App(){
  const evData=[
    {task1:"the phenomenoal car",task2:"mileage star"},
    {task1:"middle class star",task2:"quick start"},
    {task1:"the premium one",task2:"very less charging time"}
  ]
  const [playStatus,setplayStatus]=useState(false)
  const [evimage,setevimage]=useState(0);
  return(
    <>
    <BackGround evimage={evimage} playStatus={playStatus}/>
    <NavBar/>
    <Changer evData={evData[evimage]} playStatus={playStatus} evimage={evimage} setplayStatus={setplayStatus} setevimage={setevimage} /> 
    </>
  )
}
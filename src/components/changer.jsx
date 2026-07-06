import './changer.css'
import play from '../assets/playbutton.jpg'
import pause from '../assets/pause.jpg'
export default function Changer({setevimage,setplayStatus,evData,evimage,playStatus}){
    return(
        <>
        <div className="changer">
            <div className="text">
                <p>{evData.task1}</p>
                <p>{evData.task2}</p>
            </div>
            <div className="changing-comp">
            <div className="list">
            <ul>
                    <li onClick={()=>{setevimage(0);setplayStatus(false)}} className={evimage===0? ("dot orange"):("dot")}></li>
                <li onClick={()=>{setevimage(1);setplayStatus(false);}} className={evimage===1? ("dot orange"):("dot")}></li>
                <li onClick={()=>{setevimage(2);setplayStatus(false);}} className={evimage===2? ("dot orange"):("dot")}></li>
            </ul>
            </div>
            <div className="video-changer">
                {playStatus==true? 
           <img src={pause} onClick={()=>setplayStatus(!playStatus)} /> :<img src={play} onClick={()=>setplayStatus(!playStatus)}/>
            }
            </div>
            </div>
        </div>
        </>
    )
}
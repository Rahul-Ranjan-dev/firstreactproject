
import evcarb from '../assets/evcarb.webp';
import evcarg from '../assets/evcarg.jpg';
import evcarw from '../assets/evcarw.avif';
import video from '../assets/videocar.mp4';
import './background.css';

const BackGround = ({ playStatus, evimage }) => {
  if (playStatus) {
    return (
      <video className="background" autoPlay loop muted>
        <source src={video} type="video/mp4" />
      </video>
    );
  } else if (evimage === 0) {
    return <img src={evcarb} className="background" alt="EV Car B" />;
  } else if (evimage === 1) {
    return <img src={evcarg} className="background" alt="EV Car G" />;
  } else if (evimage === 2) {
    return <img src={evcarw} className="background" alt="EV Car W" />;
  } else {
    return null; // fallback if no condition matches
  }
};

export default BackGround;

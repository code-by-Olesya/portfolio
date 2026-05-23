import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.svg';
import gitHub from '../assets/Github.svg';
import dribble from '../assets/Dribble.svg';
import Telegram from '../assets/Telegram.svg';  
import insta from '../assets/instagram.png'
import './Footer.css'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="allInfo">
                <div className="aboutMe">
                    <div className="contacts">
                        <span><img src={logoImg} alt='logo' className='logo'/></span>
                        <span style={{marginRight: 1 + 'rem', fontWeight: 'bold'}}>Olesya</span>
                        
                    </div>
                    <div className="speciality">
                        <span>Front-end developer</span>
                    </div>
                </div>
                <div className="media">
                    <span>Media</span>
                    <div className="assets">
                        <Link to='https://github.com/code-by-Oesya'><span><img src={gitHub} alt='gitHub' className='assetsImg' /></span></Link>
                        <Link to='https://www.instagram.com/ollessyaa_aaa/'><span><img src={insta} alt='insta' className='social-media-accets' /></span></Link>
                        <Link to='https://web.telegram.org/k/?account=2'><span><img src={Telegram} alt='Telegram' className='assetsImg' /></span></Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
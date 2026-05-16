import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer'
import Line from '../../assets/Line(Stroke).svg'
import Telegram from '../../assets/Telegram.svg'
import Rectangle from '../../assets/Rectangle_25.svg'
import email from '../../assets/Email.svg'
import gitHub from '../../assets/Github.svg'
import card from '../../assets/Card.svg'
import insta from '../../assets/instagram.png'
import './Contact.css'

const Contact = () => {
    return (
        <main>
            <Navbar />
            <div className='Page_contacts_main'>
                <div className="about-me_title">
                    <h2 className="header-title"><span className="accent">/</span>contacts</h2>
                </div>
                <img src={Rectangle} alt='Rectangle' className='Rectangle_contacts' />
                <div className='Page_contacts_container'>
                    <h3>I’m interested in freelance opportunities. However, if you have other request or question, don’t hesitate to contact me</h3>
                    <div className='Page_contacts_data'>
                        <ul className='contacts_list'>
                            <li>Support me here</li>
                            <li>4149500120690030</li>
                        </ul>
                        <ul className='contacts_list'>
                            <li>Message me here</li>
                            <li className='list_container'>
                                <img src={email} alt='' />
                                <h3>olesya_20_07@mail.ru</h3>
                            </li>
                            <li className='list_container'>
                                <img src={Telegram} alt='' />
                                    <h3>ollessyaa_aaa</h3>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className='all-media'>
                <div className='about-me_title'>
                    <h2 className="section-title"><span className="accent">#</span>all-media</h2>
                    <img src={Line} alt='line' className='header-line' />
                </div>
                <div className='social-media'>
                    <div className='all-media_container'>
                        <img src={Telegram} alt='Telegram' className='social-media-accets' />
                        <h3>ollessyaa_aaa</h3>
                    </div>
                    <div className='all-media_container'>
                        <img src={email} alt='email' className='social-media-accets' />
                        <h3>olesya_20_07@mail.ru</h3>
                    </div>
                    <div className='all-media_container'>
                        <img src={gitHub} alt='gitHub' className='social-media-accets' />
                        <h3>olesya2007-sudo</h3>
                    </div>
                    <div className='all-media_container'>
                        <img src={insta} alt='insta' className='social-media-accets' />
                        <h3>ollessyaa_aaa</h3>
                    </div>
                    <div className='all-media_container'>
                        <img src={card} alt='card' className='social-media-accets' />
                        <h3>olesya2007-sudo</h3>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    )
}

export default Contact
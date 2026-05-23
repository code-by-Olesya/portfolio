import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer'
import translations from '../../translations';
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
                    <h3>I'm interested in job offers. However, if you have any other requests or questions, please don't hesitate to contact me.</h3>
                    <div className='Page_contacts_data'>
                        <ul className='contacts_list'>
                            <li>Message me here</li>
                            <li className='list_container'>
                                <img src={email} alt='' />
                                <a href='https://e.mail.ru/inbox/?authid=mpic3tov.nv&back=1&dwhsplit=s10273.b1s&from=login&x-login-auth=1&reset_soft_vkid_bind=1'><h3>olesya_20_07@mail.ru</h3></a>
                            </li>
                            <li className='list_container'>
                                <img src={Telegram} alt='' />
                                <a href='https://web.telegram.org/k/?account=2'><h3>@AccounttDeletedd</h3></a>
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
                        <a href='https://web.telegram.org/k/?account=2'><h3>@AccounttDeletedd</h3></a>
                    </div>
                    <div className='all-media_container'>
                        <img src={email} alt='email' className='social-media-accets' />
                        <a href='https://e.mail.ru/inbox/?authid=mpic3tov.nv&back=1&dwhsplit=s10273.b1s&from=login&x-login-auth=1&reset_soft_vkid_bind=1'><h3>olesya_20_07@mail.ru</h3></a>
                    </div>
                    <div className='all-media_container'>
                        <img src={gitHub} alt='gitHub' className='social-media-accets' />
                        <a href='https://github.com/code-by-Oesya'><h3>code-by-Olesya</h3></a>
                    </div>
                    <div className='all-media_container'>
                        <img src={insta} alt='insta' className='social-media-accets' />
                        <a href='https://www.instagram.com/ollessyaa_aaa/'><h3>ollessyaa_aaa</h3></a>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    )
}

export default Contact
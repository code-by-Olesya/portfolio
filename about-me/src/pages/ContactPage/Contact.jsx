import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer'
import Line from '../../assets/Line(Stroke).svg'
import Telegram from '../../assets/Telegram.svg'
import Rectangle from '../../assets/Rectangle_25.svg'
import './Contact.css'

const Contact = () => {
    return (
        <main>
            <Navbar />
            <div className='Page_contacts_main'>
                <div className="header">
                    <h2 className="header-title"><span className="accent">/</span>about-me</h2>
                    <h4>Who am i?</h4>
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
                                <img src={Telegram} alt='' />
                                <h3>!Elias#3519</h3>
                            </li>
                            <li className='list_container'>
                                <img src={Telegram} alt='' />
                                    <h3>elias@elias.me</h3>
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
            </div>
            <Footer />
        </main>
    )
}

export default Contact
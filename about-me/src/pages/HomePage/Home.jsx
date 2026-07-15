import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer'
import Dots from '../../assets/Dots.svg'
import Frame from '../../assets/Frame.svg'
import Reactangle from '../../assets/Rectangle_26.svg'
import Reactangle25 from '../../assets/Rectangle_25.svg'
import Frame28 from '../../assets/Frame_28.svg'
import logoPurpole from '../../assets/LogoPurpule.svg'
import Rectangle24 from '../../assets/Rectangle_24.svg'
import me1 from '../../assets/me.JPG'
import Frame_28_2 from '../../assets/Frame_28-2.svg'
import Line from '../../assets/Line(Stroke).svg'
import Telegram from '../../assets/Telegram.svg'
import email from '../../assets/Email.svg'
import code4u from '../../assets/code4u.png'
import medsina from '../../assets/medsina.png'
import boostrify from '../../assets/boostrify.png'
import './Home.css'
import { Link } from 'react-router-dom';


const Home = () => {
    const projectList = [
        {
            title: "Code4u",
            tech: ["Vue JS", "CSS", "HTML"],
            description: "Online learning platfotm",
            image: code4u,
        },
        {
            title: "Boostrify",
            tech: ["React JS", "Node.js", "HTML", "CSS"],
            description: "Game service for leveling up characters",
            image: boostrify,
        },
        {
            title: "Medsina",
            tech: ["CSS", "HTML", "JS"],
            description: "AI assistant for providing medical services",
            image: medsina,
        },
    ];
    const skillList = [
        { title: "Languages", skills: ["JavaScript", "Python", "C++"] },
        { title: "Tools", skills: ["VSCode", "Neovim", "Figma", "Cursor","Gemini", "Copilot", "Git", "GitHub"] },
        { title: "Other", skills: ["HTML", "CSS", "EJS", "SCSS"] },
        { title: "Frameworks", skills: ["React"] }
    ];
    return (
        <div className='homePage'>
            <Navbar />
            <main>
                <section className='hero'>
                    <div className='heroText'>
                        <h1>Olesya is a <span>front-end developer</span></h1>
                        <p className='heroSub'>She crafts responsive websites where technologies meet creativity</p>
                        <Link to='/contacts' className="navLink"><button className='btn-live '>Contact me !!</button></Link>
                    </div>

                    <div className='hero-image-container'>
                        <div className="image-placeholder">
                            <img src={logoPurpole} alt='logo' className='logoPurpule' />
                            <img src={Dots} alt='dots' className='dots' />
                        </div>
                        <div className='statusBox'>
                            <span className="status-dot"></span>
                            Currently working on <span className="white-bold">Portfolio</span>
                        </div>
                    </div>
                </section>

                <section className='quote-section'>
                    <div className="quote-container">
                        <div className="quote-main">
                            <span><img src={Frame} alt='frame' class="quote-icon quote-start" /></span>
                            The most successful people are those who do what they love
                        </div>
                        
                        <div class="quote-author">
                            <span><img src={Frame} alt='frame' class="quote-icon quote-start" /></span>
                            Warren Buffett
                        </div>
                    </div>
                    <img src={Reactangle} alt='Reactangle' className='Reactangle'></img>
                </section>

                <section className="projects-section">
                    <div className="projects-header">
                        <div className="header-left">
                            <h2 className="section-title"><span className="accent">#</span>projects</h2>
                            <img src={Line} alt='line' className='header-line' />
                        </div>
                        <Link to='/projects' className="view-all">View all ~~{">"}</Link>
                    </div>

                    <div className='projects_container'>
                        <img src={Frame28} alt='Frame28' className='Frame28' />
                        <div className="projects-grid">
                            {projectList.map((project, index) => (
                                <div className="project-card" key={index}>
                                    <div className="project-image">
                                        <img src={project.image} alt={project.title} className='projects_img'/>
                                    </div>
                                    <div className="project-tech">
                                        {project.tech.join(' ')}
                                    </div>
                                    <div className="project-info">
                                        <h3 className="project-title">{project.title}</h3>
                                        <p className="project-desc">{project.description}</p>
                                        <div className="project-btns">
                                            <Link to='/projects'><button className="btn-live">Live {'<~>'}</button></Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <img src={Reactangle25} alt='Reactangle25' className='Reactangle25' />
                    </div>
                </section>
                
                <section className='Page_home_skills'>
                    <div className="header-left">
                        <h2 className="section-title"><span className="accent">#</span>skills</h2>
                        <img src={Line} alt='line' className='header-line' />
                    </div>
                    <div className='Page_Home_skills-section'>
                        <div className='Page_Home_skills-accets'>
                            <img src={logoPurpole} alt='logoPurpule' className='logo_skiljs' />
                            <img src={Rectangle24} alt='Rectangle24' className='Rectangle24' />
                            <img src={Frame_28_2} alt='Frame_28_2' className='Frame_28_2' />
                            <img src={Rectangle24} alt='Rectangle24' className='Rectangle24' />
                            <img src={Frame_28_2} alt='Frame_28_2' className='Frame_28_2' />
                        </div>
                        <div className="Page_Home_skills-content">
                            <div className="Page_Home_skills-grid"> 
                                {skillList.map((category, index) => (
                                    <div className="Page_Home_skill-card" key={index}>
                                        <div className="Page_Home_skill-title">{category.title}</div>
                                        <div className="Page_Home_skill-list">
                                            {category.skills.join(' ')}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>  
                    </div>
                </section>

                <section className='about-me_section'>
                    <div className='about-me_title'>
                        <h2 className="section-title"><span className="accent">#</span>about-me</h2>
                        <img src={Line} alt='line' className='header-line' />
                    </div>
                    <div className='about-me_main'>
                        <div className='about-me_text'>
                            <h3>Hello, i’m Olesya! <br />
                                <br />
                                I’m a <span>front-end developer</span> based in Saint Petersburg, currently pursuing a higher technical education. I am deeply passionate about <span>crafting exceptional websites</span> — for me, web development isn’t just a career, it’s a craft that I pour my heart and soul into. I am genuinely fascinated by what I do, and that dedication reflects in every single line of code. <br />
                                <br />
                                Transforming creative ideas into responsive, user-friendly digital experiences is my ultimate drive. Combining my technical background with a <span>love for development</span>, I’m always eager to explore <span>modern technologies</span> and frameworks to deliver high-quality web solutions.</h3>
                            <Link to='/about'><button type='button' className='btn-live'>Read more {'->'}</button></Link>
                        </div>
                        <div className='about-me_accets'>
                            <div className="me1-wrapper">
                                <img src={Frame_28_2} alt='Frame_28_2' className='about-me_dot dot-1' />
                                <img src={Frame_28_2} alt='Frame_28_2' className='about-me_dot dot-2' />
                                <img src={Frame_28_2} alt='Frame_28_2' className='about-me_dot dot-3' /> 
                                <img src={me1} alt='me' className='me1' />
                            </div>
                        </div>
                    </div>
                </section>

                <section className='contacts_section'>
                    <div className='contacts_title'>
                        <h2 className="section-title"><span className="accent">#</span>Contacts</h2>
                        <img src={Line} alt='line' className='header-line' />
                    </div>
                    <img src={Frame_28_2} alt='' className='contacts_doots' />
                    <div className='contacts_main'>
                        <h3>I'm interested in job offers. However, if you have any other requests or questions, please don't hesitate to contact me.</h3>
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
                </section>

            </main>
            <Footer />
        </div>  
    )
}

export default Home
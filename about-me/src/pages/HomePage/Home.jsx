import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer'
import Dots from '../../assets/Dots.svg'
import Frame from '../../assets/Frame.svg'
import Reactangle from '../../assets/Rectangle_26.svg'
import Reactangle25 from '../../assets/Rectangle_25.svg'
import Frame28 from '../../assets/Frame_28.svg'
import logoPurpole from '../../assets/LogoPurpule.svg'
import Rectangle_22_2 from '../../assets/Rectangle-22.png'
import Rectangle_22_png from '../../assets/Rectangle-22.png'
import Rectangle_22_svg from '../../assets/Rectangle-22.png'
import Rectangle24 from '../../assets/Rectangle_24.svg'
import Frame_28_2 from '../../assets/Frame_28-2.svg'
import Line from '../../assets/Line(Stroke).svg'
import Telegram from '../../assets/Telegram.svg'
import code4u from '../../assets/code4u.png'
import medsina from '../../assets/medsina.png'
import boostrify from '../../assets/boostrify.png'
import './Home.css'
import { Link } from 'react-router-dom';


const Home = () => {
    const projectList = [
        {
            title: "ChertNodes",
            tech: ["HTML", "SCSS", "Python", "Flask"],
            description: "Minecraft servers hosting",
            image: code4u,
            isCached: true
        },
        {
            title: "ProtectX",
            tech: ["React", "Express", "Discord.js", "Node.js", "HTML", "SCSS", "Python", "Flask"],
            description: "Discord anti-crash bot",
            image: medsina,
            isCached: false
        },
        {
            title: "Kahoot Answers Viewer",
            tech: ["CSS", "Express", "Node.js"],
            description: "Get answers to your kahoot quiz",
            image: boostrify,
            isCached: false
        }
    ];
    const skillList = [
        { title: "Languages", skills: ["TypeScript", "Lua", "Python", "JavaScript"] },
        { title: "Databases", skills: ["SQLite", "PostgreSQL", "Mongo"] },
        { title: "Tools", skills: ["VSCode", "Neovim", "Linux", "Figma", "XFCE", "Arch", "Git", "Font Awesome"] },
        { title: "Other", skills: ["HTML", "CSS", "EJS", "SCSS", "REST", "Jinja"] },
        { title: "Frameworks", skills: ["React", "Vue", "Disnake", "Discord.js", "Flask", "Express.js"] }
    ];
    return (
        <div className='homePage'>
            <Navbar />
            <main>
                <section className='hero'>
                    <div className='heroText'>
                        <h1>Olesya is a <span className="accent">front-end developer</span></h1>
                        <p className='heroSub'>
                            He crafts responsive websites where technologies meet creativity
                        </p>
                        <Link to='/contacts' className="navLink"><button className='btn-live '>Contact me !!</button></Link>
                    </div>

                    <div className='hero-image-container'>
                        <div className="image-placeholder">
                            /*Я любимая */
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
                    <div class="quote-container">
                        <div class="quote-main">
                            <span><img src={Frame} alt='frame' class="quote-icon quote-start" /></span>
                            With great power comes great electricity bill
                        </div>
                        
                        <div class="quote-author">
                            <span><img src={Frame} alt='frame' class="quote-icon quote-start" /></span>
                            - Dr. Who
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
                                        <img src={project.image} alt={project.title} className='None'/>
                                    </div>
                                    <div className="project-tech">
                                        {project.tech.join(' ')}
                                    </div>
                                    <div className="project-info">
                                        <h3 className="project-title">{project.title}</h3>
                                        <p className="project-desc">{project.description}</p>
                                        <div className="project-btns">
                                            <button className="btn-live">Live {'<~>'}</button>
                                            {project.isCached && (
                                                <button className="btn-cached">Cached {">"}=</button>
                                            )}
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
                            <h3>Hello, i’m Elias! <br />
                                <br />
                                I’m a self-taught front-end developer based in Kyiv, Ukraine. I can develop responsive websites from scratch and raise them into modern user-friendly web experiences. <br />
                                <br />
                                Transforming my creativity and knowledge into a websites has been my passion for over a year. I have been helping various clients to establish their presence online. I always strive to learn about the newest technologies and frameworks.</h3>
                            <Link to='/about'><button type='button' className='btn-live'>Read more {'->'}</button></Link>
                        </div>
                        <div className='about-me_accets'>
                            <img src={Frame_28_2} alt='Frame_28_2' className='' />
                            <img src={Frame_28_2} alt='Frame_28_2' className='' />
                            <img src={Frame_28_2} alt='Frame_28_2' className='' /> 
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
                        <h3>I’m interested in freelance opportunities. However, if you have other request or question, don’t hesitate to contact me</h3>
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
                </section>

            </main>
            <Footer />
        </div>  
    )
}

export default Home
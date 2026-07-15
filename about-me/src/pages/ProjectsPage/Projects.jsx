import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer'
import translations from '../../translations';
import Frame28 from '../../assets/Frame_28.svg'
import Reactangle25 from '../../assets/Rectangle_25.svg'
import code4u from '../../assets/code4u.png'
import medsina from '../../assets/medsina.png'
import boostrify from '../../assets/boostrify.png'
import bank from '../../assets/YourBank.png'
import cal from '../../assets/cal.png'
import caroselling from '../../assets/caroselling.png'
import portfolio from '../../assets/Portfolio.png'
import meneo from '../../assets/meneo.png'
import steam from '../../assets/steam.png'
import './Project.css'

const Projects = () => {
    const websites = [
        {
            title: "Caroselling",
            tech: ["JavaScript", "CSS", "HTML"],
            description: "Caroselling digital studio for human  experiences (not a commercial development)",
            image: caroselling,
        },
        {
            title: "Boostrify",
            tech: ["React JS", "Node.js", "HTML", "CSS"],
            description: "Game service for leveling up characters",
            image: boostrify,
        },
        {
            title: "Code4u",
            tech: ["Vue JS", "CSS", "HTML"],
            description: "Online learning platfotm",
            image: code4u,
        },
        {
            title: "cal.com",
            tech: ["JavaScript", "HTML", "CSS"],
            description: "The event-juggling scheduler for everyone (not a commercial development)",
            image: cal,
        },
        {
            title: "Medsina",
            tech: ["CSS", "HTML", "JS"],
            description: "AI assistant for providing medical services",
            image: medsina,
        },
        {
            title: "YourBank",
            tech: ["JavaScript", "HTML", "CSS"],
            description: "The bank's home page (not a commercial development)",
            image: bank,
        },
        {
            title: "Portfolio",
            tech: ["React Js", "HTML", "CSS"],
            description: "You're using it now",
            image: portfolio,
        },
        {
            title: "Meneo",
            tech: ["CSS", "HTML", "JS"],
            description: "Telegram app",
            image: meneo,
        },
        {
            title: "Steam store",
            tech: ["CSS", "HTML", "JS", "PHP"],
            description: "Steam key store",
            image: steam,
        }
    ]
    return (
        <main>
            <Navbar />
            <div className="header">
                <h2 className="header-title"><span className="accent">/</span>projects</h2>
                <h4>List of my projects</h4>
                <h2 className="section-title"><span className="accent">#</span>comleted-websites</h2>
            </div>
            <div className='projects_container'>
                <img src={Frame28} alt='Frame28' className='frames' />
                    <div className="Projects-grid">
                        {websites.map((project, index) => (
                            <div className="Project-card" key={index}>
                                <div className="project-image">
                                    <img src={project.image} alt={project.title} className='projects_img'/>
                                </div>
                                <div className="project-tech">
                                    {project.tech.join(' ')}
                                </div>
                                <div className="project-info">
                                    <h3 className="project-title">{project.title}</h3>
                                        <p className="project-desc">{project.description}</p>
                                    </div>
                            </div>
                        ))}
                    </div>
                <img src={Reactangle25} alt='Reactangle25' className='Projects_Reactangle25' />
            </div>
            <Footer />
        </main>
    )
}

export default Projects
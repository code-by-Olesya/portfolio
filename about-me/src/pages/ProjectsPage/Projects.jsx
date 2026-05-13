import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer'
import './Project.css'

const Projects = () => {
    return (
        <main>
            <Navbar />
            <div className="header">
                <h2 className="header-title"><span className="accent">/</span>about-me</h2>
                <h4>Who am i?</h4>
                <h2 className="section-title"><span className="accent">#</span>comleted-websites</h2>
            </div>
            <Footer />
        </main>
    )
}

export default Projects
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import translations  from '../../translations';
import Frame_28_2 from '../../assets/Frame_28-2.svg'
import Rectangle from '../../assets/Rectangle_24.svg'
import LogoPurpule from '../../assets/LogoPurpule.svg'
import Dots from '../../assets/Dots.svg'
import me1 from '../../assets/me.JPG'
import './About.css'


const About = () => {
    const skillList = [
        { title: "Languages", skills: ["JavaScript", "Python", "C++"] },
        { title: "Tools", skills: ["VSCode", "Neovim", "Figma", "Cursor","Gemini", "Copilot", "Git", "GitHub"] },
        { title: "Other", skills: ["HTML", "CSS", "EJS", "SCSS"] },
        { title: "Frameworks", skills: ["React"] }
    ];
    const funFacts = [
        {title: 'I like summer more than winter'}, 
        {title: 'I love snowboarding'}, 
        {title: 'I love spending time in nature, far from the city'}, 
        {title: 'I love Italian cuisine'}, 
        {title: 'My favorite movie is Paper House'}, 
        {title: 'I am still in university'},
        {title: 'My dream is to visit all countries'}
    ]
    return (
        <main>
            <Navbar />
            <section className='about-me'>
                <div className='about-me_title'>
                    <h2 className="header-title"><span className="accent">/</span>about-me</h2>
                </div>
                <img src={Frame_28_2} alt='Frame_28_2' className='dots_left' />
                <div className='pageAbout-me_text'>
                    <div>
                        <h3>Hello, i’m Olesya! <br />
                            <br />
                            I’m a <span>front-end developer</span> based in Saint Petersburg, currently pursuing a higher technical education. I am deeply passionate about <span>crafting exceptional websites</span> — for me, web development isn’t just a career, it’s a craft that I pour my heart and soul into. I am genuinely fascinated by what I do, and that dedication reflects in every single line of code. <br />
                            <br />
                            Transforming creative ideas into responsive, user-friendly digital experiences is my ultimate drive. Combining my technical background with a <span>love for development</span>, I’m always eager to explore <span>modern technologies</span> and frameworks to deliver high-quality web solutions.</h3>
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

            <section className='skills'>
                <h2 className="header-title"><span className="accent">#</span>skills</h2>
                <div className='skills_content'>
                    <div className='skill_grid'>
                        {skillList.map((category, index) => (
                            <div className='skill-card' key={index}>
                                <div className='skills-title'>{category.title}</div>
                                <div className='skills-content'>
                                    {category.skills.join(' ')}
                                </div>
                           </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className='funFacts'>
                <h2 className="header-title"><span className="accent">#</span>my-fun-facts</h2>
                <img src={Rectangle} alt='Rectangle' className='Rectangle' />
                <div className='funFacts_container'> 
                    <div className='funFacts-grid'>
                        {funFacts.map((index, title) => (
                            <div className='funFacts-card' key={index}>
                                <div className='funFacts_title'>{index.title}</div>
                            </div>
                        ))}
                    </div>
                    <div className='funFacts_accets'>
                        <img src={Dots} alt='Dots' className='dots' />
                        <img src={LogoPurpule} alt='LogoPurpule' className='LogoPurpule' />
                        <img src={Dots} alt='Dots' className='dots' />
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    )
}
export default About
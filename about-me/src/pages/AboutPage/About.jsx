import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Frame_28_2 from '../../assets/Frame_28-2.svg'
import Rectangle from '../../assets/Rectangle_24.svg'
import LogoPurpule from '../../assets/LogoPurpule.svg'
import Dots from '../../assets/Dots.svg'
import './About.css'


const About = () => {
    const skillList = [
        { title: "Languages", skills: ["TypeScript", "Lua", "Python", "JavaScript"] },
        { title: "Databases", skills: ["SQLite", "PostgreSQL", "Mongo"] },
        { title: "Tools", skills: ["VSCode", "Neovim", "Linux", "Figma", "XFCE", "Arch", "Git", "Font Awesome"] },
        { title: "Other", skills: ["HTML", "CSS", "EJS", "SCSS", "REST", "Jinja"] },
        { title: "Frameworks", skills: ["React", "Vue", "Disnake", "Discord.js", "Flask", "Express.js"] }
    ];
    const funFacts = [
        {title: 'I like winter more than summer'}, 
        {title: 'I often bike with my friends'}, 
        {title: 'I was in Egypt, Poland and Turkey'}, 
        {title: 'I like pizza and pasta'}, 
        {title: 'My favorite movie is The Green Mile'}, 
        {title: 'I am still in school'},
        {title: 'I don’t have any siblings'}
    ]
    return (
        <main>
            <Navbar />
            <section className='about-me'>
                <div className="header">
                    <h2 className="header-title"><span className="accent">/</span>about-me</h2>
                    <h4>Who am i?</h4>
                </div>
                <img src={Frame_28_2} alt='Frame_28_2' className='dots_left' />
                <div className='pageAbout-me_text'>
                    <div>
                        <h3>Hello, i’m Elias! <br />
                            <br />
                            I’m a self-taught front-end developer based in Kyiv, Ukraine. I can develop responsive websites from scratch and raise them into modern user-friendly web experiences. <br />
                            <br />
                            Transforming my creativity and knowledge into a websites has been my passion for over a year. I have been helping various clients to establish their presence online. I always strive to learn about the newest technologies and frameworks.</h3>
                    </div>
                    <div className='about-me_accets'>
                        <img src={Frame_28_2} alt='Frame_28_2' className='' />
                        <img src={Frame_28_2} alt='Frame_28_2' className='' />
                        <img src={Frame_28_2} alt='Frame_28_2' className='' /> 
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
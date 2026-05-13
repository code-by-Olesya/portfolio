import React, {useState} from "react";
import { NavLink } from 'react-router-dom';
import logoImg from '../assets/logo.svg';
import './Navbar.css'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [lang, setLang] = useState('EN')

    const languages = ['EN', 'RU']

    return (
        <header className="header">
            <div className="logo">
                <span><img src={logoImg} alt='logo' className="logoIcon" /></span>
                <span className="logoText">Olesya</span>
            </div>

            <nav className="nav">
                <NavLink  to='/' className="navLink"><span className="hash">#</span>home</NavLink>
                <NavLink  to='/projects' className="navLink"><span className="hash">#</span>works</NavLink>
                <NavLink  to='/about' className="navLink"><span className="hash">#</span>about me</NavLink>
                <NavLink  to='/contacts' className="navLink"><span className="hash">#</span>contacts</NavLink>

                <div className="langWrapper">
                    <div className="langCurrent" onClick={() => setIsOpen(!isOpen)}>
                        <span className={isOpen ? "activeLang" : "inactiveLang"}>{lang}</span>
                        <span className="arrow">{isOpen ? ' ▴' : ' ▾'}</span>
                    </div>

                    {isOpen && (
                        <ul className="langDropDown">
                            {languages.filter(l => l !== lang).map((l) => (
                                <li 
                                    key={l}
                                    className="langItem"
                                    onClick={() => {
                                        setLang(l)
                                        setIsOpen(false)
                                    }}
                                >
                                    {l}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </nav>
        </header>
    )
}

export default Header
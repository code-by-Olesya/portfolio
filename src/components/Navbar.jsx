import React, {useState} from "react";
import { NavLink } from 'react-router-dom';
import logoImg from '../assets/logo.svg';
import './Navbar.css'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header">
            <div className="logo">
                <span><img src={logoImg} alt='logo' className="logoIcon" /></span>
                <span className="logoText">Olesya</span>
            </div>

            <button 
                className={`burger ${isMenuOpen ? 'active': ''}`}
                type="button"
                onClick = {toggleMenu}
            >
                <span></span>
            </button>

            <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
                <NavLink  to='/' className="navLink" onClick={() => setIsMenuOpen(false)}><span className="hash">#</span>home</NavLink>
                <NavLink  to='/projects' className="navLink" onClick={() => setIsMenuOpen(false)}><span className="hash">#</span>works</NavLink>
                <NavLink  to='/about' className="navLink" onClick={() => setIsMenuOpen(false)}><span className="hash">#</span>about me</NavLink>
                <NavLink  to='/contacts' className="navLink" onClick={() => setIsMenuOpen(false)}><span className="hash">#</span>contacts</NavLink>
                  
            </nav>
        </header>
    )
}

export default Header
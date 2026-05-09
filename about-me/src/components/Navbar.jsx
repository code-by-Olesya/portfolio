import React, {useState} from "react";
import { Link } from 'react-router-dom';
import './Navbar.css'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [lang, setLang] = useState('EN')

    const languages = ['EN', 'RU']

    return (
        <header className="header">
            <div className="logo">
                <span className="logoIcon"></span>
                <span className="logoIcon"></span>
            </div>

            <nav className="nav">
                <Link href='#' className="navLink"><span className="hash">#</span>home</Link>
                <Link href='#' className="navLink"><span className="hash">#</span>works</Link>
                <Link href='#' className="navLink"><span className="hash">#</span>about me</Link>
                <Link href='#' className="navLink"><span className="hash">#</span>contacts</Link>

                <div className="langWrapper">
                    <div
                        className="langCurrent"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {lang} {isOpen? '▴' : '▾'}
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
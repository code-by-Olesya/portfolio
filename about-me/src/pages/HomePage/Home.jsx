import React, {useState} from "react";
import '/.Home.css'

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
                <a href='#' className="navLink"><span style={styles.hash}>#</span>home</a>
                <a href='#' className="navLink"><span style={styles.hash}>#</span>works</a>
                <a href='#' className="navLink"><span style={styles.hash}>#</span>about me</a>
                <a href='#' className="navLink"><span style={styles.hash}>#</span>contacts</a>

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
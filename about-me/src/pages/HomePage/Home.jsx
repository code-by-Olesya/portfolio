import React, {useState} from "react";


const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [lang, setLang] = useState('EN')

    const languages = ['EN', 'RU']

    return (
        <header style={styles.header}>
            <div style={styles.logo}>
                <span style={styles.logoIcon}></span>
                <span style={styles.logoText}></span>
            </div>

            <nav style={styles.nav}>
                <a href='#' style={styles.navLink}><span style={styles.hash}>#</span>home</a>
                <a href='#' style={styles.navLink}><span style={styles.hash}>#</span>works</a>
                <a href='#' style={styles.navLink}><span style={styles.hash}>#</span>about me</a>
                <a href='#' style={styles.navLink}><span style={styles.hash}>#</span>contacts</a>

                <div style={styles.langWrapper}>
                    <div
                        style={styles.langCurrent}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {lang} {isOpen? '▴' : '▾'}
                    </div>

                    {isOpen && (
                        <ul style={styles.langDropDown}>
                            {languages.filter(l => l !== lang).map((l) => (
                                <li 
                                    key={l}
                                    style={styles.langItem}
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
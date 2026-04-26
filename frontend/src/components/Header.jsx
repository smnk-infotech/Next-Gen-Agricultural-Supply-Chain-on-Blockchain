import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Header() {
    const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');

    const toggleLang = () => {
        const newLang = lang === 'en' ? 'local' : 'en';
        setLang(newLang);
        localStorage.setItem('lang', newLang);
        window.location.reload(); // Simple way to refresh translations for a hackathon
    };

    return (
        <header className="header">
            <Link to="/" className="logo">AgriTrade</Link>
            <nav style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Link to="/analytics" className="nav-link">Analytics</Link>
                <button className="btn btn-secondary btn-sm" onClick={toggleLang}>
                    {lang === 'en' ? 'தமிழ்' : 'English'}
                </button>
            </nav>
        </header>
    );
}

export default Header;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getTranslation } from '../services/i18n';

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-container" style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>{getTranslation('welcome')}</h1>
            <p>{getTranslation('tagline')}</p>

            <div style={{ marginTop: '30px' }}>
                <button className="btn btn-primary" onClick={() => navigate('/roles')}>
                    {getTranslation('get_started')}
                </button>
            </div>

            <div style={{ marginTop: '50px' }}>
                <h3>{getTranslation('verify_product')}</h3>
                <button className="btn btn-secondary" onClick={() => navigate('/scan')}>
                    {getTranslation('scan_qr')}
                </button>
            </div>
        </div>
    );
}

export default Home;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getTranslation } from '../services/i18n';

function RoleSelect() {
    const navigate = useNavigate();

    const roles = [
        { title: getTranslation('farmer'), path: '/farmer' },
        { title: getTranslation('distributor'), path: '/distributor' },
        { title: getTranslation('retailer'), path: '/retailer' },
        { title: getTranslation('consumer'), path: '/consumer' }
    ];

    return (
        <div>
            <h2 style={{ textAlign: 'center' }}>{getTranslation('select_role')}</h2>
            <div className="role-select-grid">
                {roles.map((role) => (
                    <div key={role.title} className="card role-card" onClick={() => navigate(role.path)}>
                        <h3>{role.title}</h3>
                        <p>Access dashboard</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default RoleSelect;

import React, { useState } from 'react';
import { connectWallet } from '../services/blockchain';

function DistributorDashboard() {
    const [account, setAccount] = useState('');
    const [id, setId] = useState('');

    const handleConnect = async () => {
        const acc = await connectWallet();
        if (acc) setAccount(acc);
    };

    const handleUpdate = () => {
        if (!account) return alert("Connect Wallet");
        // Mock
        alert(`Updated status for ID ${id} to 'In Transit'`);
    };

    return (
        <div>
            <h2>Distributor Dashboard</h2>
            {!account && <button className="btn btn-primary" onClick={handleConnect}>Connect Wallet</button>}

            <div className="card" style={{ marginTop: '20px', maxWidth: '500px' }}>
                <h3>Update Shipment</h3>
                <input className="form-group" placeholder="Produce ID" value={id} onChange={e => setId(e.target.value)} />
                <button className="btn btn-secondary" onClick={handleUpdate}>Confirm Shipment</button>
            </div>
        </div>
    );
}

export default DistributorDashboard;

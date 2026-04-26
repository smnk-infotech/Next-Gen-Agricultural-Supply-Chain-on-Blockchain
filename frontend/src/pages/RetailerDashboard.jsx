import React, { useState } from 'react';
import { connectWallet } from '../services/blockchain';

function RetailerDashboard() {
    const [account, setAccount] = useState('');
    const [id, setId] = useState('');

    const handleConnect = async () => {
        const acc = await connectWallet();
        if (acc) setAccount(acc);
    };

    const handleReceive = () => {
        if (!account) return alert("Connect Wallet");
        // Mock
        alert(`Confirmed receipt for ID ${id}. Ready for sale.`);
    };

    return (
        <div>
            <h2>Retailer Dashboard</h2>
            {!account && <button className="btn btn-primary" onClick={handleConnect}>Connect Wallet</button>}

            <div className="card" style={{ marginTop: '20px', maxWidth: '500px' }}>
                <h3>Receive Shipment</h3>
                <input className="form-group" placeholder="Produce ID" value={id} onChange={e => setId(e.target.value)} />
                <button className="btn btn-secondary" onClick={handleReceive}>Confirm Receipt</button>
            </div>
        </div>
    );
}

export default RetailerDashboard;

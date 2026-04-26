import React, { useState } from 'react';
import { connectWallet, getContract } from '../services/blockchain';
import { getTranslation } from '../services/i18n';
import { ethers } from 'ethers';

function FarmerDashboard() {
    const [account, setAccount] = useState('');
    const [formData, setFormData] = useState({ name: '', quantity: '', price: '', waterUsage: '', carbonFootprint: '' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleConnect = async () => {
        const acc = await connectWallet();
        if (acc) setAccount(acc);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!account) return alert(getTranslation('connect_wallet'));

        setLoading(true);
        setMessage(getTranslation('processing'));

        try {
            const contract = await getContract();
            if (!contract) throw new Error("Contract not found");

            // Pin to IPFS via Backend
            const ipfsResponse = await fetch('http://localhost:3000/api/ipfs/pin-json', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: formData.name,
                    quantity: formData.quantity,
                    water: formData.waterUsage,
                    carbon: formData.carbonFootprint,
                    timestamp: new Date().toISOString()
                })
            });
            const { cid } = await ipfsResponse.json();
            const ipfsHash = cid || "QmDefaultHash";

            const priceInWei = ethers.parseEther(formData.price);

            const tx = await contract.registerProduce(
                formData.name,
                formData.quantity,
                priceInWei,
                ipfsHash,
                formData.waterUsage,
                formData.carbonFootprint
            );

            await tx.wait();
            setMessage("Produce Registered Successfully!");
            setFormData({ name: '', quantity: '', price: '', waterUsage: '', carbonFootprint: '' });
        } catch (err) {
            console.error(err);
            setMessage("Error: " + err.message);
        }
        setLoading(false);
    };

    return (
        <div>
            <h2>{getTranslation('farmer')} Dashboard</h2>
            {!account ? (
                <button className="btn btn-primary" onClick={handleConnect}>{getTranslation('connect_wallet')}</button>
            ) : (
                <p>Wallet: {account.slice(0, 6)}...{account.slice(-4)}</p>
            )}

            <div className="card" style={{ marginTop: '20px', maxWidth: '500px' }}>
                <h3>{getTranslation('register_produce')}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>{getTranslation('crop_name')}</label>
                        <input name="name" value={formData.name} onChange={handleChange} required placeholder="e.g. Wheat" />
                    </div>
                    <div className="form-group">
                        <label>{getTranslation('quantity')}</label>
                        <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>{getTranslation('price')}</label>
                        <input type="text" name="price" value={formData.price} onChange={handleChange} required placeholder="0.1" />
                    </div>
                    <hr />
                    <div className="form-group">
                        <label>Water Usage (Liters/kg)</label>
                        <input type="number" name="waterUsage" value={formData.waterUsage} onChange={handleChange} placeholder="e.g. 500" />
                    </div>
                    <div className="form-group">
                        <label>Carbon Footprint (kg CO2e)</label>
                        <input type="number" name="carbonFootprint" value={formData.carbonFootprint} onChange={handleChange} placeholder="e.g. 1.2" />
                    </div>
                    <button type="submit" className="btn btn-secondary" disabled={loading}>
                        {loading ? getTranslation('processing') : getTranslation('register_produce')}
                    </button>
                </form>
                {message && <p style={{ marginTop: '10px' }}>{message}</p>}
            </div>
        </div>
    );
}

export default FarmerDashboard;

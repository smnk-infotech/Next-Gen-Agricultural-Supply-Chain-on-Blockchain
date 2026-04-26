import React, { useState } from 'react';
import Timeline from '../components/Timeline';
import TraceCard from '../components/TraceCard';
import { getTranslation } from '../services/i18n';

import { useSearchParams } from 'react-router-dom';

function ConsumerView() {
    const [searchParams] = useSearchParams();
    const [produceId, setProduceId] = useState(searchParams.get('id') || '');
    const [history, setHistory] = useState([]);
    const [produce, setProduce] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (searchParams.get('id')) {
            handleSearch();
        }
    }, [searchParams]);

    const handleSearch = async () => {
        setLoading(true);
        // Mock fetch
        setTimeout(() => {
            setProduce({
                name: "Organic Wheat",
                quantity: 100,
                status: "Sold to Consumer",
                water: 450,
                carbon: 1.1
            });
            setHistory([
                { action: "Registered - Harvested", actor: "Farmer (0x12..34)", date: "2023-10-01" },
                { action: "Transferred to Distributor", actor: "Distributor (0x56..78)", date: "2023-10-03" },
                { action: "Sold to Consumer", actor: "Retailer (0x99..00)", date: "2023-10-05" }
            ]);
            setLoading(false);
        }, 1000);
    };

    return (
        <div>
            <h2>{getTranslation('verify_product')}</h2>
            <div className="form-group" style={{ maxWidth: '400px' }}>
                <label>Enter Produce ID</label>
                <input value={produceId} onChange={(e) => setProduceId(e.target.value)} placeholder="e.g. 1" />
                <button className="btn btn-primary" onClick={handleSearch} style={{ marginTop: '10px' }}>
                    {loading ? getTranslation('processing') : getTranslation('trace')}
                </button>
            </div>

            <div style={{ marginTop: '20px' }}>
                <TraceCard produce={produce} />
                {produce && produce.water && (
                    <div className="card" style={{ marginTop: '10px', backgroundColor: '#e8f5e9' }}>
                        <h4>Sustainability Metrics</h4>
                        <p>💧 Water Usage: {produce.water} L/kg</p>
                        <p>🌱 Carbon Footprint: {produce.carbon} kg CO2e</p>
                    </div>
                )}
            </div>

            <div style={{ marginTop: '40px' }}>
                <Timeline events={history} />
            </div>
        </div>
    );
}

export default ConsumerView;

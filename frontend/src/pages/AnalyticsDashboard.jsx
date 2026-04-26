import React, { useState, useEffect } from 'react';
import TransactionTable from '../components/TransactionTable';
import AIPredictionCard from '../components/AIPredictionCard';
import { getTranslation } from '../services/i18n';

function AnalyticsDashboard() {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        // Mock Data mimicking blockchain history
        const mockData = [
            { time: new Date().toLocaleString(), action: "Farmer Action", product: "Tomato", status: "Confirmed" },
            { time: new Date(Date.now() - 3600000).toLocaleString(), action: "Distributor Receive", product: "Wheat", status: "In Transit" },
            { time: new Date(Date.now() - 7200000).toLocaleString(), action: "Retailer Sale", product: "Rice", status: "Completed" },
            { time: new Date(Date.now() - 86400000).toLocaleString(), action: "Farmer Register", product: "Corn", status: "Confirmed" },
        ];
        setTransactions(mockData);
    }, []);

    return (
        <div className="analytics-container fade-in">
            <h1 className="page-title">{getTranslation('welcome')} Analytics</h1>

            <div className="dashboard-grid">
                <div className="dashboard-section">
                    <TransactionTable transactions={transactions} />
                </div>

                <div className="dashboard-section">
                    <AIPredictionCard />
                </div>
            </div>
        </div>
    );
}

export default AnalyticsDashboard;

import React from 'react';

function AIPredictionCard() {
    // Mock data for the chart
    const data = [2000, 2100, 2050, 2200, 2150, 2310];
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;

    // Generate SVG path for the line chart
    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * 300; // Width 300
        const y = 100 - ((val - min) / range) * 80; // Height 100, padding
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="card glass-card prediction-card">
            <div className="card-header">
                <h3>AI Sales Analysis & Prediction 🤖</h3>
            </div>

            <div className="stats-grid">
                <div className="stat-item">
                    <span className="stat-label">Last Month Sales</span>
                    <h2 className="stat-value">2,200 kg</h2>
                </div>
                <div className="stat-item highlight">
                    <span className="stat-label">AI Predicted (Next Month)</span>
                    <h2 className="stat-value neon-text">2,310 kg</h2>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Growth Trend</span>
                    <h2 className="stat-value positive">+5% 📈</h2>
                </div>
            </div>

            <div className="chart-container">
                <svg viewBox="0 0 300 120" className="prediction-chart">
                    {/* Gradient Definition */}
                    <defs>
                        <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#00e676" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#00e676" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {/* Area under the curve */}
                    <path d={`M0,120 ${points} 300,120`} fill="url(#gradient)" />

                    {/* The Line */}
                    <polyline points={points} fill="none" stroke="#00e676" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                    {/* Last Point Dot */}
                    <circle cx="300" cy={100 - ((data[data.length - 1] - min) / range) * 80} r="4" fill="#fff" />
                </svg>
                <div className="chart-labels">
                    <span>Sales 2024</span>
                    <span>AI Prediction (Next Month)</span>
                </div>
            </div>
        </div>
    );
}

export default AIPredictionCard;

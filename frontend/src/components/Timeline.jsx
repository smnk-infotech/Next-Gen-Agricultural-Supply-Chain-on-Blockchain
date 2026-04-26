import React from 'react';

function Timeline({ events }) {
    if (!events || events.length === 0) return <p>No history found.</p>;

    return (
        <div className="timeline">
            {events.map((item, index) => (
                <div key={index} className="timeline-item">
                    <h4>{item.action}</h4>
                    <p><strong>Actor:</strong> {item.actor}</p>
                    <p><small>{item.date}</small></p>
                </div>
            ))}
        </div>
    );
}

export default Timeline;

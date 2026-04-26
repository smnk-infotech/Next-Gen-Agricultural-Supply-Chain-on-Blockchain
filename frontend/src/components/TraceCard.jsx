import React from 'react';

function TraceCard({ produce }) {
    if (!produce) return null;

    return (
        <div className="card">
            <h3>Produce Details</h3>
            <p><strong>Name:</strong> {produce.name}</p>
            <p><strong>Quantity:</strong> {produce.quantity} kg</p>
            <p><strong>Status:</strong> {produce.status}</p>
        </div>
    );
}

export default TraceCard;

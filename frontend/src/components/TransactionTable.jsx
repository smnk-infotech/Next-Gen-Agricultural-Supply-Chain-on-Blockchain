import React from 'react';

function TransactionTable({ transactions }) {
    return (
        <div className="card glass-card">
            <div className="card-header">
                <h3>Blockchain Transaction History 🔗</h3>
            </div>
            <div className="table-responsive">
                <table className="dark-table">
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Action</th>
                            <th>Product</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions && transactions.length > 0 ? (
                            transactions.map((tx, index) => (
                                <tr key={index}>
                                    <td>{tx.time}</td>
                                    <td>{tx.action}</td>
                                    <td>{tx.product}</td>
                                    <td>
                                        <span className={`status-badge status-${tx.status.toLowerCase().replace(/\s/g, '-')}`}>
                                            {tx.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', color: '#888' }}>
                                    No recent transactions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TransactionTable;

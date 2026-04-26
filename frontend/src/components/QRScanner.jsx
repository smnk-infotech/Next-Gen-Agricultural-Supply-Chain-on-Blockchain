import React, { useEffect, useState, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useNavigate } from 'react-router-dom';

function QRScanner() {
    const [scanResult, setScanResult] = useState(null);
    const [manualId, setManualId] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const navigate = useNavigate();
    const scannerRef = useRef(null);

    useEffect(() => {
        // Only initialize if not already initialized
        if (!scannerRef.current) {
            scannerRef.current = new Html5QrcodeScanner(
                "reader",
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0,
                    showTorchButtonIfSupported: true
                },
                /* verbose= */ false
            );

            scannerRef.current.render(onScanSuccess, onScanFailure);
        }

        function onScanSuccess(decodedText) {
            console.log("Scan success:", decodedText);
            setScanResult(decodedText);

            // Clear scanner before navigating
            if (scannerRef.current) {
                scannerRef.current.clear().then(() => {
                    navigate('/consumer?id=' + decodedText);
                }).catch(err => {
                    console.error("Failed to clear scanner", err);
                    navigate('/consumer?id=' + decodedText);
                });
            }
        }

        function onScanFailure(error) {
            // console.warn(error); 
        }

        return () => {
            if (scannerRef.current) {
                try {
                    scannerRef.current.clear();
                } catch (e) {
                    console.error("Error clearing scanner on unmount", e);
                }
                scannerRef.current = null;
            }
        };
    }, []);

    const handleManualSubmit = (e) => {
        e.preventDefault();
        if (manualId) navigate('/consumer?id=' + manualId);
    };

    return (
        <div className="card glass-card" style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center' }}>
            <h2 style={{ color: 'var(--primary-green)' }}>Scan QR Code 📸</h2>
            <p>Point your camera at a product QR code</p>

            {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

            <div id="reader" style={{
                width: '100%',
                margin: '20px auto',
                border: '2px solid var(--primary-green)',
                borderRadius: '12px',
                overflow: 'hidden'
            }}></div>

            <div style={{ marginTop: '30px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
                <p style={{ marginBottom: '15px' }}>--- OR ---</p>
                <h3>Enter Product ID Manually ⌨️</h3>
                <form onSubmit={handleManualSubmit} style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                    <input
                        type="text"
                        value={manualId}
                        onChange={(e) => setManualId(e.target.value)}
                        placeholder="ID (e.g. 1)"
                        style={{ maxWidth: '150px' }}
                    />
                    <button type="submit" className="btn btn-primary">Go</button>
                </form>
            </div>

            <button className="btn btn-secondary" onClick={() => navigate('/roles')} style={{ marginTop: '30px' }}>
                Back to Roles
            </button>
        </div>
    );
}

export default QRScanner;

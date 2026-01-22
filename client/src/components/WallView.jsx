import React, { useEffect, useState } from 'react';
import { socket, API_URL } from '../socket';
import QRCode from "react-qr-code";

export default function WallView() {
    const [photos, setPhotos] = useState([]);

    // Dynamically generate upload URL based on current browser location
    // In production, it will be domain.com/upload
    const uploadUrl = `${window.location.protocol}//${window.location.host}/upload`;

    useEffect(() => {
        // Fetch existing photos
        fetch(`${API_URL}/api/photos`)
            .then(res => res.json())
            .then(data => setPhotos(data.reverse())); // Newest first

        // Listen for new photos
        socket.on('new_photo', (photo) => {
            setPhotos((prev) => [photo, ...prev]);
        });

        return () => {
            socket.off('new_photo');
        };
    }, []);

    return (
        <div style={{ minHeight: '100vh', padding: '20px' }}>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '40px',
                padding: '0 20px'
            }}>
                <div>
                    <h1 className="title-gradient" style={{ fontSize: '3rem', margin: 0 }}>
                        Kick Off 2026 Corpasa
                    </h1>
                    <p style={{
                        fontSize: '1.5rem',
                        margin: '5px 0 0 0',
                        color: 'var(--text-light)',
                        fontStyle: 'italic',
                        opacity: 0.9
                    }}>
                        El año que lo cambia todo
                    </p>
                </div>

                <div className="glass-panel" style={{ padding: '15px 25px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '4px' }}>
                            ¿No puedes escanear? Entra a:
                        </div>
                        <div style={{
                            fontWeight: 'bold',
                            color: 'var(--primary)',
                            fontSize: '1.1rem',
                            letterSpacing: '0.5px'
                        }}>
                            {uploadUrl.replace('http://', '')}
                        </div>
                    </div>
                    <div style={{ background: 'white', padding: '8px', borderRadius: '8px' }}>
                        <QRCode value={uploadUrl} size={80} />
                    </div>
                </div>
            </div>

            <div className="masonry-grid">
                {photos.length === 0 && (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '50px', color: 'var(--text-dim)' }}>
                        <h2>Esperando fotos...</h2>
                        <p>¡Sube tus fotos y videos para empezar!</p>
                    </div>
                )}

                {photos.map((photo) => (
                    <div key={photo.id} className="wall-image-card animate-fade-in">
                        {photo.type === 'video' ? (
                            <video
                                src={`${API_URL}${photo.url}`}
                                className="wall-image"
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                        ) : (
                            <img
                                src={`${API_URL}${photo.url}`}
                                alt="Uploaded"
                                className="wall-image"
                                onError={(e) => { e.target.style.display = 'none' }}
                            />
                        )}
                    </div>
                ))}
            </div>

        </div>
    );
}

import React, { useState } from 'react';
import { API_URL } from '../socket';

export default function UploadView() {
    const [uploading, setUploading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleFileChange = async (e) => {
        if (!e.target.files.length) return;

        setUploading(true);
        setProgress(10);

        const formData = new FormData();
        Array.from(e.target.files).forEach(file => {
            formData.append('photos', file);
        });

        try {
            setProgress(40);
            const response = await fetch(`${API_URL}/api/upload`, {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                setProgress(100);
                setTimeout(() => {
                    setSuccess(true);
                    setUploading(false);
                }, 500);
            } else {
                alert('Upload failed');
                setUploading(false);
            }
        } catch (error) {
            console.error(error);
            alert('Error uploading');
            setUploading(false);
        }
    };

    if (success) {
        return (
            <div className="upload-container animate-fade-in">
                <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3rem', margin: 0 }}>🎉</h1>
                    <h2 className="title-gradient">¡Archivos Enviados!</h2>
                    <p style={{ color: 'var(--text-dim)' }}>Aparecerán en pantalla en breve.</p>
                    <button
                        className="btn-primary"
                        style={{ marginTop: '20px' }}
                        onClick={() => {
                            setSuccess(false);
                            setProgress(0);
                        }}
                    >
                        Subir más
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="upload-container animate-fade-in">
            <h1 className="title-gradient" style={{ marginBottom: '30px', fontSize: '2.5rem' }}>
                Social Wall
            </h1>

            <label className={`upload-zone glass-panel ${uploading ? 'active' : ''}`}>
                <input
                    type="file"
                    onChange={handleFileChange}
                    accept="image/*,video/*"
                    multiple
                    style={{ display: 'none' }}
                    disabled={uploading}
                />

                {uploading ? (
                    <div style={{ width: '80%', textAlign: 'center' }}>
                        <p>Subiendo archivos...</p>
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>
                ) : (
                    <>
                        <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📸 🎥</div>
                        <h3 style={{ margin: '10px 0' }}>Fotos y Videos</h3>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>Elige varios archivos de tu galería</p>
                    </>
                )}
            </label>
        </div>
    );
}

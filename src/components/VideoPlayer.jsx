import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import '../styles/DetailView.css'; // Reusing detail view styles for consistency

const VideoPlayer = ({ mediaType, id, season, episode, onClose }) => {
    const [loading, setLoading] = useState(true);

    const getEmbedUrl = () => {
        if (mediaType === 'movie') {
            return `https://vidsrc.to/embed/movie/${id}`;
        } else if (mediaType === 'tv') {
            return `https://vidsrc.to/embed/tv/${id}/${season}/${episode}`;
        }
        return '';
    };

    return (
        <div className="video-player-overlay">
            <button className="video-player-close" onClick={onClose}>
                <X size={32} color="white" />
            </button>
            <div className="video-player-container">
                {loading && (
                    <div className="video-player-loading">
                        <div className="loading-spinner"></div>
                        <p>Loading Stream...</p>
                    </div>
                )}
                <iframe
                    src={getEmbedUrl()}
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    onLoad={() => setLoading(false)}
                    className={`video-player-iframe ${loading ? 'hidden' : ''}`}
                    title="Video Player"
                ></iframe>
            </div>
        </div>
    );
};

export default VideoPlayer;

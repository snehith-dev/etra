import { useState, useEffect } from 'react';
import { Play, Plus } from 'lucide-react';
import { getImageUrl } from '../services/tmdb';
import '../styles/AppleTV.css';

function HeroCarousel({ items = [] }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (items.length === 0) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % items.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [items.length]);

    if (items.length === 0) {
        return <div className="hero-carousel loading">Loading...</div>;
    }

    const currentItem = items[currentIndex];
    const title = currentItem.title || currentItem.name;
    const backdropUrl = getImageUrl(currentItem.backdrop_path, 'original');

    return (
        <div className="hero-carousel">
            <div
                className="hero-background"
                style={{ backgroundImage: `url(${backdropUrl})` }}
            >
                <div className="hero-gradient"></div>
            </div>

            <div className="hero-content">
                <h1 className="hero-title">{title}</h1>

                <div className="hero-meta">
                    <span className="hero-badge">
                        {currentItem.media_type === 'movie' ? 'Movie' : 'TV Show'}
                    </span>
                    {currentItem.genre_ids && (
                        <span className="hero-genres">
                            {currentItem.media_type === 'movie' ? 'Action' : 'Drama'} • Crime
                        </span>
                    )}
                </div>

                <p className="hero-description">
                    {currentItem.overview?.slice(0, 200)}
                    {currentItem.overview?.length > 200 ? '...' : ''}
                </p>

                <div className="hero-buttons">
                    <button className="hero-button primary">
                        <Play size={20} fill="currentColor" />
                        Play
                    </button>
                    <button className="hero-button secondary">
                        <Plus size={24} />
                    </button>
                </div>

                <div className="hero-dots">
                    {items.map((_, index) => (
                        <button
                            key={index}
                            className={`hero-dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default HeroCarousel;

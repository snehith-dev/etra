import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getImageUrl } from '../services/tmdb';
import '../styles/AppleTV.css';

function ContentRow({ title, items = [], onItemClick }) {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = direction === 'left' ? -400 : 400;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    if (items.length === 0) return null;

    return (
        <div className="content-row">
            <div className="content-row-header">
                <h2 className="content-row-title">{title}</h2>
                <div className="content-row-nav">
                    <button
                        className="content-nav-button"
                        onClick={() => scroll('left')}
                        aria-label="Scroll left"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        className="content-nav-button"
                        onClick={() => scroll('right')}
                        aria-label="Scroll right"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="content-row-scroll" ref={scrollRef}>
                <div className="content-row-items">
                    {items.map((item) => {
                        const posterUrl = getImageUrl(item.poster_path, 'w500');
                        const itemTitle = item.title || item.name;

                        return (
                            <div
                                key={item.id}
                                className="content-item"
                                onClick={() => onItemClick?.(item)}
                            >
                                <div className="content-item-poster">
                                    {posterUrl ? (
                                        <img src={posterUrl} alt={itemTitle} loading="lazy" />
                                    ) : (
                                        <div className="content-item-placeholder">
                                            {itemTitle}
                                        </div>
                                    )}
                                </div>
                                <div className="content-item-info">
                                    <h3 className="content-item-title">{itemTitle}</h3>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default ContentRow;

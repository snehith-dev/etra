import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroCarousel from '../components/HeroCarousel';
import ContentRow from '../components/ContentRow';
import {
    getTrending,
    getTrendingMovies,
    getTrendingTV,
    getPopularMovies,
    getTopRatedMovies
} from '../services/tmdb';
import '../styles/AppleTV.css';

function HomeView() {
    const navigate = useNavigate();
    const [heroItems, setHeroItems] = useState([]);
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [trendingTV, setTrendingTV] = useState([]);
    const [popularMovies, setPopularMovies] = useState([]);
    const [topRatedMovies, setTopRatedMovies] = useState([]);

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const [trending, movies, tv, popular, topRated] = await Promise.all([
                    getTrending('all', 'week'),
                    getTrendingMovies(),
                    getTrendingTV(),
                    getPopularMovies(),
                    getTopRatedMovies()
                ]);

                setHeroItems(trending.slice(0, 5));
                setTrendingMovies(movies);
                setTrendingTV(tv);
                setPopularMovies(popular);
                setTopRatedMovies(topRated);
            } catch (error) {
                console.error('Error fetching content:', error);
            }
        };

        fetchContent();
    }, []);

    const handleItemClick = (item) => {
        const mediaType = item.media_type || (item.title ? 'movie' : 'tv');
        navigate(`/detail/${mediaType}/${item.id}`);
    };

    return (
        <div className="appletv-home">
            <div className="view-content">
                <HeroCarousel items={heroItems} />

                <ContentRow
                    title="Trending Movies"
                    items={trendingMovies}
                    onItemClick={handleItemClick}
                />

                <ContentRow
                    title="Trending TV Shows"
                    items={trendingTV}
                    onItemClick={handleItemClick}
                />

                <ContentRow
                    title="Popular Movies"
                    items={popularMovies}
                    onItemClick={handleItemClick}
                />

                <ContentRow
                    title="Top Rated"
                    items={topRatedMovies}
                    onItemClick={handleItemClick}
                />
            </div>
        </div>
    );
}

export default HomeView;

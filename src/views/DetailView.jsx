import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Plus, ChevronLeft, Download, Share2 } from 'lucide-react';
import { getDetails, getCredits, getSimilar, getVideos, getTVSeasonDetails, getImageUrl } from '../services/tmdb';
import ContentRow from '../components/ContentRow';
import VideoPlayer from '../components/VideoPlayer';
import '../styles/DetailView.css';

function DetailView() {
    const { mediaType, id } = useParams();
    const navigate = useNavigate();
    const [details, setDetails] = useState(null);
    const [credits, setCredits] = useState({ cast: [], crew: [] });
    const [similar, setSimilar] = useState([]);
    const [videos, setVideos] = useState([]);
    const [episodes, setEpisodes] = useState([]);
    const [selectedSeason, setSelectedSeason] = useState(1);
    const [loading, setLoading] = useState(true);
    const [showMore, setShowMore] = useState(false);

    // Video Player State
    const [showPlayer, setShowPlayer] = useState(false);
    const [playingEpisode, setPlayingEpisode] = useState(null); // { season, episode } for TV

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [detailsData, creditsData, similarData, videosData] = await Promise.all([
                    getDetails(mediaType, id),
                    getCredits(mediaType, id),
                    getSimilar(mediaType, id),
                    getVideos(mediaType, id)
                ]);

                setDetails(detailsData);
                setCredits(creditsData);
                setSimilar(similarData);
                setVideos(videosData);
            } catch (error) {
                console.error('Error fetching detail data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [mediaType, id]);

    // Fetch episodes for TV shows
    useEffect(() => {
        const fetchEpisodes = async () => {
            if (mediaType === 'tv' && details && details.number_of_seasons) {
                const seasonData = await getTVSeasonDetails(id, selectedSeason);
                if (seasonData && seasonData.episodes) {
                    setEpisodes(seasonData.episodes);
                }
            }
        };

        fetchEpisodes();
    }, [mediaType, id, details, selectedSeason]);

    const handlePlay = () => {
        if (mediaType === 'movie') {
            setShowPlayer(true);
        } else if (mediaType === 'tv') {
            // Default to Season 1, Episode 1 if just clicking play
            setPlayingEpisode({ season: 1, episode: 1 });
            setShowPlayer(true);
        }
    };

    const handleEpisodeClick = (episode) => {
        setPlayingEpisode({ season: selectedSeason, episode: episode.episode_number });
        setShowPlayer(true);
    };

    const handleClosePlayer = () => {
        setShowPlayer(false);
        setPlayingEpisode(null);
    };

    if (loading || !details) {
        return <div className="detail-loading">Loading...</div>;
    }

    const title = details.title || details.name;
    const backdropUrl = getImageUrl(details.backdrop_path, 'original');
    const posterUrl = getImageUrl(details.poster_path, 'original');
    const releaseYear = (details.release_date || details.first_air_date)?.split('-')[0];
    const runtime = details.runtime || details.episode_run_time?.[0];
    const genres = details.genres?.slice(0, 3).map(g => g.name).join(' · ');

    return (
        <div className="detail-view-appletv">
            {showPlayer && (
                <VideoPlayer
                    mediaType={mediaType}
                    id={id}
                    season={playingEpisode?.season}
                    episode={playingEpisode?.episode}
                    onClose={handleClosePlayer}
                />
            )}

            {/* Header Buttons */}
            <div className="detail-header-buttons">
                <button className="detail-header-btn" onClick={() => navigate(-1)}>
                    <ChevronLeft size={28} strokeWidth={2.5} />
                </button>
                <div className="detail-header-right">
                    <button className="detail-header-btn">
                        <Download size={24} />
                    </button>
                    <button className="detail-header-btn">
                        <Share2 size={24} />
                    </button>
                </div>
            </div>

            {/* Hero Poster Section */}
            <div className="detail-hero-appletv">
                <div
                    className="detail-poster-full"
                    style={{ backgroundImage: `url(${posterUrl || backdropUrl})` }}
                >
                    <div className="detail-poster-gradient"></div>
                </div>

                {/* Content Info Overlay */}
                <div className="detail-info-overlay">
                    <h1 className="detail-title-appletv">{title}</h1>

                    <div className="detail-meta-appletv">
                        <span className="detail-meta-item">{mediaType === 'movie' ? 'Movie' : 'TV Show'}</span>
                        {genres && genres.split(' · ').map((genre, i) => (
                            <span key={i} className="detail-meta-item">{genre}</span>
                        ))}
                        <img src="https://developer.apple.com/assets/elements/icons/apple-tv-plus/apple-tv-plus-64x64.png"
                            alt="Apple TV+"
                            className="appletv-logo"
                            style={{ width: '16px', height: '16px', marginLeft: '4px' }} />
                    </div>

                    <div className="detail-buttons-appletv">
                        <button className="detail-btn-play" onClick={handlePlay}>
                            <Play size={20} fill="currentColor" />
                            Play
                        </button>
                        <button className="detail-btn-add">
                            <Plus size={28} strokeWidth={2.5} />
                        </button>
                    </div>

                    {/* Synopsis */}
                    <div className="detail-synopsis">
                        <p className={showMore ? 'expanded' : ''}>
                            {details.overview}
                        </p>
                        {details.overview && details.overview.length > 150 && (
                            <button className="detail-more-btn" onClick={() => setShowMore(!showMore)}>
                                {showMore ? 'LESS' : 'MORE'}
                            </button>
                        )}
                    </div>

                    {/* Additional Info */}
                    <div className="detail-additional-info">
                        <span>{releaseYear}</span>
                        {runtime && <span>{Math.floor(runtime / 60)} hr {runtime % 60} min</span>}
                        {details.vote_average > 0 && (
                            <span className="detail-rating-badge">
                                {details.content_ratings?.results?.[0]?.rating || 'U/A 16+'}
                            </span>
                        )}
                        <span className="detail-quality-badge">4K</span>
                        <span className="detail-audio-badge">Dolby Vision</span>
                        <span className="detail-audio-badge">Dolby Atmos</span>
                        <span className="detail-cc-badge">CC</span>
                        <span className="detail-sdh-badge">SDH</span>
                        {details.original_language !== 'en' && (
                            <span className="detail-ad-badge">AD</span>
                        )}
                    </div>
                </div>
            </div>

            {/* Trailers Section */}
            {videos && videos.length > 0 && (
                <div className="detail-section-appletv">
                    <h2 className="detail-section-title-appletv">
                        Trailers <ChevronLeft size={20} style={{ transform: 'rotate(180deg)' }} />
                    </h2>
                    <div className="detail-trailers-scroll">
                        {videos.filter(v => v.type === 'Trailer' || v.type === 'Teaser').slice(0, 5).map((video) => (
                            <a
                                key={video.id}
                                href={`https://www.youtube.com/watch?v=${video.key}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="detail-trailer-card"
                            >
                                <div className="detail-trailer-thumb">
                                    <img
                                        src={`https://img.youtube.com/vi/${video.key}/hqdefault.jpg`}
                                        alt={video.name}
                                        loading="lazy"
                                    />
                                </div>
                                <h3 className="detail-trailer-title">{video.name}</h3>
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* Episodes Section - Only for TV Shows */}
            {mediaType === 'tv' && episodes && episodes.length > 0 && (
                <div className="detail-section-appletv">
                    <div className="detail-episodes-header">
                        <h2 className="detail-section-title-appletv">Episodes</h2>
                        {details.number_of_seasons > 1 && (
                            <select
                                className="detail-season-selector"
                                value={selectedSeason}
                                onChange={(e) => setSelectedSeason(Number(e.target.value))}
                            >
                                {Array.from({ length: details.number_of_seasons }, (_, i) => i + 1).map(season => (
                                    <option key={season} value={season}>
                                        Season {season}
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>
                    <div className="detail-episodes-grid">
                        {episodes.map((episode) => {
                            const episodeImageUrl = getImageUrl(episode.still_path, 'w300');
                            return (
                                <div
                                    key={episode.id}
                                    className="detail-episode-card"
                                    onClick={() => handleEpisodeClick(episode)}
                                >
                                    <div className="detail-episode-thumb">
                                        {episodeImageUrl ? (
                                            <img src={episodeImageUrl} alt={episode.name} loading="lazy" />
                                        ) : (
                                            <div className="detail-episode-placeholder">
                                                {episode.episode_number}
                                            </div>
                                        )}
                                        <div className="detail-episode-number">
                                            {episode.episode_number}
                                        </div>
                                    </div>
                                    <div className="detail-episode-info">
                                        <h3 className="detail-episode-title">{episode.name}</h3>
                                        <p className="detail-episode-meta">
                                            {episode.runtime && `${episode.runtime} min`}
                                            {episode.air_date && ` • ${new Date(episode.air_date).getFullYear()}`}
                                        </p>
                                        <p className="detail-episode-overview">
                                            {episode.overview || 'No description available.'}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Cast Section */}
            {credits.cast && credits.cast.length > 0 && (
                <div className="detail-section-appletv">
                    <h2 className="detail-section-title-appletv">
                        Cast <ChevronLeft size={20} style={{ transform: 'rotate(180deg)' }} />
                    </h2>
                    <div className="detail-cast-scroll-appletv">
                        {credits.cast.slice(0, 10).map((person) => {
                            const profileUrl = getImageUrl(person.profile_path, 'w185');
                            return (
                                <div key={person.id} className="detail-cast-card-appletv">
                                    <div className="detail-cast-photo-appletv">
                                        {profileUrl ? (
                                            <img src={profileUrl} alt={person.name} loading="lazy" />
                                        ) : (
                                            <div className="detail-cast-placeholder-appletv">{person.name[0]}</div>
                                        )}
                                    </div>
                                    <h3 className="detail-cast-name-appletv">{person.name}</h3>
                                    <p className="detail-cast-character-appletv">{person.character}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Similar Content */}
            {similar && similar.length > 0 && (
                <div className="detail-section-appletv">
                    <ContentRow
                        title="More Like This"
                        items={similar}
                        onItemClick={(item) => {
                            const type = item.media_type || mediaType;
                            navigate(`/detail/${type}/${item.id}`);
                        }}
                    />
                </div>
            )}
        </div>
    );
}

export default DetailView;

import axios from 'axios';

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || 'demo';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

const tmdbApi = axios.create({
    baseURL: TMDB_BASE_URL,
    params: {
        api_key: TMDB_API_KEY,
    },
});

// Helper to get image URL
export const getImageUrl = (path, size = 'original') => {
    if (!path) return null;
    return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

// Get trending content (movies and TV shows)
export const getTrending = async (mediaType = 'all', timeWindow = 'week') => {
    try {
        const response = await tmdbApi.get(`/trending/${mediaType}/${timeWindow}`);
        return response.data.results;
    } catch (error) {
        console.error('Error fetching trending:', error);
        return [];
    }
};

// Get trending movies
export const getTrendingMovies = async () => {
    try {
        const response = await tmdbApi.get('/trending/movie/week');
        return response.data.results;
    } catch (error) {
        console.error('Error fetching trending movies:', error);
        return [];
    }
};

// Get trending TV shows
export const getTrendingTV = async () => {
    try {
        const response = await tmdbApi.get('/trending/tv/week');
        return response.data.results;
    } catch (error) {
        console.error('Error fetching trending TV:', error);
        return [];
    }
};

// Get popular movies
export const getPopularMovies = async () => {
    try {
        const response = await tmdbApi.get('/movie/popular');
        return response.data.results;
    } catch (error) {
        console.error('Error fetching popular movies:', error);
        return [];
    }
};

// Get popular TV shows
export const getPopularTV = async () => {
    try {
        const response = await tmdbApi.get('/tv/popular');
        return response.data.results;
    } catch (error) {
        console.error('Error fetching popular TV:', error);
        return [];
    }
};

// Get top rated movies
export const getTopRatedMovies = async () => {
    try {
        const response = await tmdbApi.get('/movie/top_rated');
        return response.data.results;
    } catch (error) {
        console.error('Error fetching top rated movies:', error);
        return [];
    }
};

// Get top rated TV shows
export const getTopRatedTV = async () => {
    try {
        const response = await tmdbApi.get('/tv/top_rated');
        return response.data.results;
    } catch (error) {
        console.error('Error fetching top rated TV:', error);
        return [];
    }
};

// Get movie/TV details
export const getDetails = async (mediaType, id) => {
    try {
        const response = await tmdbApi.get(`/${mediaType}/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching details:', error);
        return null;
    }
};

// Get movie details
export const getMovieDetails = async (id) => {
    try {
        const response = await tmdbApi.get(`/movie/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching movie details:', error);
        return null;
    }
};

// Get TV show details
export const getTVDetails = async (id) => {
    try {
        const response = await tmdbApi.get(`/tv/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching TV details:', error);
        return null;
    }
};

// Get credits (cast and crew)
export const getCredits = async (mediaType, id) => {
    try {
        const response = await tmdbApi.get(`/${mediaType}/${id}/credits`);
        return response.data;
    } catch (error) {
        console.error('Error fetching credits:', error);
        return { cast: [], crew: [] };
    }
};

// Get similar content
export const getSimilar = async (mediaType, id) => {
    try {
        const response = await tmdbApi.get(`/${mediaType}/${id}/similar`);
        return response.data.results;
    } catch (error) {
        console.error('Error fetching similar content:', error);
        return [];
    }
};

// Get videos (trailers, teasers)
export const getVideos = async (mediaType, id) => {
    try {
        const response = await tmdbApi.get(`/${mediaType}/${id}/videos`);
        return response.data.results;
    } catch (error) {
        console.error('Error fetching videos:', error);
        return [];
    }
};

// Get TV season details with episodes
export const getTVSeasonDetails = async (tvId, seasonNumber) => {
    try {
        const response = await tmdbApi.get(`/tv/${tvId}/season/${seasonNumber}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching season details:', error);
        return null;
    }
};

export default tmdbApi;

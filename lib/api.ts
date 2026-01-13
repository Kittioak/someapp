
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export interface Movie {
    id: number;
    title: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    release_date: string;
    overview: string;
}

const MOCK_MOVIES: Movie[] = [
    {
        id: 1,
        title: "Inception",
        poster_path: "/mock/inception.jpg", // These will need to be handled if they don't exist, or just use external placeholders if possible, but for now we might fail gracefully or use a placeholder color
        backdrop_path: null,
        vote_average: 8.8,
        release_date: "2010-07-15",
        overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious."
    },
    {
        id: 2,
        title: "The Dark Knight",
        poster_path: null,
        backdrop_path: null,
        vote_average: 9.0,
        release_date: "2008-07-16",
        overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker."
    },
    {
        id: 3,
        title: "Interstellar",
        poster_path: null,
        backdrop_path: null,
        vote_average: 8.6,
        release_date: "2014-11-05",
        overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage."
    },
    {
        id: 4,
        title: "Avatar",
        poster_path: null,
        backdrop_path: null,
        vote_average: 7.5,
        release_date: "2009-12-15",
        overview: "In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between following orders and protecting an alien civilization."
    },
    {
        id: 5,
        title: "The Avengers",
        poster_path: null,
        backdrop_path: null,
        vote_average: 7.7,
        release_date: "2012-04-25",
        overview: "When an unexpected enemy emerges and threatens global safety and security, Nick Fury, director of the international peacekeeping agency known as S.H.I.E.L.D., finds himself in need of a team to pull the world back from the brink of disaster. Spanning the globe, a daring recruitment effort begins!"
    }
];

export async function getPopularMovies(): Promise<Movie[]> {
    if (!API_KEY) {
        console.warn("No API Key found, returning mock data.");
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return MOCK_MOVIES;
    }

    try {
        const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`, {
            next: { revalidate: 3600 }
        });

        if (!res.ok) {
            throw new Error('Failed to fetch data');
        }

        const data = await res.json();
        return data.results;
    } catch (error) {
        console.error("Error fetching movies:", error);
        return MOCK_MOVIES;
    }
}

export async function searchMovies(query: string): Promise<Movie[]> {
    if (!API_KEY) {
        console.warn("No API Key found, performing mock search.");
        await new Promise(resolve => setTimeout(resolve, 300));
        return MOCK_MOVIES.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
    }

    try {
        const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1`);

        if (!res.ok) {
            throw new Error('Failed to fetch data');
        }

        const data = await res.json();
        return data.results;
    } catch (error) {
        console.error("Error fetching movies:", error);
        return [];
    }
}

export function getImageUrl(path: string | null, size: 'w500' | 'original' = 'w500'): string {
    if (!path) return 'https://placehold.co/500x750?text=No+Image'; // Fallback image
    if (path.startsWith('/mock')) return `https://placehold.co/500x750?text=${path.split('/').pop()}`; // Handle mock paths
    return `https://image.tmdb.org/t/p/${size}${path}`;
}

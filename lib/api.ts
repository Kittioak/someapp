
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

export async function getPopularMovies(): Promise<Movie[]> {
    const key = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    console.log(`[Debug] API Key check: ${key ? 'Present' : 'Missing'}, Type: ${typeof key}, Length: ${key?.length}`);

    if (!key) {
        console.error("No API Key found. Please add NEXT_PUBLIC_TMDB_API_KEY to .env.local");
        return [];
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
        return [];
    }
}

export async function searchMovies(query: string): Promise<Movie[]> {
    if (!API_KEY) {
        console.error("No API Key found. Please add NEXT_PUBLIC_TMDB_API_KEY to .env.local");
        return [];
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
    if (!path) return 'https://placehold.co/500x750?text=No+Image';
    return `https://image.tmdb.org/t/p/${size}${path}`;
}

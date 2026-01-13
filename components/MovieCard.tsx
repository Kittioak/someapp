import Image from 'next/image';
import { Movie, getImageUrl } from '@/lib/api';

interface MovieCardProps {
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
    const imageUrl = getImageUrl(movie.poster_path, 'w500');
    const isMock = imageUrl.includes('placehold.co');

    return (
        <div className="group relative overflow-hidden rounded-xl bg-zinc-900 transition-all hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20">
            <div className="aspect-[2/3] w-full overflow-hidden bg-zinc-800 relative">
                <Image
                    src={imageUrl}
                    alt={movie.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    unoptimized={isMock}
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

            <div className="absolute bottom-0 left-0 w-full p-4">
                <h3 className="text-lg font-bold text-white line-clamp-1">{movie.title}</h3>
                <div className="flex items-center justify-between mt-1">
                    <span className="text-sm text-zinc-300">
                        {new Date(movie.release_date).getFullYear()}
                    </span>
                    <div className="flex items-center gap-1">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm font-medium text-white">{movie.vote_average.toFixed(1)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

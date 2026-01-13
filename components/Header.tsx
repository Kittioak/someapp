import Link from 'next/link';
import { FormEvent } from 'react';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md supports-[backdrop-filter]:bg-black/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                        MovieBase
                    </span>
                </Link>
                <div className="flex items-center gap-4">
                    {/* Simple search placeholder link for now, could be a real input later */}
                    <button className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                        Sign In
                    </button>
                </div>
            </div>
        </header>
    );
}

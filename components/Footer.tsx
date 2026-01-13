export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black py-8 mt-auto">
            <div className="container mx-auto px-4 text-center">
                <p className="text-zinc-500 text-sm">
                    &copy; {new Date().getFullYear()} MovieBase. All rights reserved.
                </p>
                <p className="text-zinc-600 text-xs mt-2">
                    This project uses the TMDb API but is not endorsed or certified by TMDb.
                </p>
            </div>
        </footer>
    );
}


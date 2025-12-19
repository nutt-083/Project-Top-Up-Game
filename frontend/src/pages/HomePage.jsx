import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import GameCard from "../components/GameCard";
import { Search } from "lucide-react";

import animeCover from "../assets/games/anime_cover.png";
import fantasyCover from "../assets/games/fantasy_cover.png";
import wuxiaCover from "../assets/games/wuxia_cover.png";
import cuteCover from "../assets/games/cute_cover.png";
import scifiCover from "../assets/games/scifi_cover.png";
import bleachCover from "../assets/games/bleach.png";
import lordnineCover from "../assets/games/lordnine.png";
import swordOfJusticeCover from "../assets/games/sword_of_justice.png";
import raven2Cover from "../assets/games/raven2.png";
import ragnarokCover from "../assets/games/ragnarok.png";
import loveAndDeepspaceCover from "../assets/games/love_and_deepspace.png";
import muNewDawnCover from "../assets/games/mu_new_dawn.png";
import sevenKnightsCover from "../assets/games/seven_knights.png";
import ghostSoulMCover from "../assets/games/ghost_soul_m.png";
import happyHogCover from "../assets/games/happy_hog.png";

export default function HomePage() {
    const [games, setGames] = useState([]);

    useEffect(() => {
        // Mock data
        setGames([
            { id: 1, name: "Bleach: Soul Resonance", image: bleachCover },
            { id: 2, name: "Where Winds Meet", image: wuxiaCover },
            { id: 3, name: "Sword of Justice", image: swordOfJusticeCover },
            { id: 4, name: "LORDNINE", image: lordnineCover },
            { id: 5, name: "แฮปปี้คนเลี้ยงหมู", image: happyHogCover },
            { id: 6, name: "Legend of YMIR", image: fantasyCover },
            { id: 7, name: "RAVEN2", image: raven2Cover },
            { id: 8, name: "Ragnarok Twilight", image: ragnarokCover },
            { id: 9, name: "Love and Deepspace", image: loveAndDeepspaceCover },
            { id: 10, name: "MU New Dawn", image: muNewDawnCover },
            { id: 11, name: "Seven Knights Re:BIRTH", image: sevenKnightsCover },
            { id: 12, name: "Ghost Soul M", image: ghostSoulMCover },
        ]);
    }, []);

    return (
        <div className="min-h-screen bg-[#18181b] pb-20">
            <Header />

            <main className="container mx-auto px-4 pt-8">
                {/* Search Bar */}
                <div className="relative max-w-4xl mx-auto mb-12">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="ค้นหาเกม..."
                            className="w-full bg-white text-black py-4 pl-6 pr-12 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
                    </div>
                </div>

                {/* Games Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8">
                    {games.map(g => <GameCard key={g.id} game={g} />)}
                </div>
            </main>
        </div>
    )
}

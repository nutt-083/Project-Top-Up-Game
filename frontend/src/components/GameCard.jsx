import React from "react";
import { useNavigate } from "react-router-dom";

export default function GameCard({ game }) {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/topup/${game.id}`)}
            className="group cursor-pointer flex flex-col items-center gap-2"
        >
            <div className="relative w-full aspect-square overflow-hidden rounded-3xl border-2 border-transparent group-hover:border-[#D4AF37] transition-all duration-300">
                <img
                    src={game.image || "https://placehold.co/400x400/202020/FFF?text=GAME"}
                    alt={game.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <h3 className="text-sm font-medium text-gray-300 group-hover:text-white text-center mt-1">{game.name}</h3>
        </div>
    );
}

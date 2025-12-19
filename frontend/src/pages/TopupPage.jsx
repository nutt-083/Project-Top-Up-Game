import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { ShoppingCart, CheckCircle, X, QrCode } from "lucide-react";
import animeCover from "../assets/games/anime_cover.png";
import fantasyCover from "../assets/games/fantasy_cover.png";
import wuxiaCover from "../assets/games/wuxia_cover.png";
import cuteCover from "../assets/games/cute_cover.png";
import scifiCover from "../assets/games/scifi_cover.png";
import paymentQr from "../assets/payment_qr.png";

export default function TopupPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [userId, setUserId] = useState("");
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [game, setGame] = useState(null);
    const [slipImage, setSlipImage] = useState(null);

    // Mock packages
    const packages = [
        { id: 1, coins: 100, price: 50, bonus: 0 },
        { id: 2, coins: 300, price: 120, bonus: 30 },
        { id: 3, coins: 500, price: 200, bonus: 50 },
        { id: 4, coins: 1000, price: 400, bonus: 150 },
        { id: 5, coins: 2000, price: 750, bonus: 300 },
        { id: 6, coins: 5000, price: 1800, bonus: 1000 },
    ];

    useEffect(() => {
        // Mock fetching game details based on ID
        // In a real app, fetch from API
        const games = [
            { id: 1, name: "Bleach: Soul Resonance", image: animeCover },
            { id: 2, name: "Where Winds Meet", image: wuxiaCover },
            { id: 3, name: "Sword of Justice", image: wuxiaCover },
            { id: 4, name: "LORDNINE", image: fantasyCover },
            { id: 5, name: "แฮปปี้คนเลี้ยงหมู", image: cuteCover },
            { id: 6, name: "Legend of YMIR", image: fantasyCover },
            { id: 7, name: "RAVEN2", image: fantasyCover },
            { id: 8, name: "Ragnarok Twilight", image: animeCover },
            { id: 9, name: "Love and Deepspace", image: scifiCover },
            { id: 10, name: "MU New Dawn", image: fantasyCover },
            { id: 11, name: "Seven Knights Re:BIRTH", image: animeCover },
            { id: 12, name: "Ghost Soul M", image: wuxiaCover },
        ];
        const foundGame = games.find(g => g.id === parseInt(id));
        if (foundGame) {
            setGame(foundGame);
        }
    }, [id]);

    const handlePayment = () => {
        if (userId && selectedPackage) {
            setShowModal(true);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setSlipImage(e.target.files[0]);
        }
    };

    if (!game) return <div className="text-white text-center mt-20">Loading...</div>;

    return (
        <div className="min-h-screen bg-[#18181b] pb-20">
            <Header />

            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Game Header */}
                <div className="bg-[#D4AF37] rounded-t-xl p-6 flex items-center gap-6">
                    <img src={game.image} alt={game.name} className="w-24 h-24 rounded-xl object-cover shadow-lg" />
                    <div>
                        <h1 className="text-3xl font-bold text-black">{game.name}</h1>
                        <p className="text-black/80 mt-1">เติมเพชร {game.name} ราคาถูก ได้เพชรทันที</p>
                    </div>
                </div>

                <div className="bg-[#1f2937] p-6 rounded-b-xl shadow-xl space-y-8">
                    {/* User ID Input */}
                    <div className="space-y-3">
                        <label className="text-[#D4AF37] font-bold text-xl block">กรอก User ID ของคุณ</label>
                        <input
                            type="text"
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            placeholder="ใส่ User ID ที่นี่..."
                            className="w-full bg-[#2a3545] text-white border border-gray-600 rounded-lg p-4 focus:outline-none focus:border-[#D4AF37] transition-colors"
                        />
                    </div>

                    {/* Package Selection */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 justify-center">
                            <span className="text-[#D4AF37] text-2xl">🎁</span>
                            <h2 className="text-[#D4AF37] font-bold text-xl text-center">เลือกแพ็คเกจที่คุณต้องการ</h2>
                            <span className="text-[#D4AF37] text-2xl">🎁</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {packages.map(pkg => (
                                <button
                                    key={pkg.id}
                                    onClick={() => setSelectedPackage(pkg)}
                                    className={`relative p-6 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2
                                        ${selectedPackage?.id === pkg.id
                                            ? "border-[#D4AF37] bg-[#2a3545]"
                                            : "border-gray-700 bg-[#1f2937] hover:border-gray-500"}`}
                                >
                                    <span className="text-white text-lg font-medium">{pkg.coins} เหรียญ</span>
                                    <span className="text-gray-300">{pkg.price} บาท</span>
                                    {pkg.bonus > 0 && (
                                        <span className="bg-[#D4AF37] text-black text-xs font-bold px-2 py-1 rounded-full">
                                            +{pkg.bonus} เหรียญ
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Payment Button */}
                    <button
                        onClick={handlePayment}
                        disabled={!userId || !selectedPackage}
                        className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all
                            ${userId && selectedPackage
                                ? "bg-[#D4AF37] text-black hover:bg-[#b5952f]"
                                : "bg-gray-600 text-gray-400 cursor-not-allowed"}`}
                    >
                        <ShoppingCart size={24} />
                        ชำระเงิน
                    </button>
                </div>
            </div>

            {/* Payment Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                    <div className="bg-[#1f2937] rounded-xl max-w-sm w-full overflow-hidden shadow-2xl border border-[#D4AF37]">
                        <div className="bg-[#D4AF37] p-3 flex justify-between items-center">
                            <h3 className="text-black font-bold text-lg">ชำระเงิน</h3>
                            <button onClick={() => setShowModal(false)} className="text-black hover:bg-black/10 rounded-full p-1">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-4 flex flex-col items-center space-y-4">
                            <div className="bg-white p-2 rounded-lg">
                                <img src={paymentQr} alt="Payment QR" className="w-40 h-40 object-contain" />
                            </div>

                            <div className="w-full space-y-1 text-sm">
                                <div className="flex justify-between text-gray-400">
                                    <span>ยอดชำระ</span>
                                    <span>{selectedPackage?.price} บาท</span>
                                </div>
                                <div className="flex justify-between text-gray-400">
                                    <span>ค่าธรรมเนียม</span>
                                    <span className="text-green-500">ฟรี</span>
                                </div>
                                <div className="border-t border-gray-600 pt-2 flex justify-between text-[#D4AF37] font-bold text-lg">
                                    <span>รวมทั้งหมด</span>
                                    <span>{selectedPackage?.price} บาท</span>
                                </div>
                            </div>

                            <div className="w-full space-y-2">
                                <label className="text-sm text-gray-400">แนบสลิปการโอนเงิน:</label>
                                <div className="flex items-center gap-3">
                                    <label
                                        htmlFor="slip-upload"
                                        className="cursor-pointer bg-[#D4AF37] text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-[#b5952f] transition"
                                    >
                                        เลือกรูปภาพ
                                    </label>
                                    <span className="text-sm text-gray-400 truncate max-w-[150px]">
                                        {slipImage ? slipImage.name : ""}
                                    </span>
                                    <input
                                        id="slip-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />
                                </div>
                            </div>

                            <div className="bg-[#2a3545] p-3 rounded-lg w-full text-xs text-gray-400 space-y-1">
                                <p className="font-bold text-[#D4AF37]">คำแนะนำ:</p>
                                <p>1. เปิดแอปธนาคาร</p>
                                <p>2. สแกน QR เพื่อจ่ายเงิน</p>
                                <p>3. แนบสลิปการโอนเงิน</p>
                                <p>4. กดปุ่ม "ชำระเงินแล้ว"</p>
                            </div>

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    navigate("/");
                                }}
                                className="w-full bg-[#D4AF37] text-black py-3 rounded-lg font-bold hover:bg-[#b5952f] flex items-center justify-center gap-2"
                            >
                                <CheckCircle size={20} />
                                ชำระเงินแล้ว
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Check, X, ChevronsUp, Bitcoin, TrendingUp, DollarSign } from "lucide-react";

interface CardProps {
    id: number;
    question: string;
    icon: React.ReactNode;
    category: string;
    onSwipe: (direction: "left" | "right" | "up") => void;
}

const Card = ({ id, question, icon, category, onSwipe }: CardProps) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-25, 25]);
    const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);

    // Color overlays based on swipe direction
    const rightOpacity = useTransform(x, [0, 150], [0, 1]);
    const leftOpacity = useTransform(x, [0, -150], [0, 1]);
    const upOpacity = useTransform(y, [0, -150], [0, 1]);

    const handleDragEnd = (event: any, info: any) => {
        if (info.offset.x > 100) {
            onSwipe("right");
        } else if (info.offset.x < -100) {
            onSwipe("left");
        } else if (info.offset.y < -100) {
            onSwipe("up");
        }
    };

    return (
        <motion.div
            style={{ x, y, rotate, opacity }}
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            onDragEnd={handleDragEnd}
            className="absolute top-0 w-full max-w-xs h-96 bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl flex flex-col items-center justify-between p-6 cursor-grab active:cursor-grabbing overflow-hidden"
            whileHover={{ scale: 1.02 }}
        >
            {/* Visual Feedback Overlays */}
            <motion.div style={{ opacity: rightOpacity }} className="absolute inset-0 bg-green-500/20 z-10 pointer-events-none flex items-center justify-center">
                <Check size={80} className="text-green-500 font-bold" />
            </motion.div>
            <motion.div style={{ opacity: leftOpacity }} className="absolute inset-0 bg-red-500/20 z-10 pointer-events-none flex items-center justify-center">
                <X size={80} className="text-red-500 font-bold" />
            </motion.div>
            <motion.div style={{ opacity: upOpacity }} className="absolute inset-0 bg-blue-500/20 z-10 pointer-events-none flex items-center justify-center">
                <ChevronsUp size={80} className="text-blue-500 font-bold" />
            </motion.div>

            <div className="w-full flex justify-between items-center text-xs font-bold tracking-widest text-zinc-500 uppercase">
                <span>{category}</span>
                <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
                <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center text-white ring-1 ring-white/10">
                    {icon}
                </div>
                <h3 className="text-2xl font-bold leading-tight text-white px-2">
                    {question}
                </h3>
            </div>

            <div className="w-full grid grid-cols-2 gap-4 mt-4">
                <div className="text-left">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Yes Pool</p>
                    <p className="text-green-400 font-mono font-bold">82%</p>
                </div>
                <div className="text-right">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Volume</p>
                    <p className="text-zinc-300 font-mono font-bold">$1.2M</p>
                </div>
            </div>
        </motion.div>
    );
};

export default function SwipeDemo() {
    const [cards, setCards] = useState([
        { id: 1, question: "Will BTC hit $100k by Jan 2026?", icon: <Bitcoin size={40} />, category: "Crypto" },
        { id: 2, question: "Will Fed cut rates in Q1?", icon: <DollarSign size={40} />, category: "Macro" },
        { id: 3, question: "Solana > $500 this cycle?", icon: <TrendingUp size={40} className="text-solana-green" />, category: "Crypto" },
        { id: 4, question: "GTA 6 releases in 2025?", icon: <span className="text-2xl font-bold">VI</span>, category: "Gaming" },
    ]);

    const removeCard = (id: number) => {
        setCards((prev) => {
            const newCards = [...prev];
            if (newCards.length <= 1) {
                // Reset for infinite loop feel
                return [
                    { id: 5, question: "Will BTC hit $150k?", icon: <Bitcoin size={40} />, category: "Crypto" },
                    { id: 6, question: "Will ETH flip BTC?", icon: <TrendingUp size={40} />, category: "Crypto" },
                    { id: 1, question: "Will BTC hit $100k by Jan 2026?", icon: <Bitcoin size={40} />, category: "Crypto" },
                    { id: 2, question: "Will Fed cut rates in Q1?", icon: <DollarSign size={40} />, category: "Macro" },
                    { id: 3, question: "Solana > $500 this cycle?", icon: <TrendingUp size={40} className="text-solana-green" />, category: "Crypto" },
                    { id: 4, question: "GTA 6 releases in 2025?", icon: <span className="text-2xl font-bold">VI</span>, category: "Gaming" },
                ]
            }
            return newCards.slice(1);
        });
    };

    return (
        <div className="relative w-full max-w-xs h-96 perspective-1000 mx-auto">
            <div className="absolute inset-0 bg-solana-purple/20 blur-3xl -z-10 rounded-full opacity-50 animate-pulse" />
            <AnimatePresence>
                {cards.map((card, index) => (
                    <div key={card.id} className={index === 0 ? "z-10" : "z-0"}>
                        <Card
                            key={card.id}
                            {...card}
                            onSwipe={(dir) => {
                                console.log(dir);
                                removeCard(card.id);
                            }}
                        />
                    </div>
                )).reverse()}
            </AnimatePresence>

            {/* Fake UI below */}
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex gap-4">
                <button className="p-4 rounded-full bg-zinc-900 border border-zinc-700 text-red-500 hover:scale-110 transition-transform">
                    <X size={24} />
                </button>
                <button className="p-4 rounded-full bg-zinc-900 border border-zinc-700 text-blue-500 hover:scale-110 transition-transform">
                    <ChevronsUp size={24} />
                </button>
                <button className="p-4 rounded-full bg-zinc-900 border border-zinc-700 text-green-500 hover:scale-110 transition-transform">
                    <Check size={24} />
                </button>
            </div>
        </div>
    );
}

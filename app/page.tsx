"use client";

import SwipeDemo from "./components/SwipeDemo"; // Ensure this path is correct based on your file structure
import { Zap, Layers, Wallet, Twitter, Send, CheckCircle2, ArrowRight } from "lucide-react"; // Ensure these icons are available
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState } from "react";

const features = [
  {
    icon: <Layers className="w-6 h-6 text-solana-purple" />,
    title: "Aggregated Liquidity",
    description: "Access deep liquidity from top Solana prediction markets like Melle, Treppa and Drift."
  },
  {
    icon: <Wallet className="w-6 h-6 text-solana-green" />,
    title: "Zero Friction",
    description: "Connect Phantom or Solflare instantly. No deposits, no signups, just swap."
  },
  {
    icon: <Zap className="w-6 h-6 text-solana-blue" />,
    title: "Solana Speed",
    description: "Trades settle in 400ms. No gas wars, just pure speed."
  }
];

export default function Home() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setJoined(true);
      // Here you would typically send the email to your backend
      console.log("Joined waitlist:", email);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-solana-green/30 selection:text-solana-green overflow-hidden font-sans">

      {/* Refined Background - minimal, premium, no "AI noise" */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Subtle primary glow */}
        <motion.div
          style={{ opacity }}
          className="absolute top-[-20%] right-[-5%] w-[600px] h-[600px] bg-solana-purple/10 blur-[180px] rounded-full mix-blend-screen"
        />
        {/* Secondary accent glow */}
        <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] bg-solana-green/5 blur-[160px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Navigation */}
        <header className="flex items-center justify-between py-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-solana-purple/80 to-solana-green/80 flex items-center justify-center backdrop-blur-md border border-white/10 shadow-[0_0_15px_rgba(153,69,255,0.3)]">
              <span className="font-bold text-white text-lg tracking-tight">OS</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-white/90">OneSwipe</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#how-it-works" className="hover:text-white transition-colors duration-300">How it Works</a>
            <a href="#features" className="hover:text-white transition-colors duration-300">Features</a>
            <a href="#community" className="hover:text-white transition-colors duration-300">Community</a>
          </nav>
          <a href="#waitlist" className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium text-sm transition-all duration-300 backdrop-blur-md">
            Join Beta
          </a>
        </header>

        {/* Hero Section */}
        <section className="pt-16 pb-24 lg:pt-32 lg:pb-40 grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-solana-green backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-solana-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-solana-green"></span>
              </span>
              Coming Soon to Solana
            </motion.div>

            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.7 }}
                className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1] text-white"
              >
                Predict. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-solana-green via-solana-blue to-solana-purple animate-aurora background-size-200">Swipe. Win.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="text-lg sm:text-xl text-zinc-400 max-w-lg leading-relaxed font-light"
              >
                The deepest prediction markets on Solana, aggregated into one addictive feed.
                <span className="text-zinc-200 font-medium"> No complexity. Just swipe right to long.</span>
              </motion.p>
            </div>

            <motion.div
              id="waitlist"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              {!joined ? (
                <form onSubmit={handleJoin} className="group relative flex w-full max-w-sm items-center">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-solana-purple to-solana-green rounded-xl blur opacity-20 group-hover:opacity-60 transition duration-1000"></div>
                  <div className="relative flex w-full">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="solana@chad.com"
                      className="w-full h-14 bg-[#0A0A0A] border border-white/10 rounded-l-xl px-6 text-base text-white focus:outline-none focus:border-white/20 placeholder:text-zinc-600 transition-colors font-medium"
                    />
                    <button type="submit" className="h-14 px-8 rounded-r-xl bg-white text-black font-bold text-sm tracking-wide hover:bg-zinc-200 transition-colors whitespace-nowrap flex items-center gap-2">
                      JOIN
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex w-full h-14 max-w-sm items-center justify-center gap-3 rounded-xl bg-solana-green/10 border border-solana-green/20 text-solana-green font-medium px-6"
                >
                  <CheckCircle2 size={20} />
                  <span>You're on the list, Chad.</span>
                </motion.div>
              )}
            </motion.div>
          </div>

          <div className="relative flex justify-center lg:justify-end perspective-1000">
            {/* Clean Glow behind the phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[600px] bg-gradient-to-b from-solana-purple/20 to-solana-green/10 blur-[80px] rounded-full -z-10" />
            <SwipeDemo />
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 relative">
          <div className="grid md:grid-cols-3 gap-6 relative z-10">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative p-8 rounded-3xl bg-zinc-900/20 border border-white/5 overflow-hidden hover:bg-zinc-900/40 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-solana-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 w-14 h-14 rounded-2xl bg-black border border-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 shadow-xl ml-1">
                  {feature.icon}
                </div>
                <h3 className="relative z-10 text-xl font-bold mb-3 text-white group-hover:text-solana-green transition-colors">{feature.title}</h3>
                <p className="relative z-10 text-zinc-400 leading-relaxed font-light">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bottom CTA / Community */}
        <section id="community" className="py-32 text-center relative overflow-hidden">
          {/* Decorative line */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <h2 className="text-4xl sm:text-5xl font-bold mb-12 tracking-tight">Join the <span className="text-solana-purple">Cult</span>ure</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="https://x.com/gurshabad90" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 hover:scale-105 transition-all duration-300 font-bold text-lg group">
              <Twitter size={24} className="group-hover:text-[#1DA1F2] transition-colors" />
              <span>Follow Updates</span>
            </a>
            <a href="https://t.me/+4f-ktjD00zpmNzQ1" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 hover:scale-105 transition-all duration-300 font-bold text-lg group">
              <Send size={24} className="group-hover:text-[#229ED9] transition-colors" />
              <span>Join Telegram</span>
            </a>
          </div>
        </section>

        <footer className="py-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-zinc-600 text-sm gap-4">
          <p>&copy; 2026 OneSwipe. Built on Solana.</p>
          <div className="flex gap-6 font-medium">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="https://x.com/gurshabad90" className="hover:text-white transition-colors">Contact</a>
          </div>
        </footer>

      </div>
    </main>
  );
}

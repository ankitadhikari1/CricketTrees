'use client';

import { useState, useMemo } from 'react';
import { Scene } from '@/components/3d/Scene';
import { Search } from '@/components/ui/Search';
import { PlayerStats } from '@/components/ui/PlayerStats';
import { Leaderboard } from '@/components/ui/Leaderboard';
import { Player, realPlayers as mockPlayers, fetchPlayerData } from '@/utils/realData';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Users, Share2, Plus, Loader2, X } from 'lucide-react';

export default function Home() {
  const [selectedPlayer, setSelectedPlayer] = useState<Player>(mockPlayers[0]);
  const [comparisonMode, setComparisonMode] = useState(false);
  const [comparePlayer, setComparePlayer] = useState<Player | null>(null);
  const [showStats, setShowStats] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handlePlayerSelect = async (player: Player) => {
    if (comparisonMode) {
      if (player.id === selectedPlayer.id) return;
      setIsLoading(true);
      const data = await fetchPlayerData(player.name);
      if (data.length > 0) setComparePlayer(data[0]);
      setIsLoading(false);
    } else {
      setIsLoading(true);
      const data = await fetchPlayerData(player.name);
      if (data.length > 0) setSelectedPlayer(data[0]);
      setIsLoading(false);
    }
  };

  const playersToRender = useMemo(() => {
    if (!comparisonMode) return [selectedPlayer];
    return comparePlayer ? [selectedPlayer, comparePlayer] : [selectedPlayer];
  }, [comparisonMode, selectedPlayer, comparePlayer]);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-slate-50">
      {/* 3D Scene - Miniature Diorama */}
      <div className="absolute inset-0 z-0">
        <Scene
          players={playersToRender}
          comparisonMode={comparisonMode && !!comparePlayer}
        />
      </div>

      {/* Elegant Minimalist UI Overlay */}
      <div className="relative z-10 w-full h-full pointer-events-none p-6 flex flex-col justify-between">
        
        {/* Top: Header & Nav */}
        <header className="flex items-start justify-between">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="pointer-events-auto"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center border glass-card border-white/60">
                <div className="w-5 h-5 bg-emerald-500 rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="text-lg font-black tracking-tight text-slate-900">
                  Dot Ball Forest
                </h1>
                <p className="text-[7px] font-black uppercase tracking-[0.2em] opacity-40 text-slate-900">
                  v2.0 • Career Analytics
                </p>
              </div>
            </div>
          </motion.div>

          <nav className="flex items-center gap-1 pointer-events-auto p-1 rounded-xl border glass border-white/60">
            {[
              { icon: LayoutGrid, label: 'Explore', active: !comparisonMode },
              { icon: Users, label: 'Compare', active: comparisonMode },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  if (item.label === 'Compare') {
                    setComparisonMode(!comparisonMode);
                    if (!comparisonMode && !comparePlayer) {
                      const other = mockPlayers.find(p => p.id !== selectedPlayer.id);
                      if (other) setComparePlayer(other);
                    }
                  }
                  if (item.label === 'Explore') setComparisonMode(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-bold text-[10px] ${
                  item.active
                    ? "bg-slate-900 text-white shadow-lg"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <item.icon className="w-3 h-3" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </header>

        {/* Top-Center: Search */}
        <div className="absolute top-[12%] left-1/2 -translate-x-1/2 pointer-events-auto w-full max-w-lg px-6">
          <Search onSelect={handlePlayerSelect} />
          {isLoading && (
            <div className="flex items-center justify-center mt-2 gap-2 text-emerald-500 font-bold text-[8px] uppercase tracking-widest">
              <Loader2 className="w-3 h-3 animate-spin" />
              Cultivating...
            </div>
          )}
        </div>

        {/* Bottom: Floating Dashboards */}
        <div className="flex items-end justify-between">
          {/* Bottom-Left: Stats */}
          <div className="pointer-events-auto flex flex-col gap-3">
            <AnimatePresence mode="wait">
              {showStats && (
                <div className="flex flex-col sm:flex-row gap-3">
                  <PlayerStats player={selectedPlayer} />
                  {comparisonMode && comparePlayer && (
                    <PlayerStats player={comparePlayer} />
                  )}
                </div>
              )}
            </AnimatePresence>
            <button
              onClick={() => setShowStats(!showStats)}
              className="w-fit px-4 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest border glass transition-all text-slate-500 border-white/60 hover:text-slate-900 shadow-lg"
            >
              {showStats ? 'Hide Stats' : 'Show Stats'}
            </button>
          </div>

          {/* Bottom-Right: Leaderboard */}
          <div className="pointer-events-auto">
            <Leaderboard 
              onSelect={handlePlayerSelect} 
              selectedPlayerId={selectedPlayer.id}
              comparePlayerId={comparePlayer?.id}
            />
          </div>
        </div>

      </div>
    </main>
  );
}

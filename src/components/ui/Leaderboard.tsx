'use client';

import { Player, realPlayers as mockPlayers } from '@/utils/realData';
import { Trophy, TrendingUp, Filter, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

interface LeaderboardProps {
  onSelect: (player: Player) => void;
  selectedPlayerId?: string;
  comparePlayerId?: string;
}

export function Leaderboard({ onSelect, selectedPlayerId, comparePlayerId }: LeaderboardProps) {
  const sortedPlayers = [...mockPlayers].sort((a, b) => b.dotBallPercentage - a.dotBallPercentage);

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="relative p-4 rounded-3xl border shadow-2xl w-full max-w-[240px] h-fit overflow-hidden group glass border-white/60"
    >
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-lg bg-amber-50 text-amber-600">
              <Trophy className="w-3 h-3" />
            </div>
            <h3 className="text-xs font-black tracking-tight text-slate-900">
              Elite Forest
            </h3>
          </div>
        </div>

        <div className="space-y-1.5">
          {sortedPlayers.map((player, idx) => {
            const isSelected = selectedPlayerId === player.id;
            const isComparing = comparePlayerId === player.id;
            
            return (
              <motion.button
                key={player.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(player)}
                className={`w-full p-2 rounded-xl flex items-center justify-between transition-all duration-300 relative group/item ${
                  isSelected
                    ? "bg-emerald-500 text-white shadow-lg"
                    : isComparing
                      ? "bg-blue-500 text-white shadow-lg"
                      : "hover:bg-white hover:shadow-md text-slate-700"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className={`w-5 h-5 shrink-0 flex items-center justify-center rounded-md font-black text-[8px] ${
                    isSelected || isComparing
                      ? "bg-white/20 text-white" 
                      : "bg-slate-100 text-slate-400"
                  }`}>
                    {idx === 0 ? <Crown className="w-2.5 h-2.5" /> : idx + 1}
                  </div>
                  <div className={`text-[10px] font-bold tracking-tight truncate ${isSelected || isComparing ? "text-white" : "text-slate-900"}`}>
                    {player.name}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10px] font-black tracking-tight">
                    {player.dotBallPercentage}%
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

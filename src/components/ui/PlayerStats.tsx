'use client';

import { Player } from '@/utils/mockData';
import { TreePine, CircleDot, Database, Trophy, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PlayerStatsProps {
  player: Player;
}

export function PlayerStats({ player }: PlayerStatsProps) {
  const treeCount = player.dotBalls;
  
  const stats = [
    {
      label: 'Dots',
      value: player.dotBalls,
      icon: TreePine,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Eff.',
      value: `${player.dotBallPercentage}%`,
      icon: CircleDot,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
    },
    {
      label: 'Exp.',
      value: player.totalBalls,
      icon: Database,
      color: 'text-amber-500',
      bg: 'bg-amber-50',
    },
    {
      label: 'Rank',
      value: treeCount > 5000 ? 'Master' : 'Seed',
      icon: Trophy,
      color: 'text-purple-500',
      bg: 'bg-purple-50',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative p-4 rounded-3xl border shadow-2xl w-full max-w-[280px] overflow-hidden group glass border-white/60"
    >
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative shrink-0">
            <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-emerald-500/30 bg-slate-100">
              <img 
                src={player.imageUrl} 
                alt={player.name} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${player.name}&background=random`;
                }}
              />
            </div>
            {treeCount > 5000 && (
              <div className="absolute -bottom-1 -right-1 p-0.5 bg-emerald-500 rounded-full text-white shadow-lg border border-white">
                <ShieldCheck className="w-2.5 h-2.5" />
              </div>
            )}
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-black tracking-tight truncate text-slate-900">
              {player.name}
            </h2>
            <span className="text-[8px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">
              {player.role}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-2.5 rounded-xl border transition-all duration-300 group/card bg-white/50 border-black/[0.03] hover:bg-white hover:shadow-lg"
            >
              <div className="flex items-center justify-between mb-1">
                <div className={`p-1 rounded-md ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-3 h-3" />
                </div>
                <span className="text-[7px] font-bold uppercase tracking-widest opacity-40 text-slate-900">
                  {stat.label}
                </span>
              </div>
              <div className="text-sm font-black text-slate-900 tabular-nums">
                {stat.value}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

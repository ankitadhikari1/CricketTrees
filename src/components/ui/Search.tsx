'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import { Search as SearchIcon, X, Command, ArrowUpRight } from 'lucide-react';
import { Player, realPlayers as mockPlayers } from '@/utils/realData';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchProps {
  onSelect: (player: Player) => void;
}

export function Search({ onSelect }: SearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredPlayers = useMemo(() => {
    if (!query) return [];
    return mockPlayers.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const handleSelect = (player: Player) => {
    onSelect(player);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto group">
      <div className="relative flex items-center h-14 px-5 rounded-2xl border transition-all duration-300 shadow-xl glass border-white/60 group-focus-within:border-emerald-500/50 shadow-slate-200/50">
        <SearchIcon className="w-4 h-4 mr-3 transition-colors text-slate-400 group-focus-within:text-emerald-500" />
        
        <input
          type="text"
          className="flex-1 h-full bg-transparent outline-none text-base font-medium placeholder:font-normal text-slate-900 placeholder:text-slate-400"
          placeholder="Search for a cricket legend..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />

        <div className="flex items-center gap-2">
          <AnimatePresence>
            {query && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                onClick={() => setQuery('')}
                className="p-1 rounded-full hover:bg-white/10 transition-colors text-slate-500"
              >
                <X className="w-3 h-3" />
              </motion.button>
            )}
          </AnimatePresence>
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md border text-[9px] font-bold uppercase tracking-widest bg-black/5 border-black/10 text-slate-400">
            <Command className="w-2.5 h-2.5" />
            <span>K</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && filteredPlayers.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="absolute top-full left-0 right-0 mt-3 overflow-hidden rounded-2xl border shadow-2xl z-50 glass border-black/5 shadow-slate-200/50"
          >
            <div className="max-h-[300px] overflow-y-auto p-2">
              {filteredPlayers.map((player) => (
                <button
                  key={player.id}
                  onClick={() => handleSelect(player)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-emerald-50 transition-colors text-left group/item"
                >
                  <div className="w-10 h-10 rounded-lg overflow-hidden border border-black/5 bg-slate-100">
                    <img src={player.imageUrl} alt={player.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-black text-slate-900 group-hover/item:text-emerald-600 transition-colors">
                      {player.name}
                    </h4>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                      {player.role}
                    </p>
                  </div>
                  <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover/item:opacity-100 transition-all text-emerald-500" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

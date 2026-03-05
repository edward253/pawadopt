import React from 'react';
import { Heart, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Pet } from '../types';

interface FavoritesViewProps {
  pets: Pet[];
  onSelectPet: (pet: Pet) => void;
}

export default function FavoritesView({ pets, onSelectPet }: FavoritesViewProps) {
  // Demo: just show first two pets as favorites
  const favoritePets = pets.slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      <header className="p-6 pb-2">
        <h1 className="text-2xl font-bold text-slate-900">我的收藏</h1>
        <p className="text-sm text-slate-500">你关注的毛孩子都在这里</p>
      </header>

      <div className="p-4 flex flex-col gap-4">
        {favoritePets.length > 0 ? (
          favoritePets.map(pet => (
            <motion.div
              key={pet.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectPet(pet)}
              className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex gap-4 cursor-pointer group"
            >
              <div className="size-24 rounded-xl overflow-hidden shrink-0">
                <img src={pet.imageUrl} alt={pet.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-slate-900">{pet.name}</h3>
                    <Heart size={20} className="text-red-500 fill-red-500" />
                  </div>
                  <p className="text-xs text-slate-500 font-medium">{pet.breed} • {pet.age}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-slate-400">
                    <MapPin size={12} />
                    <span className="text-[10px]">{pet.location}</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-black transition-colors" />
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-slate-300">
            <Heart size={64} strokeWidth={1} className="mb-4" />
            <p>还没有收藏任何宠物</p>
          </div>
        )}
      </div>
    </div>
  );
}

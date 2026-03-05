import React from 'react';
import { ArrowLeft, Share2, Heart, ShieldCheck, CheckCircle, HeartPulse, MapPin, MessageCircle, PawPrint } from 'lucide-react';
import { motion } from 'motion/react';
import { Pet } from '../types';

interface DetailViewProps {
  pet: Pet;
  onBack: () => void;
  onAdopt: () => void;
}

export default function DetailView({ pet, onBack, onAdopt }: DetailViewProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      {/* Top Bar */}
      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-20 bg-background-light/80 backdrop-blur-md">
        <button onClick={onBack} className="text-slate-900 size-12 flex items-center justify-center">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-slate-900 text-lg font-bold flex-1 text-center">宠物详情</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="text-slate-900 size-12 flex items-center justify-center">
            <Share2 size={24} />
          </button>
        </div>
      </div>

      {/* Image Carousel */}
      <div className="px-0 sm:px-4 py-3">
        <div className="relative h-96 overflow-hidden rounded-none sm:rounded-xl shadow-lg">
          <img src={pet.imageUrl} alt={pet.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2 text-white">
            <Heart size={24} className="fill-current" />
          </div>
          <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
            <div className="size-2 rounded-full bg-white"></div>
            <div className="size-2 rounded-full bg-white/50"></div>
            <div className="size-2 rounded-full bg-white/50"></div>
            <div className="size-2 rounded-full bg-white/50"></div>
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <div className="p-4">
        <div className="flex gap-4 items-center mb-6">
          <div 
            className="bg-center bg-cover rounded-full h-20 w-20 ring-4 ring-black/5"
            style={{ backgroundImage: `url("${pet.avatarUrl}")` }}
          />
          <div className="flex flex-col justify-center">
            <h1 className="text-slate-900 text-3xl font-extrabold leading-tight">{pet.name}</h1>
            <p className="text-black font-semibold text-lg">{pet.breed}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <StatCard label="年龄" value={pet.age} />
          <StatCard label="性别" value={pet.gender} />
          <StatCard label="体重" value={pet.weight} />
        </div>

        {/* Health Badges */}
        <div className="flex gap-3 mb-8 flex-wrap">
          {pet.isVaccinated && <HealthBadge icon={<ShieldCheck size={18} />} label="已接种疫苗" color="emerald" />}
          {pet.isNeutered && <HealthBadge icon={<CheckCircle size={18} />} label="已绝育" color="emerald" />}
          {pet.isChipped && <HealthBadge icon={<HeartPulse size={18} />} label="已植入芯片" color="blue" />}
        </div>

        {/* Bio */}
        <div className="mb-8">
          <h3 className="text-slate-900 text-xl font-bold mb-3">关于 {pet.name}</h3>
          <p className="text-slate-600 leading-relaxed">
            {pet.description}
          </p>
        </div>

        {/* Personality Card */}
        <div className="flex items-center gap-4 p-4 rounded-xl bg-black/5 border border-black/10 mb-8">
          <div className="h-12 w-12 rounded-full bg-black flex items-center justify-center text-white">
            <PawPrint size={24} />
          </div>
          <div>
            <p className="text-slate-900 font-bold">{pet.tags[0]}</p>
            <p className="text-sm text-slate-500">{pet.tags[1]}</p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase font-bold">所在地</span>
            <span className="text-slate-900 font-semibold flex items-center gap-1">
              <MapPin size={14} className="text-black" />
              {pet.location}
            </span>
          </div>
          <div className="h-12 w-24 rounded-lg overflow-hidden bg-slate-200 flex items-center justify-center opacity-70">
            <span className="text-slate-400 text-xs font-bold">MAP</span>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/90 backdrop-blur-xl border-t border-black/5 z-30">
        <div className="flex gap-3">
          <button className="flex items-center justify-center size-14 rounded-xl border-2 border-black text-black hover:bg-black/5 transition-colors">
            <MessageCircle size={24} />
          </button>
          <button 
            onClick={onAdopt}
            className="flex-1 bg-black hover:bg-black/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-black/30 flex items-center justify-center gap-2"
          >
            <Heart size={20} className="fill-current" />
            立即领养
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-black/5 p-3 rounded-xl text-center">
      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{label}</p>
      <p className="text-slate-900 font-bold">{value}</p>
    </div>
  );
}

function HealthBadge({ icon, label, color }: { icon: React.ReactNode, label: string, color: 'emerald' | 'blue' }) {
  const colors = {
    emerald: 'bg-emerald-100 text-emerald-700',
    blue: 'bg-blue-100 text-blue-700'
  };
  return (
    <div className={`flex h-10 items-center justify-center gap-x-2 rounded-full px-4 ${colors[color]}`}>
      {icon}
      <p className="text-sm font-bold">{label}</p>
    </div>
  );
}

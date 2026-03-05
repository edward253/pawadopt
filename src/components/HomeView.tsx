import React, { useState } from 'react';
import { Search, Bell, PawPrint, Bird, MoreHorizontal, Heart, MapPin, Plus, MessageCircle, User, Home, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Pet } from '../types';

interface HomeViewProps {
  pets: Pet[];
  onSelectPet: (pet: Pet) => void;
  onAddPet: () => void;
}

type Category = 'all' | 'dog' | 'cat' | 'bird' | 'other';

export default function HomeView({ pets, onSelectPet, onAddPet }: HomeViewProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [showNotifications, setShowNotifications] = useState(false);
  const [hasNewNotifications, setHasNewNotifications] = useState(true);

  const filteredPets = activeCategory === 'all'
    ? pets
    : pets.filter(pet => pet.type === activeCategory);

  const categories: { id: Category; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: '全部', icon: <PawPrint size={18} /> },
    { id: 'dog', label: '狗狗', icon: <PawPrint size={18} /> },
    { id: 'cat', label: '猫咪', icon: <PawPrint size={18} /> },
    { id: 'bird', label: '小鸟', icon: <Bird size={18} /> },
    { id: 'other', label: '其他', icon: <MoreHorizontal size={18} /> },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-24 relative">
      {/* Header */}
      <header className="flex items-center p-4 pb-2 justify-between">
        <div className="flex size-12 shrink-0 items-center">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-black"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA1qAdn8OFKb4G4RR4am5DCcs2Nd3Jde8GyqEeHcS_MoiFemYwis6Md14vxC1qrDYzVKgNso0tA7mcPAHgv0K_aJFX1wWZe5DveTvLC27PYrquSVC1r3HKJyyUAjT2ak9IGccd9l9AyCwmW9f-_XUikEytT-v5gX6TD1q2a0Xt5ZifhIPgONO3vvSskAq36UiihEiKz4vHBwVFOfCeVyUkEw2KOTWIe5Ssv1w0IvabVR9kIaoZvD4hiylgGLhDtDzAjKJpZ5koyy9dT")' }}
          />
        </div>
        <div className="flex-1 px-3">
          <p className="text-xs text-slate-500 font-medium">你好, Alex!</p>
          <h2 className="text-slate-900 text-lg font-bold leading-tight tracking-tight">寻找宠物主人</h2>
        </div>
        <div className="flex w-12 items-center justify-end relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setHasNewNotifications(false);
            }}
            className="flex size-10 items-center justify-center rounded-xl bg-white text-slate-900 shadow-sm border border-slate-100 relative"
          >
            <Bell size={20} />
            {hasNewNotifications && (
              <span className="absolute top-2 right-2 size-2.5 bg-red-500 border-2 border-white rounded-full" />
            )}
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowNotifications(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-12 right-0 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden"
                >
                  <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-bold text-sm">通知</h3>
                    <button onClick={() => setShowNotifications(false)}>
                      <X size={16} className="text-slate-400" />
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    <NotificationItem
                      title="新的领养申请"
                      time="10分钟前"
                      content="有人对 Buddy 提交了领养申请。"
                    />
                    <NotificationItem
                      title="系统消息"
                      time="2小时前"
                      content="欢迎来到 PawAdopt！开始寻找你的新伙伴吧。"
                    />
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-3">
        <div className="flex w-full items-center rounded-xl bg-white shadow-sm border border-slate-100 h-12 px-4 gap-3">
          <Search size={20} className="text-slate-400" />
          <input
            className="flex-1 bg-transparent border-none focus:ring-0 text-slate-900 placeholder:text-slate-400 text-base"
            placeholder="搜索品种、年龄或体型"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 p-4 overflow-x-auto no-scrollbar">
        {categories.map(cat => (
          <CategoryItem
            key={cat.id}
            icon={cat.icon}
            label={cat.label}
            active={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)}
          />
        ))}
      </div>

      {/* Featured Pets */}
      <div className="py-4">
        <div className="flex items-center justify-between px-4 mb-4">
          <h2 className="text-slate-900 text-xl font-bold leading-tight tracking-tight">精选宠物</h2>
        </div>
        <div className="flex gap-4 px-4 overflow-x-auto no-scrollbar pb-2">
          {pets.filter(p => p.status).map(pet => (
            <FeaturedCard key={pet.id} pet={pet} onClick={() => onSelectPet(pet)} />
          ))}
        </div>
      </div>

      {/* Nearby Pets */}
      <div className="px-4 py-4 flex-1">
        <h2 className="text-slate-900 text-xl font-bold leading-tight tracking-tight mb-4">您附近可爱的小动物</h2>
        <div className="space-y-4">
          {filteredPets.length > 0 ? (
            filteredPets.map(pet => (
              <PetListItem key={pet.id} pet={pet} onClick={() => onSelectPet(pet)} />
            ))
          ) : (
            <div className="py-12 text-center">
              <PawPrint size={48} className="mx-auto text-slate-200 mb-3" />
              <p className="text-slate-400">暂无该类别的宠物</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function NotificationItem({ title, time, content }: { title: string; time: string; content: string }) {
  return (
    <div className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer">
      <div className="flex justify-between items-start mb-1">
        <h4 className="font-bold text-xs text-slate-900">{title}</h4>
        <span className="text-[10px] text-slate-400">{time}</span>
      </div>
      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{content}</p>
    </div>
  );
}

interface CategoryItemProps {
  key?: string | number;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

function CategoryItem({ icon, label, active = false, onClick }: CategoryItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-xl px-5 shadow-sm transition-all ${active ? 'bg-black text-white' : 'bg-white text-slate-700 border border-slate-100'}`}
    >
      {icon}
      <p className="text-sm font-semibold leading-normal">{label}</p>
    </button>
  );
}

interface FeaturedCardProps {
  key?: string | number;
  pet: Pet;
  onClick: () => void;
}

function FeaturedCard({ pet, onClick }: FeaturedCardProps) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative min-w-[280px] h-[180px] rounded-xl overflow-hidden shadow-lg cursor-pointer"
    >
      <img src={pet.imageUrl} alt={pet.name} className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="absolute bottom-4 left-4 text-white">
        <span className="bg-black px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
          {pet.status === 'new' ? '新入驻' : '最受欢迎'}
        </span>
        <h3 className="text-lg font-bold">{pet.name}, {pet.breed}</h3>
        <p className="text-sm opacity-90">{pet.age} • {pet.location}</p>
      </div>
    </motion.div>
  );
}

interface PetListItemProps {
  key?: string | number;
  pet: Pet;
  onClick: () => void;
}

function PetListItem({ pet, onClick }: PetListItemProps) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="flex gap-4 p-3 bg-white rounded-xl shadow-sm border border-slate-100 cursor-pointer"
    >
      <div className="size-24 shrink-0 rounded-lg overflow-hidden">
        <img src={pet.imageUrl} alt={pet.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div className="flex flex-col justify-between flex-1 py-1">
        <div>
          <div className="flex justify-between items-start">
            <h3 className="text-slate-900 font-bold text-base">{pet.name}, {pet.breed}</h3>
            <Heart size={18} className="text-slate-300" />
          </div>
          <p className="text-slate-500 text-xs font-medium">{pet.breed} • {pet.age}</p>
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          <MapPin size={12} />
          <p className="text-xs">{pet.location}</p>
        </div>
      </div>
    </motion.div>
  );
}

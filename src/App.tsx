/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import HomeView from './components/HomeView';
import DetailView from './components/DetailView';
import FormView from './components/FormView';
import AddPetView from './components/AddPetView';
import FavoritesView from './components/FavoritesView';
import MessagesView from './components/MessagesView';
import ProfileView from './components/ProfileView';
import { Pet, ViewType } from './types';
import { Home, Heart, Plus, MessageCircle, User } from 'lucide-react';
import { useEffect } from 'react';
import { getPets, addPet, submitApplication } from './api';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const data = await getPets();
        setPets(data);
      } catch (error) {
        console.error('Error fetching pets:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPets();
  }, []);

  const handleSelectPet = (pet: Pet) => {
    setSelectedPet(pet);
    setCurrentView('detail');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    window.scrollTo(0, 0);
  };

  const handleGoToForm = () => {
    setCurrentView('form');
    window.scrollTo(0, 0);
  };

  const handleGoToAddPet = () => {
    setCurrentView('addPet');
    window.scrollTo(0, 0);
  };

  const handleSubmitForm = async (formData: any) => {
    try {
      await submitApplication({ ...formData, pet_id: selectedPet?.id });
      alert('申请已提交！我们会尽快联系您。');
      setCurrentView('home');
      window.scrollTo(0, 0);
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('提交失败，请重试。');
    }
  };

  const handleSubmitAddPet = async (petData: any) => {
    try {
      await addPet(petData);
      // Refresh pets list after adding
      const data = await getPets();
      setPets(data);
      alert('宠物信息已发布！');
      setCurrentView('home');
      window.scrollTo(0, 0);
    } catch (error) {
      console.error('Error adding pet:', error);
      alert('发布失败，请重试。');
    }
  };

  const isMainTab = ['home', 'favorites', 'messages', 'profile'].includes(currentView);

  return (
    <div className="max-w-md mx-auto bg-background-light min-h-screen shadow-2xl relative overflow-x-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="flex items-center justify-center min-h-[50vh]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
            </div>
          ) : (
            <>
              {currentView === 'home' && (
                <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <HomeView pets={pets} onSelectPet={handleSelectPet} onAddPet={handleGoToAddPet} />
                </motion.div>
              )}

              {currentView === 'favorites' && (
                <motion.div key="favorites" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <FavoritesView pets={pets} onSelectPet={handleSelectPet} />
                </motion.div>
              )}
            </>
          )}

          {currentView === 'messages' && (
            <motion.div key="messages" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <MessagesView />
            </motion.div>
          )}

          {currentView === 'profile' && (
            <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ProfileView />
            </motion.div>
          )}

          {currentView === 'detail' && selectedPet && (
            <motion.div key="detail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <DetailView pet={selectedPet} onBack={handleBackToHome} onAdopt={handleGoToForm} />
            </motion.div>
          )}

          {currentView === 'form' && (
            <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
              <FormView onBack={() => setCurrentView('detail')} onSubmit={handleSubmitForm} />
            </motion.div>
          )}

          {currentView === 'addPet' && (
            <motion.div key="addPet" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
              <AddPetView onBack={handleBackToHome} onSubmit={handleSubmitAddPet} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Nav - Only show on main tabs */}
      {isMainTab && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto border-t border-slate-100 bg-white/80 backdrop-blur-md px-4 pb-6 pt-3 flex justify-between items-center z-50">
          <NavItem icon={<Home size={24} />} label="首页" active={currentView === 'home'} onClick={() => setCurrentView('home')} />
          <NavItem icon={<Heart size={24} />} label="收藏" active={currentView === 'favorites'} onClick={() => setCurrentView('favorites')} />
          <button
            onClick={handleGoToAddPet}
            className="relative -mt-12 flex h-14 w-14 items-center justify-center rounded-full bg-black text-white shadow-lg shadow-black/30 border-4 border-background-light hover:scale-110 active:scale-95 transition-all"
          >
            <Plus size={30} />
          </button>
          <NavItem icon={<MessageCircle size={24} />} label="消息" active={currentView === 'messages'} onClick={() => setCurrentView('messages')} />
          <NavItem icon={<User size={24} />} label="我的" active={currentView === 'profile'} onClick={() => setCurrentView('profile')} />
        </nav>
      )}
    </div>
  );
}

function NavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-black' : 'text-slate-400'}`}>
      {icon}
      <span className={`text-[10px] ${active ? 'font-bold' : 'font-medium'}`}>{label}</span>
    </button>
  );
}

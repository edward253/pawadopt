import React from 'react';
import { Settings, ChevronRight, FileText, Heart, Shield, HelpCircle, LogOut, PawPrint } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProfileView() {
  const menuItems = [
    { icon: <FileText size={20} />, label: '我的申请', count: 2 },
    { icon: <Heart size={20} />, label: '我的收藏', count: 12 },
    { icon: <PawPrint size={20} />, label: '我的宠物', count: 0 },
    { icon: <Shield size={20} />, label: '实名认证', status: '已认证' },
    { icon: <HelpCircle size={20} />, label: '帮助与反馈' },
    { icon: <Settings size={20} />, label: '设置' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24">
      {/* Profile Header */}
      <div className="bg-white p-8 pb-10 rounded-b-[3rem] shadow-sm border-b border-slate-100">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <div className="size-24 rounded-full overflow-hidden ring-4 ring-black/5">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1qAdn8OFKb4G4RR4am5DCcs2Nd3Jde8GyqEeHcS_MoiFemYwis6Md14vxC1qrDYzVKgNso0tA7mcPAHgv0K_aJFX1wWZe5DveTvLC27PYrquSVC1r3HKJyyUAjT2ak9IGccd9l9AyCwmW9f-_XUikEytT-v5gX6TD1q2a0Xt5ZifhIPgONO3vvSskAq36UiihEiKz4vHBwVFOfCeVyUkEw2KOTWIe5Ssv1w0IvabVR9kIaoZvD4hiylgGLhDtDzAjKJpZ5koyy9dT" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-0 right-0 size-7 bg-black rounded-full border-2 border-white flex items-center justify-center text-white">
              <Settings size={14} />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-1">Alex Wang</h2>
          <p className="text-sm text-slate-500 font-medium">爱狗人士 • 坐标旧金山</p>
          
          <div className="flex gap-8 mt-8 w-full justify-center">
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold text-slate-900">12</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">关注</span>
            </div>
            <div className="w-px h-8 bg-slate-100" />
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold text-slate-900">256</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">积分</span>
            </div>
            <div className="w-px h-8 bg-slate-100" />
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold text-slate-900">3</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">勋章</span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu List */}
      <div className="p-6 flex flex-col gap-3">
        {menuItems.map((item, idx) => (
          <motion.div 
            key={idx}
            whileTap={{ scale: 0.98 }}
            className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border border-slate-50 cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="size-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-black group-hover:text-white transition-colors">
                {item.icon}
              </div>
              <span className="font-bold text-slate-700">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              {item.count !== undefined && (
                <span className="text-xs font-bold text-slate-400">{item.count}</span>
              )}
              {item.status && (
                <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full">{item.status}</span>
              )}
              <ChevronRight size={18} className="text-slate-300" />
            </div>
          </motion.div>
        ))}

        <motion.button 
          whileTap={{ scale: 0.98 }}
          className="mt-4 bg-red-50 text-red-500 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 border border-red-100"
        >
          <LogOut size={20} />
          退出登录
        </motion.button>
      </div>
    </div>
  );
}

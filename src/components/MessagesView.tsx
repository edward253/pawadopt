import React from 'react';
import { Search, MoreVertical } from 'lucide-react';
import { motion } from 'motion/react';

export default function MessagesView() {
  const chats = [
    {
      id: 1,
      name: '张三 (Buddy 的主人)',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1qAdn8OFKb4G4RR4am5DCcs2Nd3Jde8GyqEeHcS_MoiFemYwis6Md14vxC1qrDYzVKgNso0tA7mcPAHgv0K_aJFX1wWZe5DveTvLC27PYrquSVC1r3HKJyyUAjT2ak9IGccd9l9AyCwmW9f-_XUikEytT-v5gX6TD1q2a0Xt5ZifhIPgONO3vvSskAq36UiihEiKz4vHBwVFOfCeVyUkEw2KOTWIe5Ssv1w0IvabVR9kIaoZvD4hiylgGLhDtDzAjKJpZ5koyy9dT',
      lastMsg: '好的，那我们明天下午见。',
      time: '14:20',
      unread: 2
    },
    {
      id: 2,
      name: '李四 (Luna 的主人)',
      avatar: 'https://picsum.photos/seed/user2/100/100',
      lastMsg: 'Luna 非常乖，你可以先来看看。',
      time: '昨天',
      unread: 0
    },
    {
      id: 3,
      name: 'PawAdopt 官方',
      avatar: 'https://picsum.photos/seed/paw/100/100',
      lastMsg: '你的领养申请已通过初审！',
      time: '星期一',
      unread: 0
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white pb-24">
      <header className="p-6 pb-2 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">消息</h1>
        <button className="size-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
          <MoreVertical size={20} />
        </button>
      </header>

      <div className="px-6 py-3">
        <div className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 h-12 border border-slate-100">
          <Search size={18} className="text-slate-400" />
          <input 
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm placeholder:text-slate-400"
            placeholder="搜索聊天记录"
          />
        </div>
      </div>

      <div className="flex flex-col">
        {chats.map(chat => (
          <motion.div 
            key={chat.id}
            whileTap={{ backgroundColor: '#f8fafc' }}
            className="flex gap-4 px-6 py-4 border-b border-slate-50 cursor-pointer active:bg-slate-50 transition-colors"
          >
            <div className="size-14 rounded-full overflow-hidden shrink-0 border border-slate-100">
              <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-1 flex flex-col justify-center min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold text-slate-900 truncate">{chat.name}</h3>
                <span className="text-[10px] text-slate-400">{chat.time}</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-xs text-slate-500 truncate pr-4">{chat.lastMsg}</p>
                {chat.unread > 0 && (
                  <span className="size-5 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center shrink-0">
                    {chat.unread}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

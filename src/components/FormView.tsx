import React, { useState } from 'react';
import { ArrowLeft, User, Home, PawPrint, Send } from 'lucide-react';
import { motion } from 'motion/react';

interface FormViewProps {
  onBack: () => void;
  onSubmit: (formData: any) => void;
}

export default function FormView({ onBack, onSubmit }: FormViewProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      applicant_name: name,
      applicant_email: email,
      applicant_phone: phone,
      message: message
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      {/* Top Navigation */}
      <div className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10 border-b border-black/5">
        <button onClick={onBack} className="text-slate-900 size-12 flex items-center justify-center">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-slate-900 text-lg font-bold flex-1 text-center pr-12">宠物领养申请表</h2>
      </div>

      {/* Progress Indicator */}
      <div className="flex flex-col gap-3 p-6">
        <div className="flex justify-between items-center">
          <p className="text-slate-900 text-base font-semibold">申请进度</p>
          <p className="text-black text-sm font-bold">第 {step} 步 (共 3 步)</p>
        </div>
        <div className="rounded-full bg-black/10 h-2.5 w-full">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(step / 3) * 100}%` }}
            className="h-2.5 rounded-full bg-black"
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-8 p-6 pb-12">
        {/* Section 1: Contact Details */}
        <section className="flex flex-col gap-5">
          <div className="flex items-center gap-2 mb-2">
            <User size={20} className="text-black" />
            <h3 className="text-slate-900 text-xl font-bold">联系方式</h3>
          </div>
          <div className="grid grid-cols-1 gap-5">
            <InputGroup label="姓名" placeholder="例如：张三" value={name} onChange={setName} />
            <InputGroup label="电子邮箱" placeholder="jane@example.com" type="email" value={email} onChange={setEmail} />
            <InputGroup label="手机号码" placeholder="例如：13800138000" type="tel" value={phone} onChange={setPhone} />
          </div>
        </section>

        <hr className="border-black/5" />

        {/* Section 2: Housing Situation */}
        <section className="flex flex-col gap-5">
          <div className="flex items-center gap-2 mb-2">
            <Home size={20} className="text-black" />
            <h3 className="text-slate-900 text-xl font-bold">居住情况</h3>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-slate-700 text-sm font-medium">住房性质</p>
            <div className="grid grid-cols-2 gap-3">
              <RadioOption label="自有" name="housing" />
              <RadioOption label="租赁" name="housing" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-slate-700 text-sm font-medium">是否有带围栏的院子？</p>
            <select className="w-full rounded-xl border-black/10 bg-white h-14 px-4 text-base focus:ring-2 focus:ring-black focus:border-transparent outline-none appearance-none">
              <option>是，有完整围栏</option>
              <option>是，有部分围栏</option>
              <option>没有围栏</option>
              <option>没有院子 (公寓/住宅楼)</option>
            </select>
          </div>
        </section>

        <hr className="border-black/5" />

        {/* Section 3: Pet Experience */}
        <section className="flex flex-col gap-5">
          <div className="flex items-center gap-2 mb-2">
            <PawPrint size={20} className="text-black" />
            <h3 className="text-slate-900 text-xl font-bold">养宠经验</h3>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-slate-700 text-sm font-medium">以前养过宠物吗？</p>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border-black/10 bg-white h-32 p-4 text-base focus:ring-2 focus:ring-black focus:border-transparent outline-none resize-none"
              placeholder="请描述您之前的养宠经历..."
            />
          </div>
          <InputGroup label="家中目前的宠物" placeholder="例如：2只猫，1只小型犬" value="" onChange={() => { }} />
        </section>

        {/* Footer */}
        <div className="mt-4 flex flex-col gap-4">
          <p className="text-xs text-slate-500 text-center px-4">
            提交此申请即表示您同意我们的服务条款，并确认所提供的所有信息均准确无误。
          </p>
          <button
            type="submit"
            className="w-full bg-black hover:bg-black/90 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-black/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            提交申请 <Send size={18} />
          </button>
          <button
            type="button"
            className="w-full bg-transparent border-2 border-black/10 text-black font-bold py-4 px-8 rounded-xl hover:bg-black/5 transition-all"
          >
            保存草稿
          </button>
        </div>
      </form>
    </div>
  );
}

function InputGroup({ label, placeholder, value, onChange, type = "text" }: { label: string, placeholder: string, value: string, onChange: (val: string) => void, type?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-slate-700 text-sm font-medium">{label}</p>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border-black/10 bg-white h-14 px-4 text-base focus:ring-2 focus:ring-black focus:border-transparent outline-none"
        placeholder={placeholder}
      />
    </div>
  );
}

function RadioOption({ label, name }: { label: string, name: string }) {
  return (
    <label className="flex items-center gap-3 p-4 border border-black/10 rounded-xl bg-white cursor-pointer hover:border-black transition-colors">
      <input type="radio" name={name} className="text-black focus:ring-black border-black/20" />
      <span className="text-slate-900 font-medium">{label}</span>
    </label>
  );
}

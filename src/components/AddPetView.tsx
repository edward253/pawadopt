import React, { useState } from 'react';
import { ArrowLeft, Camera, Upload, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface AddPetViewProps {
  onBack: () => void;
  onSubmit: (petData: any) => void;
}

export default function AddPetView({ onBack, onSubmit }: AddPetViewProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [images, setImages] = useState<string[]>(['https://picsum.photos/seed/pet1/200/200']);
  const [name, setName] = useState('');
  const [type, setType] = useState('dog');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [description, setDescription] = useState('');
  const [healthStatus, setHealthStatus] = useState<string[]>([]);

  const handleAddPhoto = () => {
    const newImage = `https://picsum.photos/seed/pet${images.length + 2}/200/200`;
    setImages([...images, newImage]);
  };

  const handleRemovePhoto = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const petData = {
      name,
      type,
      breed,
      age,
      gender: gender === 'male' ? '公' : '母',
      description,
      image_url: images[0],
      avatar_url: images[0],
      location: '未知', // Default for now
      tags: healthStatus,
      is_vaccinated: healthStatus.includes('已接种疫苗'),
      is_neutered: healthStatus.includes('已绝育'),
      is_chipped: healthStatus.includes('已植入芯片'),
    };

    try {
      await onSubmit(petData);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      {/* Top Navigation */}
      <div className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10 border-b border-black/5">
        <button onClick={onBack} className="text-slate-900 size-12 flex items-center justify-center">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-slate-900 text-lg font-bold flex-1 text-center pr-12">发布领养信息</h2>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-6 pb-12">
        {/* Image Upload */}
        <div className="flex flex-col gap-3">
          <p className="text-slate-700 text-sm font-medium">宠物照片 ({images.length}/6)</p>
          <div className="grid grid-cols-3 gap-3">
            {images.map((img, idx) => (
              <div key={idx} className="aspect-square rounded-2xl bg-slate-100 flex items-center justify-center relative overflow-hidden group">
                <img src={img} alt="preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <button
                  type="button"
                  onClick={() => handleRemovePhoto(idx)}
                  className="absolute top-1 right-1 size-6 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <span className="text-lg leading-none">×</span>
                </button>
              </div>
            ))}
            {images.length < 6 && (
              <button
                type="button"
                onClick={handleAddPhoto}
                className="aspect-square rounded-2xl border-2 border-dashed border-black/10 flex flex-col items-center justify-center gap-2 bg-white hover:bg-black/5 transition-colors cursor-pointer"
              >
                <Camera size={24} className="text-slate-400" />
                <span className="text-[10px] font-bold text-slate-400">添加照片</span>
              </button>
            )}
          </div>
        </div>

        {/* Basic Info */}
        <div className="flex flex-col gap-4">
          <InputGroup label="宠物昵称" placeholder="例如：Buddy" value={name} onChange={setName} />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-slate-700 text-sm font-medium">宠物类型</p>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-xl border-black/10 bg-white h-14 px-4 text-base focus:ring-2 focus:ring-black focus:border-transparent outline-none appearance-none"
              >
                <option value="dog">狗狗</option>
                <option value="cat">猫咪</option>
                <option value="bird">小鸟</option>
                <option value="other">其他</option>
              </select>
            </div>
            <InputGroup label="品种" placeholder="例如：金毛" value={breed} onChange={setBreed} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <InputGroup label="年龄" placeholder="例如：2个月" value={age} onChange={setAge} />
            <div className="flex flex-col gap-2">
              <p className="text-slate-700 text-sm font-medium">性别</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`flex-1 h-14 rounded-xl border font-bold transition-all ${gender === 'male' ? 'border-black bg-black text-white' : 'border-black/10 bg-white text-slate-900'}`}
                >
                  公
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`flex-1 h-14 rounded-xl border font-bold transition-all ${gender === 'female' ? 'border-black bg-black text-white' : 'border-black/10 bg-white text-slate-900'}`}
                >
                  母
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <p className="text-slate-700 text-sm font-medium">宠物描述</p>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border-black/10 bg-white h-32 p-4 text-base focus:ring-2 focus:ring-black focus:border-transparent outline-none resize-none"
            placeholder="介绍一下你的宠物，比如性格、爱好等..."
          />
        </div>

        {/* Health Info */}
        <div className="flex flex-col gap-3">
          <p className="text-slate-700 text-sm font-medium">健康状况</p>
          <div className="flex flex-wrap gap-2">
            <CheckboxTag label="已接种疫苗" checked={healthStatus.includes('已接种疫苗')} onChange={(checked) => {
              if (checked) setHealthStatus([...healthStatus, '已接种疫苗']);
              else setHealthStatus(healthStatus.filter(t => t !== '已接种疫苗'));
            }} />
            <CheckboxTag label="已绝育" checked={healthStatus.includes('已绝育')} onChange={(checked) => {
              if (checked) setHealthStatus([...healthStatus, '已绝育']);
              else setHealthStatus(healthStatus.filter(t => t !== '已绝育'));
            }} />
            <CheckboxTag label="已植入芯片" checked={healthStatus.includes('已植入芯片')} onChange={(checked) => {
              if (checked) setHealthStatus([...healthStatus, '已植入芯片']);
              else setHealthStatus(healthStatus.filter(t => t !== '已植入芯片'));
            }} />
            <CheckboxTag label="身体健康" checked={healthStatus.includes('身体健康')} onChange={(checked) => {
              if (checked) setHealthStatus([...healthStatus, '身体健康']);
              else setHealthStatus(healthStatus.filter(t => t !== '身体健康'));
            }} />
          </div>
        </div>

        {/* Submit */}
        <div className="mt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-black hover:bg-black/90 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-black/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              >
                <Upload size={20} />
              </motion.div>
            ) : (
              <>发布信息 <Check size={20} /></>
            )}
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

function CheckboxTag({ label, checked, onChange }: { label: string, checked: boolean, onChange: (checked: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${checked ? 'bg-black text-white' : 'bg-white text-slate-500 border border-black/10'}`}
    >
      {label}
    </button>
  );
}

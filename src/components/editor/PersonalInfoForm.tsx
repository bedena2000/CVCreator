import React from 'react';
import type { PersonalInfo } from '../../types/cv';

export default function PersonalInfoForm({ info, updatePersonalInfo }: { info: PersonalInfo, updatePersonalInfo: any }) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    updatePersonalInfo({ [e.target.name]: e.target.value });
  };

  return (
    <div className="grid gap-6">
      {['fullName', 'jobTitle', 'email', 'phone', 'location', 'website'].map((field) => (
        <div key={field} className="grid gap-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">{field}</label>
          <input name={field} value={(info as any)[field]} onChange={handleChange} className="w-full bg-[#16161a] border border-white/5 rounded-xl px-5 py-4 focus:border-cyan-500/50 transition-all text-white" />
        </div>
      ))}
      <div className="grid gap-2">
        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">Professional Summary</label>
        <textarea name="summary" rows={5} value={info.summary} onChange={handleChange} className="w-full bg-[#16161a] border border-white/5 rounded-xl px-5 py-4 focus:border-cyan-500/50 text-white resize-none" />
      </div>
    </div>
  );
}
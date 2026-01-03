import React from 'react';
import type { SocialLink } from '../../types/cv';

interface Props {
  socials: SocialLink[];
  updatePersonalInfo: (fields: any) => void;
}

const SocialsForm: React.FC<Props> = ({ socials, updatePersonalInfo }) => {
  const addSocial = () => {
    const newSocial: SocialLink = { id: crypto.randomUUID(), platform: 'LinkedIn', url: '' };
    updatePersonalInfo({ socials: [...socials, newSocial] });
  };

  const updateSocial = (id: string, url: string) => {
    const updated = socials.map(s => s.id === id ? { ...s, url } : s);
    updatePersonalInfo({ socials: updated });
  };

  return (
    <div className="flex flex-col gap-4">
      {socials.map((link) => (
        <div key={link.id} className="flex gap-2 items-center bg-[#16161a] p-3 rounded-xl border border-white/5">
          <span className="text-[10px] font-bold text-cyan-500 w-20 uppercase tracking-tighter">{link.platform}</span>
          <input 
            placeholder="URL" 
            value={link.url}
            onChange={(e) => updateSocial(link.id, e.target.value)}
            className="flex-1 bg-transparent border-none text-white text-xs focus:outline-none"
          />
        </div>
      ))}
      <button onClick={addSocial} className="text-[10px] font-bold uppercase text-slate-500 hover:text-cyan-500 transition-colors mt-2">
        + Add Social Link
      </button>
    </div>
  );
};

export default SocialsForm;
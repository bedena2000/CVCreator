import React from "react";
import type { PersonalInfo, SocialLink } from "../../types/cv";

interface Props {
  socials: SocialLink[];
  updatePersonalInfo: (fields: Partial<PersonalInfo>) => void;
}

const SocialsForm: React.FC<Props> = ({ socials = [], updatePersonalInfo }) => {
  const addSocial = () => {
    const newSocial: SocialLink = {
      id: crypto.randomUUID(),
      platform: "LinkedIn",
      url: "",
    };
    updatePersonalInfo({ socials: [...socials, newSocial] });
  };

  const updateSocial = (id: string, url: string, platform?: any) => {
    const updated = socials.map((s) =>
      s.id === id ? { ...s, url, ...(platform && { platform }) } : s
    );
    updatePersonalInfo({ socials: updated });
  };

  const removeSocial = (id: string) => {
    updatePersonalInfo({ socials: socials.filter((s) => s.id !== id) });
  };

  return (
    <div className="flex flex-col gap-4 bg-[#16161a] p-6 rounded-3xl border border-white/5">
      <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">
        Social Profiles
      </h3>
      {socials.map((link) => (
        <div key={link.id} className="flex gap-3 items-center group">
          <select
            value={link.platform}
            onChange={(e) => updateSocial(link.id, link.url, e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg px-2 py-2 text-[10px] text-cyan-400 font-bold focus:outline-none"
          >
            <option value="LinkedIn">LinkedIn</option>
            <option value="GitHub">GitHub</option>
            <option value="Twitter">Twitter</option>
            <option value="Portfolio">Portfolio</option>
          </select>
          <input
            placeholder="URL (e.g. linkedin.com/in/user)"
            value={link.url}
            onChange={(e) => updateSocial(link.id, e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-500/50"
          />
          <button
            onClick={() => removeSocial(link.id)}
            className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            ×
          </button>
        </div>
      ))}
      <button
        onClick={addSocial}
        className="w-full py-3 border border-dashed border-white/10 rounded-xl text-[10px] font-bold uppercase text-slate-500 hover:text-white transition-all"
      >
        + Add Link
      </button>
    </div>
  );
};

export default SocialsForm;

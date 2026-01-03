import React from 'react';
import type { Experience } from '../../types/cv';

interface Props {
  experiences: Experience[];
  addListItem: (section: 'experiences', newItem: Experience) => void;
  updateListItem: (section: 'experiences', id: string, updates: Partial<Experience>) => void;
  removeListItem: (section: 'experiences', id: string) => void;
}

const ExperienceForm: React.FC<Props> = ({ experiences, addListItem, updateListItem, removeListItem }) => {
  const handleAdd = () => {
    const newExp: Experience = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    addListItem('experiences', newExp);
  };

  return (
    <div className="flex flex-col gap-8">
      {experiences.map((exp, index) => (
        <div key={exp.id} className="relative group bg-[#16161a] border border-white/5 p-8 rounded-[2rem] flex flex-col gap-6">
          <button 
            onClick={() => removeListItem('experiences', exp.id)}
            className="absolute -top-3 -right-3 w-8 h-8 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-red-500/20 hover:bg-red-500 hover:text-white"
          >
            ×
          </button>

          <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic">Experience #{index + 1}</span>

          <div className="grid gap-4">
            <input
              placeholder="Company Name"
              value={exp.company}
              onChange={(e) => updateListItem('experiences', exp.id, { company: e.target.value })}
              className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500/50 transition-all text-white"
            />
            <input
              placeholder="Job Position"
              value={exp.position}
              onChange={(e) => updateListItem('experiences', exp.id, { position: e.target.value })}
              className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500/50 transition-all text-white"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Start Date"
                value={exp.startDate}
                onChange={(e) => updateListItem('experiences', exp.id, { startDate: e.target.value })}
                className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none"
              />
              <input
                type="text"
                placeholder="End Date"
                value={exp.endDate}
                onChange={(e) => updateListItem('experiences', exp.id, { endDate: e.target.value })}
                className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none"
              />
            </div>
            <textarea
              placeholder="Description of duties..."
              rows={4}
              value={exp.description}
              onChange={(e) => updateListItem('experiences', exp.id, { description: e.target.value })}
              className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500/50 transition-all text-white resize-none"
            />
          </div>
        </div>
      ))}

      <button
        onClick={handleAdd}
        className="w-full py-5 border-2 border-dashed border-white/5 rounded-[2rem] text-slate-500 hover:border-cyan-500/30 hover:text-cyan-500 transition-all uppercase text-[10px] font-bold tracking-[0.3em]"
      >
        + Add Work Experience
      </button>
    </div>
  );
};

export default ExperienceForm;
import React from "react";
import type { SkillGroup } from "../../types/cv";

interface Props {
  skillGroups: SkillGroup[];
  addListItem: (section: "skillGroups", newItem: SkillGroup) => void;
  updateListItem: (
    section: "skillGroups",
    id: string,
    updates: Partial<SkillGroup>
  ) => void;
  removeListItem: (section: "skillGroups", id: string) => void;
}

const SkillsForm: React.FC<Props> = ({
  skillGroups,
  addListItem,
  updateListItem,
  removeListItem,
}) => {
  const handleAddGroup = () => {
    const newGroup: SkillGroup = {
      id: crypto.randomUUID(),
      category: "",
      skills: [],
    };
    addListItem("skillGroups", newGroup);
  };

  return (
    <div className="flex flex-col gap-8">
      {skillGroups.map((group, index) => (
        <div
          key={group.id}
          className="relative group bg-[#16161a] border border-white/5 p-8 rounded-[2rem] flex flex-col gap-6 transition-all hover:border-cyan-500/20"
        >
          {/* Delete Button */}
          <button
            onClick={() => removeListItem("skillGroups", group.id)}
            className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:scale-110 active:scale-90 z-10"
          >
            ×
          </button>

          <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic">
            Skill Category #{index + 1}
          </span>

          <div className="grid gap-6">
            {/* Category Name */}
            <div className="grid gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                Category Name
              </label>
              <input
                placeholder="e.g. Frontend Tools or Languages"
                value={group.category}
                onChange={(e) =>
                  updateListItem("skillGroups", group.id, {
                    category: e.target.value,
                  })
                }
                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-white placeholder:text-slate-700 font-bold"
              />
            </div>

            {/* Individual Skills */}
            <div className="grid gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                Skills (Separated by commas)
              </label>
              <textarea
                placeholder="e.g. React, TypeScript, Tailwind CSS, Next.js"
                rows={3}
                value={group.skills.join(", ")}
                onChange={(e) => {
                  const skillsArray = e.target.value
                    .split(",")
                    .map((skill) => skill.trim());
                  // Filter out empty strings if the user leaves trailing commas
                  updateListItem("skillGroups", group.id, {
                    skills: skillsArray,
                  });
                }}
                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-white resize-none placeholder:text-slate-700 leading-relaxed"
              />
              <p className="text-[9px] text-slate-600 mt-1 pl-1 uppercase tracking-tighter">
                Tip: Use commas to create individual tags in the preview.
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* Add Button */}
      <button
        onClick={handleAddGroup}
        className="group relative w-full py-6 border-2 border-dashed border-white/5 rounded-[2rem] text-slate-500 hover:border-cyan-500/30 hover:text-cyan-400 transition-all overflow-hidden"
      >
        <div className="absolute inset-0 bg-cyan-500/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <span className="relative uppercase text-[10px] font-black tracking-[0.4em]">
          + Add Skill Category
        </span>
      </button>
    </div>
  );
};

export default SkillsForm;

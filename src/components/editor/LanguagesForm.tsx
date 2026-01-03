import React from "react";
import type { Language } from "../../types/cv";

interface Props {
  languages: Language[];
  addListItem: (section: "languages", newItem: Language) => void;
  updateListItem: (
    section: "languages",
    id: string,
    updates: Partial<Language>
  ) => void;
  removeListItem: (section: "languages", id: string) => void;
}

const LanguagesForm: React.FC<Props> = ({
  languages = [],
  addListItem,
  updateListItem,
  removeListItem,
}) => {
  const handleAdd = () => {
    const newLang: Language = {
      id: crypto.randomUUID(),
      name: "",
      level: "",
    };
    addListItem("languages", newLang);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        {languages.map((lang, index) => (
          <div
            key={lang.id}
            className="relative group bg-[#16161a] border border-white/5 p-6 rounded-[2rem] flex items-center gap-6 transition-all hover:border-cyan-500/20"
          >
            {/* Index Label */}
            <span className="text-[10px] font-black text-slate-700 italic">
              #{index + 1}
            </span>

            <div className="flex-1 grid grid-cols-2 gap-6">
              {/* Language Name */}
              <div className="grid gap-2">
                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                  Language
                </label>
                <input
                  placeholder="e.g. English"
                  value={lang.name}
                  onChange={(e) =>
                    updateListItem("languages", lang.id, {
                      name: e.target.value,
                    })
                  }
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500/50 transition-all text-white placeholder:text-slate-800 font-bold"
                />
              </div>

              {/* Proficiency Level */}
              <div className="grid gap-2">
                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                  Level
                </label>
                <input
                  placeholder="e.g. Native / Fluent"
                  value={lang.level}
                  onChange={(e) =>
                    updateListItem("languages", lang.id, {
                      level: e.target.value,
                    })
                  }
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500/50 transition-all text-white placeholder:text-slate-800"
                />
              </div>
            </div>

            {/* Delete Button */}
            <button
              onClick={() => removeListItem("languages", lang.id)}
              className="w-8 h-8 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {/* Add Button */}
      <button
        onClick={handleAdd}
        className="group relative w-full py-5 border-2 border-dashed border-white/5 rounded-[2rem] text-slate-500 hover:border-cyan-500/30 hover:text-cyan-400 transition-all overflow-hidden"
      >
        <div className="absolute inset-0 bg-cyan-500/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <span className="relative uppercase text-[10px] font-black tracking-[0.4em]">
          + Add Language
        </span>
      </button>
    </div>
  );
};

export default LanguagesForm;

import React from "react";
import type { Education } from "../../types/cv";

interface Props {
  educations: Education[];
  addListItem: (section: "educations", newItem: Education) => void;
  updateListItem: (
    section: "educations",
    id: string,
    updates: Partial<Education>
  ) => void;
  removeListItem: (section: "educations", id: string) => void;
}

const EducationForm: React.FC<Props> = ({
  educations = [], // Default to empty array to prevent .map() errors
  addListItem,
  updateListItem,
  removeListItem,
}) => {
  const handleAdd = () => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      school: "",
      degree: "",
      fieldOfStudy: "",
      startDate: "",
      endDate: "",
      gpa: "",
    };
    addListItem("educations", newEdu);
  };

  return (
    <div className="flex flex-col gap-8">
      {educations.map((edu, index) => (
        <div
          key={edu.id}
          className="relative group bg-[#16161a] border border-white/5 p-8 rounded-[2rem] flex flex-col gap-6 transition-all hover:border-cyan-500/20"
        >
          {/* Delete Button */}
          <button
            onClick={() => removeListItem("educations", edu.id)}
            className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:scale-110 active:scale-90 z-10"
          >
            ×
          </button>

          <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic">
            Education #{index + 1}
          </span>

          <div className="grid gap-4">
            {/* School Name */}
            <div className="grid gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                University / School
              </label>
              <input
                placeholder="e.g. Stanford University"
                value={edu.school}
                onChange={(e) =>
                  updateListItem("educations", edu.id, {
                    school: e.target.value,
                  })
                }
                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-white placeholder:text-slate-700"
              />
            </div>

            {/* Degree */}
            <div className="grid gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                Degree
              </label>
              <input
                placeholder="e.g. Bachelor of Science"
                value={edu.degree}
                onChange={(e) =>
                  updateListItem("educations", edu.id, {
                    degree: e.target.value,
                  })
                }
                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-white placeholder:text-slate-700"
              />
            </div>

            {/* Field of Study & GPA */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                  Field of Study
                </label>
                <input
                  placeholder="e.g. Computer Science"
                  value={edu.fieldOfStudy}
                  onChange={(e) =>
                    updateListItem("educations", edu.id, {
                      fieldOfStudy: e.target.value,
                    })
                  }
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none text-white"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                  GPA (Optional)
                </label>
                <input
                  placeholder="e.g. 3.9/4.0"
                  value={edu.gpa}
                  onChange={(e) =>
                    updateListItem("educations", edu.id, {
                      gpa: e.target.value,
                    })
                  }
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none text-white"
                />
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                  Start Date
                </label>
                <input
                  placeholder="MM/YYYY"
                  value={edu.startDate}
                  onChange={(e) =>
                    updateListItem("educations", edu.id, {
                      startDate: e.target.value,
                    })
                  }
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none text-white"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                  End Date
                </label>
                <input
                  placeholder="MM/YYYY"
                  value={edu.endDate}
                  onChange={(e) =>
                    updateListItem("educations", edu.id, {
                      endDate: e.target.value,
                    })
                  }
                  className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 focus:outline-none text-white"
                />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Add Button */}
      <button
        onClick={handleAdd}
        className="group relative w-full py-6 border-2 border-dashed border-white/5 rounded-[2rem] text-slate-500 hover:border-cyan-500/30 hover:text-cyan-400 transition-all overflow-hidden"
      >
        <div className="absolute inset-0 bg-cyan-500/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <span className="relative uppercase text-[10px] font-black tracking-[0.4em]">
          + Add Education
        </span>
      </button>
    </div>
  );
};

export default EducationForm;

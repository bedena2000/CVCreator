import React from "react";
import type { Project } from "../../types/cv";

interface Props {
  projects: Project[];
  addListItem: (section: "projects", newItem: Project) => void;
  updateListItem: (
    section: "projects",
    id: string,
    updates: Partial<Project>
  ) => void;
  removeListItem: (section: "projects", id: string) => void;
}

const ProjectsForm: React.FC<Props> = ({
  projects,
  addListItem,
  updateListItem,
  removeListItem,
}) => {
  const handleAdd = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: "",
      link: "",
      description: "",
      technologies: [],
    };
    addListItem("projects", newProject);
  };

  return (
    <div className="flex flex-col gap-8">
      {projects.map((proj, index) => (
        <div
          key={proj.id}
          className="relative group bg-[#16161a] border border-white/5 p-8 rounded-[2rem] flex flex-col gap-6 transition-all hover:border-cyan-500/20"
        >
          {/* Delete Button */}
          <button
            onClick={() => removeListItem("projects", proj.id)}
            className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:scale-110 active:scale-90 z-10"
          >
            ×
          </button>

          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic">
              Project #{index + 1}
            </span>
          </div>

          <div className="grid gap-4">
            {/* Project Name */}
            <div className="grid gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                Project Name
              </label>
              <input
                placeholder="e.g. E-Commerce Dashboard"
                value={proj.name}
                onChange={(e) =>
                  updateListItem("projects", proj.id, { name: e.target.value })
                }
                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-white placeholder:text-slate-700"
              />
            </div>

            {/* Project Link */}
            <div className="grid gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                Project Link (URL)
              </label>
              <input
                placeholder="e.g. github.com/username/project"
                value={proj.link}
                onChange={(e) =>
                  updateListItem("projects", proj.id, { link: e.target.value })
                }
                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-white placeholder:text-slate-700 font-mono text-sm"
              />
            </div>

            {/* Tech Stack (Comma Separated) */}
            <div className="grid gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                Technologies Used
              </label>
              <input
                placeholder="e.g. React, TypeScript, Tailwind"
                value={proj.technologies.join(", ")}
                onChange={(e) =>
                  updateListItem("projects", proj.id, {
                    technologies: e.target.value
                      .split(",")
                      .map((t) => t.trim()),
                  })
                }
                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-white placeholder:text-slate-700"
              />
            </div>

            {/* Description */}
            <div className="grid gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 pl-1">
                Description
              </label>
              <textarea
                placeholder="Briefly explain what you built and your role..."
                rows={4}
                value={proj.description}
                onChange={(e) =>
                  updateListItem("projects", proj.id, {
                    description: e.target.value,
                  })
                }
                className="w-full bg-white/5 border border-white/5 rounded-xl px-5 py-4 focus:outline-none focus:border-cyan-500/50 transition-all text-white resize-none placeholder:text-slate-700"
              />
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
          + Add New Project
        </span>
      </button>
    </div>
  );
};

export default ProjectsForm;

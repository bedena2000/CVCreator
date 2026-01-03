import React from "react";
import type { Certification } from "../../types/cv";

interface Props {
  certifications: Certification[];
  addListItem: (section: "certifications", newItem: Certification) => void;
  updateListItem: (
    section: "certifications",
    id: string,
    updates: Partial<Certification>
  ) => void;
  removeListItem: (section: "certifications", id: string) => void;
}

const CertificationsForm: React.FC<Props> = ({
  certifications = [],
  addListItem,
  updateListItem,
  removeListItem,
}) => {
  const handleAdd = () => {
    addListItem("certifications", {
      id: crypto.randomUUID(),
      name: "",
      issuer: "",
      date: "",
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {certifications.map((cert) => (
        <div
          key={cert.id}
          className="relative group bg-[#16161a] border border-white/5 p-6 rounded-3xl flex flex-col gap-4"
        >
          <button
            onClick={() => removeListItem("certifications", cert.id)}
            className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            ×
          </button>
          <input
            placeholder="Certification Name"
            value={cert.name}
            onChange={(e) =>
              updateListItem("certifications", cert.id, {
                name: e.target.value,
              })
            }
            className="w-full bg-transparent border-b border-white/10 py-2 text-white focus:outline-none focus:border-cyan-500"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              placeholder="Issuer"
              value={cert.issuer}
              onChange={(e) =>
                updateListItem("certifications", cert.id, {
                  issuer: e.target.value,
                })
              }
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white"
            />
            <input
              placeholder="Date"
              value={cert.date}
              onChange={(e) =>
                updateListItem("certifications", cert.id, {
                  date: e.target.value,
                })
              }
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white"
            />
          </div>
        </div>
      ))}
      <button
        onClick={handleAdd}
        className="py-4 border-2 border-dashed border-white/5 rounded-2xl text-slate-500 hover:text-white"
      >
        + Add Certification
      </button>
    </div>
  );
};

export default CertificationsForm;

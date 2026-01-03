import React from "react";
import type { CVData } from "../../types/cv";

const Preview: React.FC<{ data: CVData }> = ({ data }) => {
  // Safe extraction of nested data
  const themeColor = data.metadata?.primaryColor || "#0ea5e9";
  const personal = data.personalInfo || {};
  const sections = data.sections || {};

  return (
    <div
      id="cv-printable"
      style={{
        width: "210mm",
        minHeight: "297mm",
        backgroundColor: "white",
        color: "#0f172a",
      }}
      className="p-[15mm] flex flex-col shadow-2xl print:shadow-none font-sans overflow-hidden mx-auto"
    >
      {/* 1. TOP CONTACT BAR - FIXED: Added Website */}
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-100">
        <div className="flex flex-wrap gap-4 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
          {personal.location && <span>{personal.location}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.email && (
            <span style={{ color: themeColor }}>{personal.email}</span>
          )}
          {/* Identity Website Fix */}
          {personal.website && (
            <span className="text-slate-400">
              {personal.website.replace(/^https?:\/\//, "")}
            </span>
          )}
        </div>
        <div className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-200">
          Official Dossier
        </div>
      </div>

      {/* 2. NAME & TITLE HEADER */}
      <header className="mb-10">
        <h1 className="text-6xl font-black uppercase tracking-tighter leading-[0.9] mb-4">
          {personal.fullName || "Your Name"}
        </h1>
        <p className="text-xl font-bold uppercase tracking-[0.25em] text-slate-400">
          {personal.jobTitle || "Professional Title"}
        </p>

        {/* Social Links Row */}
        {personal.socials?.length > 0 && (
          <div className="flex flex-wrap gap-x-4 mt-4">
            {personal.socials.map((social) => (
              <div
                key={social.id}
                className="text-[9px] font-bold uppercase tracking-widest text-slate-500"
              >
                <span style={{ color: themeColor }} className="mr-1">
                  /
                </span>
                {social.platform}: {social.url.replace(/^https?:\/\//, "")}
              </div>
            ))}
          </div>
        )}
      </header>

      {/* 3. MAIN CONTENT GRID */}
      <div className="grid grid-cols-12 gap-10 flex-1">
        {/* LEFT COLUMN (Experience & Projects) */}
        <div className="col-span-8 flex flex-col gap-10">
          {/* Summary */}
          {personal.summary && (
            <section>
              <h2 className="text-[11px] font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                <span style={{ color: themeColor }}>01</span> Profile
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-600 whitespace-pre-line">
                {personal.summary}
              </p>
            </section>
          )}

          {/* Work Experience */}
          <section>
            <h2 className="text-[11px] font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
              <span style={{ color: themeColor }}>02</span> Experience
            </h2>
            <div className="flex flex-col gap-8">
              {sections.experiences?.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-black uppercase text-sm">
                      {exp.position}
                    </h3>
                    <span className="text-[9px] font-bold text-slate-400">
                      {exp.startDate} —{" "}
                      {exp.endDate || (exp.current ? "Present" : "")}
                    </span>
                  </div>
                  <div
                    className="text-[10px] font-bold mb-3 uppercase tracking-wide"
                    style={{ color: themeColor }}
                  >
                    {exp.company}
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-500 whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects - FIXED: Added Link */}
          {sections.projects?.length > 0 && (
            <section>
              <h2 className="text-[11px] font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                <span style={{ color: themeColor }}>03</span> Projects
              </h2>
              <div className="grid grid-cols-1 gap-6">
                {sections.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-4 bg-slate-50 rounded-xl border border-slate-100"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-[10px] font-black uppercase">
                        {proj.name}
                      </h3>
                      {/* Project URL Fix */}
                      {proj.link && (
                        <span className="text-[8px] font-bold text-blue-500 lowercase italic">
                          {proj.link.replace(/^https?:\/\//, "")}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 mb-3">
                      {proj.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {proj.technologies?.map((tech, i) => (
                        <span
                          key={i}
                          className="text-[8px] font-bold text-slate-400 uppercase"
                        >
                          #{tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT COLUMN (Sidebar Info) */}
        <div className="col-span-4 flex flex-col gap-10 border-l border-slate-100 pl-10">
          {/* Skills / Expertise */}
          <section>
            <h2
              className="text-[11px] font-black uppercase tracking-[0.2em] mb-6"
              style={{ color: themeColor }}
            >
              Expertise
            </h2>
            <div className="flex flex-col gap-6">
              {sections.skillGroups?.map((group) => (
                <div key={group.id}>
                  <div className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">
                    {group.category}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((s, i) => (
                      <span
                        key={i}
                        className="text-[9px] font-bold border-b border-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education - FIXED: Added Field of Study and GPA */}
          <section>
            <h2
              className="text-[11px] font-black uppercase tracking-[0.2em] mb-6"
              style={{ color: themeColor }}
            >
              Education
            </h2>
            <div className="flex flex-col gap-5">
              {sections.educations?.map((edu) => (
                <div key={edu.id}>
                  <div className="text-[10px] font-black uppercase leading-tight">
                    {edu.degree}
                  </div>
                  {/* Field of Study Fix */}
                  <div className="text-[9px] font-bold text-slate-600 uppercase tracking-tighter italic">
                    {edu.fieldOfStudy}
                  </div>
                  <div className="text-[10px] text-slate-500">{edu.school}</div>
                  {/* GPA Fix */}
                  {edu.gpa && (
                    <div className="text-[8px] font-black text-slate-400">
                      GPA: {edu.gpa}
                    </div>
                  )}
                  <div className="text-[8px] font-bold text-slate-300 mt-1 uppercase">
                    {edu.startDate} — {edu.endDate}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Awards / Certifications - FIXED: Added Date */}
          {sections.certifications?.length > 0 && (
            <section>
              <h2
                className="text-[11px] font-black uppercase tracking-[0.2em] mb-6"
                style={{ color: themeColor }}
              >
                Awards
              </h2>
              <div className="flex flex-col gap-4">
                {sections.certifications.map((cert) => (
                  <div key={cert.id}>
                    <div className="text-[10px] font-black uppercase leading-tight">
                      {cert.name}
                    </div>
                    <div className="text-[9px] text-slate-400 font-bold italic">
                      {cert.issuer}
                    </div>
                    {/* Award Date Fix */}
                    {cert.date && (
                      <div className="text-[8px] text-slate-300 uppercase font-black">
                        {cert.date}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {sections.languages?.length > 0 && (
            <section>
              <h2
                className="text-[11px] font-black uppercase tracking-[0.2em] mb-6"
                style={{ color: themeColor }}
              >
                Languages
              </h2>
              <div className="flex flex-col gap-2">
                {sections.languages.map((lang) => (
                  <div
                    key={lang.id}
                    className="flex justify-between items-center text-[10px]"
                  >
                    <span className="font-black uppercase tracking-tighter">
                      {lang.name}
                    </span>
                    <span className="text-slate-400 font-bold italic text-[9px]">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default Preview;
import { motion, AnimatePresence } from "framer-motion";
import PersonalInfoForm from "./PersonalInfoForm";
import ExperienceForm from "./ExperienceForm";
import EducationForm from "./EducationForm";
import ProjectsForm from "./ProjectsForm";
import SkillsForm from "./SkillsForm";
import CertificationsForm from "./CertificationsForm";
import LanguagesForm from "./LanguagesForm";
import SocialsForm from "./SocialsForm";

const Editor = ({ activeTab, data, ...props }: any) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        {activeTab === "personal" && (
          <div className="flex flex-col gap-10">
            <PersonalInfoForm
              info={data.personalInfo}
              updatePersonalInfo={props.updatePersonalInfo}
            />
            <SocialsForm
              socials={data.personalInfo.socials}
              updatePersonalInfo={props.updatePersonalInfo}
            />
          </div>
        )}
        {activeTab === "experience" && (
          <ExperienceForm experiences={data.sections.experiences} {...props} />
        )}
        {activeTab === "education" && (
          <EducationForm educations={data.sections.educations} {...props} />
        )}
        {activeTab === "projects" && (
          <ProjectsForm projects={data.sections.projects} {...props} />
        )}
        {activeTab === "skills" && (
          <SkillsForm skillGroups={data.sections.skillGroups} {...props} />
        )}
        {activeTab === "certifications" && (
          <CertificationsForm
            certifications={data.sections.certifications}
            {...props}
          />
        )}
        {activeTab === "languages" && (
          <LanguagesForm languages={data.sections.languages} {...props} />
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default Editor;

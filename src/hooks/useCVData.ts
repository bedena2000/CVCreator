import { useState, useEffect } from "react";
import { type CVData, EMPTY_CV } from "../types/cv";

export const useCVData = () => {
  // 1. Initialize state from LocalStorage or EMPTY_CV
  const [data, setData] = useState<CVData>(() => {
    const saved = localStorage.getItem("cv-data");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Deep merge with EMPTY_CV to ensure all sections and arrays exist
        return {
          ...EMPTY_CV,
          ...parsed,
          personalInfo: { ...EMPTY_CV.personalInfo, ...parsed.personalInfo },
          sections: { ...EMPTY_CV.sections, ...parsed.sections },
        };
      } catch (e) {
        return EMPTY_CV;
      }
    }
    return EMPTY_CV;
  });

  // 2. Persist to LocalStorage on change
  useEffect(() => {
    localStorage.setItem("cv-data", JSON.stringify(data));
  }, [data]);

  // 3. NEW: Clear All Data Function
  const clearAll = () => {
    if (window.confirm("Are you sure? This will permanently delete all your entries and reset the CV.")) {
      setData(EMPTY_CV);
      localStorage.removeItem("cv-data");
      // Optional: Force a reload to ensure all form states are completely reset
      window.location.reload();
    }
  };

  const updatePersonalInfo = (fields: Partial<CVData["personalInfo"]>) => {
    setData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...fields },
    }));
  };

  const addListItem = (section: keyof CVData["sections"], newItem: any) => {
    setData((prev) => {
      const currentList = Array.isArray(prev.sections[section])
        ? prev.sections[section]
        : [];

      return {
        ...prev,
        sections: {
          ...prev.sections,
          [section]: [...currentList, newItem],
        },
      };
    });
  };

  const updateListItem = (
    section: keyof CVData["sections"],
    id: string,
    updates: any
  ) => {
    setData((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [section]: prev.sections[section].map((item: any) =>
          item.id === id ? { ...item, ...updates } : item
        ),
      },
    }));
  };

  const removeListItem = (section: keyof CVData["sections"], id: string) => {
    setData((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [section]: prev.sections[section].filter((item: any) => item.id !== id),
      },
    }));
  };

  const updateMetadata = (fields: Partial<CVData["metadata"]>) => {
    setData((prev) => ({
      ...prev,
      metadata: { ...prev.metadata, ...fields },
    }));
  };

  return {
    data,
    updatePersonalInfo,
    updateMetadata,
    addListItem,
    updateListItem,
    removeListItem,
    clearAll, // Included in the return object
  };
};
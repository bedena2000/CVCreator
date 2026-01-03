import React, { useState } from "react";
import Sidebar from "./components/editor/Sidebar";
import Editor from "./components/editor/Editor";
import Preview from "./components/preview/Preview";
import { useCVData } from "./hooks/useCVData";

const App: React.FC = () => {
  // 1. Manage which tab is currently being edited
  const [activeTab, setActiveTab] = useState("personal");

  // 2. Destructure clearAll along with other handlers from the hook
  const {
    data,
    updatePersonalInfo,
    addListItem,
    updateListItem,
    removeListItem,
    clearAll, // This was missing
  } = useCVData();

  return (
    <div className="flex min-h-screen bg-[#0d0d0f] text-slate-300">
      {/* 1. SIDEBAR: Now receiving onClearAll to satisfy the SidebarProps requirement */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onClearAll={clearAll}
      />

      {/* 2. CENTRAL EDITOR AREA */}
      <main className="flex-1 h-screen overflow-y-auto border-r border-white/5 p-12 custom-scrollbar">
        <div className="max-w-2xl mx-auto">
          <header className="mb-12">
            <h2 className="text-white text-3xl font-black uppercase tracking-tighter italic leading-none">
              Editing: <span className="text-cyan-500">{activeTab}</span>
            </h2>
            <div className="h-1 w-12 bg-cyan-500 mt-4" />
          </header>

          <Editor
            activeTab={activeTab}
            data={data}
            updatePersonalInfo={updatePersonalInfo}
            addListItem={addListItem}
            updateListItem={updateListItem}
            removeListItem={removeListItem}
          />
        </div>
      </main>

      {/* 3. LIVE PREVIEW AREA */}
      <section className="flex-1 h-screen overflow-y-auto bg-[#0a0a0c] flex justify-center p-12 scroll-smooth">
        <div className="relative transform scale-[0.85] xl:scale-100 origin-top shadow-[0_40px_100px_rgba(0,0,0,0.5)] transition-transform duration-500">
          <Preview data={data} />

          {/* Optional: Floating Export Button */}
          <button
            onClick={() => window.print()}
            className="fixed bottom-8 right-8 bg-cyan-500 text-black font-black uppercase text-[10px] px-6 py-3 rounded-full shadow-2xl hover:bg-white transition-all active:scale-95 z-50"
          >
            Generate PDF
          </button>
        </div>
      </section>

      {/* Scrollbar Styling */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.3);
        }
      `}</style>
    </div>
  );
};

export default App;

import React from 'react';
import { Edit3, X } from 'lucide-react';

export const ConfigDrawer = ({ isEditorOpen, setIsEditorOpen, tempJson, setTempJson, handleUpdateConfig }) => (
  <div className={`fixed inset-y-0 right-0 z-[100] w-full md:w-1/3 bg-gray-900 text-white transform transition-transform duration-500 shadow-2xl ${isEditorOpen ? 'translate-x-0' : 'translate-x-full'}`}>
    <div className="p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2"><Edit3 size={20} /> UI Configurator</h2>
        <button onClick={() => setIsEditorOpen(false)} className="p-2 hover:bg-gray-800 rounded-full"><X /></button>
      </div>
      <textarea className="flex-grow bg-gray-800 p-4 font-mono text-sm text-green-400 rounded-lg outline-none border border-gray-700" value={tempJson} onChange={(e) => setTempJson(e.target.value)} />
      <button onClick={handleUpdateConfig} className="mt-4 w-full py-3 bg-green-600 rounded-lg font-bold">Apply Changes</button>
    </div>
  </div>
);

export default ConfigDrawer
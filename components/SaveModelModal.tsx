
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { Save, X, Check } from 'lucide-react';

interface SaveModelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
}

export const SaveModelModal: React.FC<SaveModelModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(`My Build ${new Date().toLocaleDateString()}`);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSave(name.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 font-sans">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md flex flex-col border-4 border-indigo-100 animate-in fade-in zoom-in duration-200 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-blue-50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600">
                <Save size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-xl font-extrabold text-slate-800">Save Creation</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl bg-white/50 text-slate-400 hover:bg-white hover:text-slate-700 transition-colors"
          >
            <X size={24} strokeWidth={3} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-500 uppercase tracking-wider ml-1">Model Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Cool Robot, Space Station..."
              className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all"
              autoFocus
              maxLength={30}
            />
          </div>

          <button 
            type="submit"
            disabled={!name.trim()}
            className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-500 border-b-[6px] border-indigo-700 rounded-2xl font-black text-white shadow-lg hover:bg-indigo-600 active:border-b-0 active:translate-y-[6px] transition-all disabled:opacity-50 disabled:pointer-events-none"
          >
            <Check size={20} strokeWidth={3} />
            CONFIRM SAVE
          </button>
        </form>
      </div>
    </div>
  );
};

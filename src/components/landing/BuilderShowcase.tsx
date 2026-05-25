import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Move, Settings, Type, Image, Layout, ArrowRight } from 'lucide-react';
import { Section, SectionHeader, Button } from '@/components/ui';

interface MockSection {
  id: string;
  name: string;
  type: string;
  height: string;
  color: string;
}

export const BuilderShowcase: React.FC = () => {
  const [sections, setSections] = useState<MockSection[]>([
    { id: '1', name: 'Hero Header', type: 'hero', height: 'h-24', color: 'bg-violet-600/10 border-violet-500/20' },
    { id: '2', name: 'Features List', type: 'features', height: 'h-32', color: 'bg-cyan-500/10 border-cyan-500/20' },
    { id: '3', name: 'CTA Banner', type: 'cta', height: 'h-20', color: 'bg-fuchsia-600/10 border-fuchsia-500/20' },
  ]);
  const [selectedId, setSelectedId] = useState<string | null>('1');
  const [padding, setPadding] = useState(32);

  const sidebarElements = [
    { name: 'Pricing Grid', type: 'pricing', height: 'h-28', color: 'bg-yellow-500/10 border-yellow-500/20' },
    { name: 'FAQ Collapse', type: 'faq', height: 'h-24', color: 'bg-green-500/10 border-green-500/20' },
    { name: 'Contact Form', type: 'contact', height: 'h-28', color: 'bg-red-500/10 border-red-500/20' },
  ];

  const handleAddElement = (elem: typeof sidebarElements[0]) => {
    if (sections.length < 5) {
      const newSec: MockSection = {
        id: Math.random().toString(36).substring(7),
        name: elem.name,
        type: elem.type,
        height: elem.height,
        color: elem.color,
      };
      setSections([...sections, newSec]);
      setSelectedId(newSec.id);
    }
  };

  const handleRemove = (id: string) => {
    setSections(sections.filter((s) => s.id !== id));
    if (selectedId === id) {
      setSelectedId(null);
    }
  };

  const selectedSection = sections.find((s) => s.id === selectedId);

  return (
    <Section id="builder">
      <SectionHeader
        badgeText="Absolute Canvas Control"
        badgeIcon={<Layout className="h-3.5 w-3.5 text-cyan-400" />}
        titleText="Visual editor with zero code limits."
        descriptionText="Click, drag, and modify layout nodes in real-time. Adjust margins, paddings, fonts, and borders visually with direct compilation to clean, modular React layouts."
      />

      {/* Builder View Mockup */}
      <div className="border border-white/10 rounded-2xl bg-slate-950/70 p-4 shadow-2xl backdrop-blur-md flex flex-col md:flex-row gap-4 h-[550px] overflow-hidden">
        
        {/* Elements Panel */}
        <div className="w-full md:w-56 border border-white/5 bg-slate-900/30 rounded-xl p-3 flex flex-col gap-3 shrink-0">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Drag & Add</span>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto pr-1">
            {sidebarElements.map((elem, idx) => (
              <button
                key={idx}
                onClick={() => handleAddElement(elem)}
                disabled={sections.length >= 5}
                className="w-full flex items-center justify-between border border-white/5 hover:border-white/20 bg-white/5 rounded-lg p-2 text-left group transition-all disabled:opacity-40 cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Layout className="h-4 w-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                  <span className="text-xs text-white font-medium">{elem.name}</span>
                </div>
                <span className="text-[10px] text-slate-500 hover:text-white transition-colors">Add +</span>
              </button>
            ))}
          </div>
          <div className="border-t border-white/5 pt-2 text-center">
            <span className="text-[9px] text-slate-500 font-mono">Max 5 nodes on landing preview</span>
          </div>
        </div>

        {/* Interactive Drag & Drop Editor Canvas */}
        <div className="flex-1 border border-white/5 bg-slate-900/10 rounded-xl p-4 flex flex-col gap-2 overflow-y-auto relative min-h-[300px]">
          <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[10px] text-slate-500 font-mono">
            <span>CANVAS WORKSPACE</span>
            <span>{sections.length} Sections Mounted</span>
          </div>
          
          <div className="flex-1 flex flex-col gap-2.5 justify-center py-4">
            <AnimatePresence initial={false}>
              {sections.map((sec) => {
                const isSelected = selectedId === sec.id;
                return (
                  <motion.div
                    key={sec.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={() => setSelectedId(sec.id)}
                    style={{ padding: isSelected ? `${padding}px 16px` : '16px 16px' }}
                    className={`relative rounded-xl border-2 cursor-pointer transition-all duration-200 flex items-center justify-between ${sec.color} ${
                      isSelected ? 'border-cyan-500 shadow-lg shadow-cyan-500/5' : 'border-dashed border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Move className={`h-4 w-4 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                      <span className="text-xs font-semibold text-white">{sec.name}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {isSelected && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemove(sec.id);
                          }}
                          className="rounded bg-red-500/20 hover:bg-red-500/40 border border-red-500/30 px-2 py-1 text-[9px] text-red-400 cursor-pointer"
                        >
                          Delete
                        </button>
                      )}
                      <span className="text-[9px] text-slate-500 font-mono">.{sec.type}</span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Settings Inspector Panel */}
        <div className="w-full md:w-60 border border-white/5 bg-slate-900/30 rounded-xl p-4 flex flex-col gap-4 shrink-0">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <Settings className="h-4 w-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Properties</span>
          </div>

          <AnimatePresence mode="wait">
            {selectedSection ? (
              <motion.div
                key={selectedSection.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 flex-1 flex flex-col"
              >
                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-slate-500 font-bold">Element Tag</label>
                  <div className="rounded-lg bg-white/5 border border-white/5 p-2 text-xs text-white font-mono">
                    &lt;{selectedSection.type}&gt;
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-slate-500 font-bold flex justify-between">
                    <span>Vertical Spacing</span>
                    <span>{padding}px</span>
                  </label>
                  <input
                    type="range"
                    min="12"
                    max="64"
                    value={padding}
                    onChange={(e) => setPadding(Number(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-slate-500 font-bold">Quick Actions</label>
                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    <button className="flex items-center justify-center gap-1 rounded bg-white/5 border border-white/5 p-2 text-[10px] text-slate-300 hover:bg-white/10 cursor-pointer">
                      <Type className="h-3.5 w-3.5 text-cyan-400" />
                      Fonts
                    </button>
                    <button className="flex items-center justify-center gap-1 rounded bg-white/5 border border-white/5 p-2 text-[10px] text-slate-300 hover:bg-white/10 cursor-pointer">
                      <Image className="h-3.5 w-3.5 text-cyan-400" />
                      Media
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-center p-4">
                <p className="text-xs text-slate-500">Select a section in the center canvas to inspector properties</p>
              </div>
            )}
          </AnimatePresence>
          
          <div className="border-t border-white/5 pt-3">
            <Button
              variant="premium"
              size="sm"
              className="w-full"
              icon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Apply Settings
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
};

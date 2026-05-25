import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useBuilderStore } from '@/store/builder';
import { useShallow } from 'zustand/react/shallow';
import type { NodeSchema } from '@/store/builder';
import { useToastStore } from '@/store/toast';
import {
  getComponentSchema,
  getRegisteredComponents,
} from '@/builder/registry';
import {
  Monitor,
  Tablet,
  Smartphone,
  Undo2,
  Redo2,
  Play,
  ArrowLeft,
  Eye,
  EyeOff,
  Layers,
  Settings,
  Plus,
  Code,
  Cloud,
  CheckCircle2,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { PublishModal } from '@/features/publish/PublishModal';

import { LivePreviewFrame } from '@/features/preview/LivePreviewFrame';
import { CommandPalette } from '@/components/ui/CommandPalette';

export const BuilderLayout: React.FC = () => {
  const {
    schema,
    selectedNodeId,
    selectNode,
    deviceMode,
    setDeviceMode,
    isPreviewMode,
    setIsPreviewMode,
    undo,
    redo,
    historyIndex,
    history,
    addNode,
    updateNodeProps,
    saveStatus,
  } = useBuilderStore(useShallow((s) => ({
    schema: s.schema,
    selectedNodeId: s.selectedNodeId,
    selectNode: s.selectNode,
    deviceMode: s.deviceMode,
    setDeviceMode: s.setDeviceMode,
    isPreviewMode: s.isPreviewMode,
    setIsPreviewMode: s.setIsPreviewMode,
    undo: s.undo,
    redo: s.redo,
    historyIndex: s.historyIndex,
    history: s.history,
    addNode: s.addNode,
    updateNodeProps: s.updateNodeProps,
    saveStatus: s.saveStatus,
  })));

  const addToast = useToastStore((s) => s.addToast);

  // Modals visibility
  const [showJsonModal, setShowJsonModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const devices = [
    { mode: 'desktop' as const, icon: Monitor, label: 'Desktop (100%)' },
    { mode: 'tablet' as const, icon: Tablet, label: 'Tablet (768px)' },
    { mode: 'mobile' as const, icon: Smartphone, label: 'Mobile (375px)' },
  ];

  // Component templates resolved dynamically from component registry schemas
  const availableTemplates = getRegisteredComponents()
    .map((type) => {
      const compSchema = getComponentSchema(type);
      if (!compSchema) return null;

      const defaultProps: Record<string, any> = {};
      compSchema.fields.forEach((field) => {
        defaultProps[field.name] = field.default;
      });

      return {
        type,
        label: compSchema.label,
        description: compSchema.description,
        defaultProps,
      };
    })
    .filter((tpl): tpl is NonNullable<typeof tpl> => tpl !== null);

  const handleAddComponent = (tpl: typeof availableTemplates[number]) => {
    const randomSuffix = Math.random().toString(36).substring(2, 7);
    const newNode: NodeSchema = {
      id: `${tpl.type}-${randomSuffix}`,
      type: tpl.type,
      props: { ...tpl.defaultProps },
    };
    addNode(newNode);
    addToast(`${tpl.label} appended successfully!`, 'success');
  };

  // Find currently selected node props
  const selectedNode = schema.find((n) => n.id === selectedNodeId);

  const handleUpdateProp = (key: string, value: any) => {
    if (selectedNodeId) {
      updateNodeProps(selectedNodeId, { [key]: value });
    }
  };

  // Get schema for selected component
  const activeComponentSchema = selectedNode ? getComponentSchema(selectedNode.type) : null;

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-950 text-slate-100 font-sans">
      {/* Top Header */}
      <header className="flex h-14 items-center justify-between border-b border-white/5 bg-slate-950 px-4 z-20">
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="rounded-lg p-1.5 hover:bg-white/5 transition-colors">
            <ArrowLeft className="h-5 w-5 text-slate-400 hover:text-white" />
          </Link>
          <div className="h-4 w-px bg-white/10" />
          <span className="font-extrabold text-sm text-white tracking-wide">SiteNova Builder</span>
          
          {/* Auto-save status indicator */}
          <div className="ml-4 flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/5 text-[9px] font-bold text-slate-400 select-none">
            {saveStatus === 'saving' ? (
              <>
                <Cloud className="h-3 w-3 animate-pulse text-amber-400" />
                <span className="text-amber-400">Saving...</span>
              </>
            ) : saveStatus === 'saved' ? (
              <>
                <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                <span>Saved</span>
              </>
            ) : saveStatus === 'error' ? (
              <>
                <X className="h-3 w-3 text-red-400" />
                <span className="text-red-400">Offline - Retrying</span>
              </>
            ) : (
              <span>Unsaved changes</span>
            )}
          </div>
        </div>

        {/* Device select (hidden in preview) */}
        {!isPreviewMode && (
          <div className="flex items-center gap-1 rounded-xl border border-white/5 bg-slate-900/50 p-1">
            {devices.map((dev) => (
              <button
                key={dev.mode}
                onClick={() => setDeviceMode(dev.mode)}
                title={dev.label}
                className={`rounded-lg p-1.5 transition-all ${
                  deviceMode === dev.mode
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <dev.icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        )}

        {/* Action button bar */}
        <div className="flex items-center gap-2">
          {!isPreviewMode && (
            <>
              <button
                onClick={undo}
                disabled={!canUndo}
                title="Undo"
                className="rounded-lg p-1.5 hover:bg-white/5 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
              >
                <Undo2 className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={redo}
                disabled={!canRedo}
                title="Redo"
                className="rounded-lg p-1.5 hover:bg-white/5 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
              >
                <Redo2 className="h-4.5 w-4.5" />
              </button>
              <div className="h-6 w-px bg-white/10 mx-1" />
              <button
                onClick={() => setShowJsonModal(true)}
                title="Inspect Page JSON Schema"
                className="rounded-lg p-1.5 hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
              >
                <Code className="h-4.5 w-4.5" />
              </button>
            </>
          )}

          {/* Toggle preview */}
          <button
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
              isPreviewMode
                ? 'bg-violet-600 text-white hover:bg-violet-500'
                : 'bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 border border-white/5'
            }`}
          >
            {isPreviewMode ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Edit Canvas
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Live Preview
              </>
            )}
          </button>

          {!isPreviewMode && (
            <button
              onClick={() => setShowPublishModal(true)}
              className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-1.5 text-xs font-bold text-white hover:opacity-95 shadow-md shadow-violet-600/10"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Publish
            </button>
          )}
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Side Elements Toolbar (hidden in preview) */}
        <AnimatePresence>
          {!isPreviewMode && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="border-r border-white/5 bg-slate-950 flex flex-col shrink-0 overflow-hidden"
            >
              <div className="h-10 border-b border-white/5 flex items-center px-4 shrink-0 bg-slate-900/10">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-violet-400" />
                  Add Sections
                </span>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
                {availableTemplates.map((tpl) => (
                  <div
                    key={tpl.type}
                    onClick={() => handleAddComponent(tpl)}
                    className="group rounded-xl border border-white/5 p-3.5 bg-slate-900/30 hover:bg-slate-900/60 hover:border-violet-500/35 cursor-pointer text-left transition-all hover:scale-[1.01]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-white group-hover:text-violet-400 transition-colors">
                        {tpl.label}
                      </span>
                      <Plus className="h-3.5 w-3.5 text-slate-500 group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed font-medium mt-1">
                      {tpl.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Center Screen Canvas */}
        <div className="flex-1 overflow-y-auto flex items-start justify-center p-8 bg-slate-900/20 relative">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
          
          {isPreviewMode ? (
            <LivePreviewFrame schema={schema} deviceMode={deviceMode} />
          ) : (
            <motion.div
              layout
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className={`bg-slate-950 border border-white/5 shadow-2xl rounded-2xl overflow-hidden shrink-0 ${
                deviceMode === 'desktop'
                  ? 'w-full max-w-7xl min-h-[80vh]'
                  : deviceMode === 'tablet'
                  ? 'w-[768px] min-h-[85vh]'
                  : 'w-[375px] min-h-[80vh]'
              }`}
            >
              <Outlet />
            </motion.div>
          )}
        </div>

        {/* Right Side Settings Panel (hidden in preview) */}
        <AnimatePresence>
          {!isPreviewMode && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="border-l border-white/5 bg-slate-950 flex flex-col shrink-0 overflow-hidden"
            >
              <div className="h-10 border-b border-white/5 flex items-center px-4 shrink-0 bg-slate-900/10 justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                  <Settings className="h-3.5 w-3.5 text-violet-400" />
                  Inspector
                </span>
                {selectedNodeId && (
                  <button
                    onClick={() => selectNode(null)}
                    className="text-[9px] font-bold text-slate-500 hover:text-white px-1.5 py-0.5 rounded hover:bg-white/5 transition-colors"
                  >
                    Deselect
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-4 text-left">
                {!selectedNode ? (
                  <div className="flex flex-col items-center justify-center p-6 text-center mt-12 text-slate-500">
                    <Settings className="h-8 w-8 stroke-1 text-slate-600 mb-2 animate-pulse" />
                    <p className="text-xs font-bold">No selection active</p>
                    <p className="text-[10px] mt-1 max-w-[180px] font-medium leading-relaxed">
                      Click any element inside the canvas to inspect and edit its style settings.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <span className="rounded-full bg-violet-600/10 border border-violet-500/20 px-2 py-0.5 text-[8px] font-bold text-violet-400 uppercase tracking-widest">
                        {selectedNode.type}
                      </span>
                      <h3 className="text-xs font-mono text-slate-500 mt-1 select-all">{selectedNode.id}</h3>
                    </div>

                    <div className="border-t border-white/5 pt-4 space-y-5">
                      {!activeComponentSchema ? (
                        <p className="text-[10px] text-slate-500">Metadata schema loading...</p>
                      ) : (
                        activeComponentSchema.fields.map((field) => {
                          const value = selectedNode.props[field.name] ?? field.default;

                          // Text input editor
                          if (field.type === 'text') {
                            return (
                              <div key={field.name} className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                  {field.label}
                                </label>
                                <input
                                  type="text"
                                  value={value}
                                  placeholder={field.placeholder}
                                  onChange={(e) => handleUpdateProp(field.name, e.target.value)}
                                  className="w-full rounded-lg bg-slate-900 border border-white/5 px-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-violet-500"
                                />
                              </div>
                            );
                          }

                          // Textarea input editor
                          if (field.type === 'textarea') {
                            return (
                              <div key={field.name} className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                  {field.label}
                                </label>
                                <textarea
                                  value={value}
                                  placeholder={field.placeholder}
                                  onChange={(e) => handleUpdateProp(field.name, e.target.value)}
                                  rows={3}
                                  className="w-full rounded-lg bg-slate-900 border border-white/5 px-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-violet-500 resize-y"
                                />
                              </div>
                            );
                          }

                          // Selection controllers (alignment, pad levels, theme gradients, or basic select dropdowns)
                          if (field.type === 'select') {
                            // Spacing button grid
                            if (field.name === 'paddingY') {
                              return (
                                <div key={field.name} className="space-y-1.5">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                    {field.label}
                                  </label>
                                  <div className="grid grid-cols-4 gap-1 bg-slate-900 rounded-lg p-0.5 border border-white/5">
                                    {field.options?.map((opt) => (
                                      <button
                                        key={opt.value}
                                        onClick={() => handleUpdateProp(field.name, opt.value)}
                                        className={`rounded-md py-1 text-[9px] font-semibold transition-all ${
                                          value === opt.value
                                            ? 'bg-violet-600 text-white font-bold'
                                            : 'text-slate-400 hover:text-white'
                                        }`}
                                      >
                                        {opt.label.split(' ')[0]}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              );
                            }

                            // Alignment options
                            if (field.name === 'align') {
                              return (
                                <div key={field.name} className="space-y-1.5">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                    {field.label}
                                  </label>
                                  <div className="grid grid-cols-3 gap-1 bg-slate-900 rounded-lg p-0.5 border border-white/5">
                                    {field.options?.map((opt) => (
                                      <button
                                        key={opt.value}
                                        onClick={() => handleUpdateProp(field.name, opt.value)}
                                        className={`rounded-md py-1 text-[9px] font-bold uppercase transition-all ${
                                          value === opt.value
                                            ? 'bg-violet-600 text-white font-black'
                                            : 'text-slate-400 hover:text-white'
                                        }`}
                                      >
                                        {opt.label.replace(' Aligned', '')}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              );
                            }

                            // Gradients options
                            if (field.name === 'bgGradient') {
                              const gradientBgs: Record<string, string> = {
                                'from-slate-950 via-slate-900 to-violet-950/20': 'bg-gradient-to-tr from-slate-950 to-violet-950/40',
                                'from-slate-950 via-slate-900 to-fuchsia-950/20': 'bg-gradient-to-tr from-slate-950 to-fuchsia-950/40',
                                'from-slate-950 via-rose-950/15 to-slate-950': 'bg-gradient-to-tr from-slate-950 to-rose-950/30',
                                'from-slate-950 via-emerald-950/10 to-slate-950': 'bg-gradient-to-tr from-slate-950 to-emerald-950/30',
                                'from-slate-950 to-slate-900': 'bg-gradient-to-tr from-slate-950 to-slate-900',
                                'from-violet-950/20 to-slate-950': 'bg-gradient-to-tr from-violet-950/20 to-slate-950',
                                'from-slate-950 via-violet-950/10 to-slate-950': 'bg-gradient-to-tr from-slate-950 via-violet-950/10 to-slate-950',
                              };

                              return (
                                <div key={field.name} className="space-y-1.5">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                    {field.label}
                                  </label>
                                  <div className="grid grid-cols-2 gap-1.5">
                                    {field.options?.map((opt) => (
                                      <button
                                        key={opt.value}
                                        onClick={() => handleUpdateProp(field.name, opt.value)}
                                        className={`rounded-xl border p-2 text-left transition-all flex items-center gap-2 ${
                                          value === opt.value
                                            ? 'border-violet-600 bg-violet-600/10'
                                            : 'border-white/5 bg-slate-900/30 hover:border-white/10'
                                        }`}
                                      >
                                        <div className={`h-4.5 w-4.5 rounded-md border border-white/10 ${gradientBgs[opt.value] || 'bg-slate-950'}`} />
                                        <span className="text-[9px] font-bold text-slate-300">{opt.label}</span>
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              );
                            }

                            // Standard select dropdown
                            return (
                              <div key={field.name} className="space-y-1">
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                  {field.label}
                                </label>
                                <select
                                  value={value}
                                  onChange={(e) => handleUpdateProp(field.name, e.target.value)}
                                  className="w-full rounded-lg bg-slate-900 border border-white/5 px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-violet-500"
                                >
                                  {field.options?.map((opt) => (
                                    <option key={opt.value} value={opt.value} className="bg-slate-950">
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            );
                          }

                          // List items accordion form editor (e.g. features list or reviews list)
                          if (field.type === 'list') {
                            const listItems = Array.isArray(value) ? value : [];

                            return (
                              <div key={field.name} className="border-t border-white/5 pt-4 space-y-3">
                                <div className="flex items-center justify-between">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                    {field.label}
                                  </label>
                                  <button
                                    onClick={() => {
                                      const newItem: Record<string, any> = {};
                                      field.itemFields?.forEach((childF) => {
                                        newItem[childF.name] = childF.default;
                                      });
                                      handleUpdateProp(field.name, [...listItems, newItem]);
                                    }}
                                    className="text-[9px] bg-violet-600 hover:bg-violet-500 px-2 py-0.5 rounded font-bold text-white flex items-center gap-1 transition-colors"
                                  >
                                    <Plus className="h-2.5 w-2.5" />
                                    Add Item
                                  </button>
                                </div>

                                <div className="space-y-3">
                                  {listItems.map((item: any, idx: number) => (
                                    <div key={idx} className="bg-slate-900/60 rounded-xl p-3 border border-white/5 space-y-2.5 relative group">
                                      <button
                                        onClick={() => {
                                          const list = [...listItems];
                                          list.splice(idx, 1);
                                          handleUpdateProp(field.name, list);
                                        }}
                                        className="absolute top-2 right-2 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-white/5"
                                      >
                                        <X className="h-3 w-3" />
                                      </button>

                                      {field.itemFields?.map((childF) => {
                                        const childVal = item[childF.name] ?? childF.default;

                                        if (childF.type === 'text') {
                                          return (
                                            <div key={childF.name} className="space-y-1">
                                              <input
                                                type="text"
                                                value={childVal}
                                                placeholder={childF.label}
                                                onChange={(e) => {
                                                  const list = [...listItems];
                                                  list[idx] = { ...list[idx], [childF.name]: e.target.value };
                                                  handleUpdateProp(field.name, list);
                                                }}
                                                className="w-full rounded-lg bg-slate-950 border border-white/5 px-2.5 py-1.5 text-xs font-semibold text-white focus:outline-none focus:border-violet-500"
                                              />
                                            </div>
                                          );
                                        }

                                        if (childF.type === 'textarea') {
                                          return (
                                            <div key={childF.name} className="space-y-1">
                                              <textarea
                                                value={childVal}
                                                placeholder={childF.label}
                                                rows={2}
                                                onChange={(e) => {
                                                  const list = [...listItems];
                                                  list[idx] = { ...list[idx], [childF.name]: e.target.value };
                                                  handleUpdateProp(field.name, list);
                                                }}
                                                className="w-full rounded-lg bg-slate-950 border border-white/5 px-2.5 py-1.5 text-xs font-medium text-white focus:outline-none focus:border-violet-500 resize-none"
                                              />
                                            </div>
                                          );
                                        }

                                        if (childF.type === 'select') {
                                          return (
                                            <div key={childF.name} className="flex items-center gap-2 justify-between">
                                              <span className="text-[9px] font-bold text-slate-500">{childF.label}</span>
                                              <select
                                                value={childVal}
                                                onChange={(e) => {
                                                  const list = [...listItems];
                                                  list[idx] = { ...list[idx], [childF.name]: e.target.value };
                                                  handleUpdateProp(field.name, list);
                                                }}
                                                className="rounded bg-slate-950 border border-white/5 px-1.5 py-0.5 text-[9px] font-bold text-white focus:outline-none focus:border-violet-500"
                                              >
                                                {childF.options?.map((opt) => (
                                                  <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                  </option>
                                                ))}
                                              </select>
                                            </div>
                                          );
                                        }

                                        return null;
                                      })}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          }

                          return null;
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* 1. Modal: JSON Schema Inspector */}
      <AnimatePresence>
        {showJsonModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-2xl rounded-2xl border border-white/10 bg-slate-900 p-6 flex flex-col max-h-[80vh] shadow-2xl relative"
            >
              <button
                onClick={() => setShowJsonModal(false)}
                className="absolute top-4 right-4 rounded-lg p-1 hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              
              <h3 className="text-base font-extrabold text-white flex items-center gap-2 mb-4">
                <Code className="h-5 w-5 text-violet-400" />
                Page Schema Schema (JSON)
              </h3>

              <div className="flex-1 overflow-auto rounded-xl border border-white/5 bg-slate-950 p-4">
                <pre className="text-[10px] sm:text-xs text-violet-300 font-mono text-left whitespace-pre-wrap selection:bg-violet-600/30">
                  {JSON.stringify(schema, null, 2)}
                </pre>
              </div>

              <div className="mt-4 flex justify-between items-center">
                <span className="text-[10px] text-slate-500 font-semibold">
                  This JSON drive renders all canvas components in real-time.
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(JSON.stringify(schema, null, 2));
                    addToast('Schema copied to clipboard!', 'success');
                  }}
                  className="rounded-lg bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-500 transition-colors"
                >
                  Copy JSON
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Modal: Full Publish settings and workflow simulation */}
      <PublishModal isOpen={showPublishModal} onClose={() => setShowPublishModal(false)} />
      
      <CommandPalette />
    </div>
  );
};

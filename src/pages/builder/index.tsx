import React, { Suspense, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useBuilderStore } from '@/store/builder';
import type { NodeSchema } from '@/store/builder';
import { useProjectQuery } from '@/hooks/useProjects';
import { useAutosave } from '@/hooks/useAutosave';
import { getComponentFromRegistry } from '@/builder/registry';
import { useBuilderDnd } from '@/builder/dnd';
import { GripVertical, Copy, Trash2, ArrowUp, ArrowDown, Sparkles } from 'lucide-react';

export default function BuilderPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data: project, isLoading, error } = useProjectQuery(projectId);
  const setBuilderSchema = useBuilderStore((s) => s.setSchema);
  const setSaveStatus = useBuilderStore((s) => s.setSaveStatus);

  const schema = useBuilderStore((s) => s.schema);
  const selectedNodeId = useBuilderStore((s) => s.selectedNodeId);
  const selectNode = useBuilderStore((s) => s.selectNode);
  const deleteNode = useBuilderStore((s) => s.deleteNode);
  const duplicateNode = useBuilderStore((s) => s.duplicateNode);
  const isPreviewMode = useBuilderStore((s) => s.isPreviewMode);

  const { sensors, handleDragEnd, moveNode } = useBuilderDnd();

  const lastLoadedProjectId = useRef<string | null>(null);

  // Autosave Engine Hook
  const { status: saveStatus } = useAutosave({
    projectId: projectId || '',
    schema: schema,
    debounceMs: 2000,
  });

  // Sync saveStatus to BuilderStore so Layout can read it
  useEffect(() => {
    setSaveStatus(saveStatus);
  }, [saveStatus, setSaveStatus]);

  // Sync project schema into builder store on mount or switch project
  useEffect(() => {
    if (projectId && project && lastLoadedProjectId.current !== projectId) {
      lastLoadedProjectId.current = projectId;
      
      // Hydrate offline snapshot if it's newer than server (fallback)
      const offlineCache = localStorage.getItem(`sitenova_draft_${projectId}`);
      if (offlineCache) {
        try {
          const { timestamp, schema: cachedSchema } = JSON.parse(offlineCache);
          const serverTime = new Date(project.updatedAt).getTime();
          if (timestamp > serverTime) {
            console.log('Hydrating from offline cache');
            setBuilderSchema(cachedSchema);
            return;
          }
        } catch(e) {}
      }
      
      if (project.schema) {
        setBuilderSchema(project.schema);
      }
    }
  }, [projectId, project, setBuilderSchema]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
        <div className="rounded-2xl bg-slate-900/40 p-4 border border-white/5 mb-4 text-violet-400">
          <Sparkles className="h-8 w-8 animate-pulse" />
        </div>
        <h3 className="text-base font-extrabold text-white">Hydrating Project...</h3>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
        <h3 className="text-base font-extrabold text-red-400">Project Not Found</h3>
      </div>
    );
  }

  if (schema.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
        <div className="rounded-2xl bg-slate-900/40 p-4 border border-white/5 mb-4 text-violet-400">
          <Sparkles className="h-8 w-8 animate-pulse" />
        </div>
        <h3 className="text-base font-extrabold text-white">Your layout is empty</h3>
        <p className="text-xs text-slate-500 font-medium max-w-xs mt-1">
          Click any template component in the left panel to append it and start styling.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen transition-all">
      {isPreviewMode ? (
        // Simple preview mode without borders/toolbars
        <div className="divide-y divide-white/5">
          {schema.map((node) => {
            const Component = getComponentFromRegistry(node.type);
            if (!Component) return null;
            return (
              <Suspense
                key={node.id}
                fallback={<div className="p-12 border border-dashed animate-pulse text-center text-xs text-slate-500">Loading...</div>}
              >
                <Component {...node.props} />
              </Suspense>
            );
          })}
        </div>
      ) : (
        // Interactive builder mode with sortable frames
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={schema.map((n) => n.id)} strategy={verticalListSortingStrategy}>
            <div className="relative divide-y divide-white/5">
              {schema.map((node, index) => (
                <SortableCanvasSection
                  key={node.id}
                  node={node}
                  index={index}
                  totalCount={schema.length}
                  isSelected={selectedNodeId === node.id}
                  onSelect={() => selectNode(node.id)}
                  onDelete={(e) => {
                    e.stopPropagation();
                    deleteNode(node.id);
                  }}
                  onDuplicate={(e) => {
                    e.stopPropagation();
                    duplicateNode(node.id);
                  }}
                  onMoveUp={(e) => moveNode(node.id, 'up', e)}
                  onMoveDown={(e) => moveNode(node.id, 'down', e)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}

// Separate component for DnD sortable wrapper
interface SortableSectionProps {
  node: NodeSchema;
  index: number;
  totalCount: number;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: (e: React.MouseEvent) => void;
  onDuplicate: (e: React.MouseEvent) => void;
  onMoveUp: (e: React.MouseEvent) => void;
  onMoveDown: (e: React.MouseEvent) => void;
}

function SortableCanvasSection({
  node,
  index,
  totalCount,
  isSelected,
  onSelect,
  onDelete,
  onDuplicate,
  onMoveUp,
  onMoveDown,
}: SortableSectionProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: node.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const Component = getComponentFromRegistry(node.type);

  // Friendly human readable label
  const label = node.type.replace('Section', '');

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onSelect}
      className={`relative group cursor-pointer border-t first:border-t-0 border-white/5 transition-all ${
        isSelected
          ? 'ring-2 ring-violet-500 ring-inset z-20'
          : 'hover:ring-1 hover:ring-violet-500/40'
      }`}
    >
      {/* Component Visual Label Badge */}
      <div className="absolute top-2 left-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <span className="rounded-md bg-violet-600 px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider shadow-md">
          {label}
        </span>
      </div>

      {/* Action floating bar on top right */}
      <div
        className={`absolute top-2 right-2 z-30 flex items-center gap-1 rounded-lg bg-slate-950/80 border border-white/10 p-1 backdrop-blur-md shadow-lg transition-opacity duration-200 ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        onClick={(e) => e.stopPropagation()} // Prevent selecting the node when clicking toolbar buttons
      >
        {/* Drag Handle */}
        <button
          {...attributes}
          {...listeners}
          title="Drag to reorder"
          className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-grab active:cursor-grabbing"
        >
          <GripVertical className="h-3 w-3" />
        </button>

        {/* Up Arrow */}
        <button
          onClick={onMoveUp}
          disabled={index === 0}
          title="Move section up"
          className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowUp className="h-3 w-3" />
        </button>

        {/* Down Arrow */}
        <button
          onClick={onMoveDown}
          disabled={index === totalCount - 1}
          title="Move section down"
          className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowDown className="h-3 w-3" />
        </button>

        <div className="w-px h-3 bg-white/10 mx-0.5" />

        {/* Duplicate */}
        <button
          onClick={onDuplicate}
          title="Duplicate section"
          className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
        >
          <Copy className="h-3 w-3" />
        </button>

        {/* Delete */}
        <button
          onClick={onDelete}
          title="Delete section"
          className="rounded-md p-1 text-red-400 hover:bg-red-500/20 hover:text-red-300"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>

      {/* Loaded Component visual render */}
      <div className="pointer-events-none select-none">
        {Component ? (
          <Suspense fallback={<div className="p-12 text-center animate-pulse text-xs text-slate-500 font-medium">Loading component...</div>}>
            <Component {...node.props} />
          </Suspense>
        ) : (
          <div className="p-6 bg-amber-500/10 text-amber-500 text-xs font-bold text-center">
            Component type "{node.type}" not configured.
          </div>
        )}
      </div>
    </div>
  );
}

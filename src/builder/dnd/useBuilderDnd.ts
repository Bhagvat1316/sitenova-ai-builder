import {
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { useBuilderStore } from '@/store/builder';

export function useBuilderDnd() {
  const schema = useBuilderStore((state) => state.schema);
  const setSchema = useBuilderStore((state) => state.setSchema);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Triggers drag only after moving 8px, allows clicking handles/buttons normally
      },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = schema.findIndex((item) => item.id === active.id);
      const newIndex = schema.findIndex((item) => item.id === over.id);
      const newSchema = arrayMove(schema, oldIndex, newIndex);
      setSchema(newSchema);
    }
  };

  const moveNode = (nodeId: string, direction: 'up' | 'down', e: React.MouseEvent) => {
    e.stopPropagation();
    const index = schema.findIndex((n) => n.id === nodeId);
    if (index === -1) return;
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= schema.length) return;

    const newSchema = [...schema];
    const [removed] = newSchema.splice(index, 1);
    newSchema.splice(newIndex, 0, removed);
    setSchema(newSchema);
  };

  return {
    sensors,
    handleDragEnd,
    moveNode,
  };
}

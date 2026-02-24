/**
 * Drag and Drop Exercise Component
 * 
 * Students drag items to correct drop zones (simplified version for MVP)
 */

'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface DraggableItem {
  id: string;
  content: string;
  type?: 'text' | 'image' | 'emoji';
}

interface DropZone {
  id: string;
  label: string;
}

interface DragDropExerciseProps {
  items: DraggableItem[];
  dropZones: DropZone[];
  mappings: Record<string, string>; // itemId -> zoneId
  onMappingsChange: (mappings: Record<string, string>) => void;
  disabled?: boolean;
  className?: string;
}

export function DragAndDropExercise({
  items,
  dropZones,
  mappings,
  onMappingsChange,
  disabled = false,
  className,
}: DragDropExerciseProps) {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const handleDragStart = (itemId: string) => {
    if (!disabled) {
      setDraggedItem(itemId);
    }
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleDrop = (zoneId: string) => {
    if (draggedItem && !disabled) {
      const newMappings = { ...mappings };
      
      // Remove item from previous zone
      Object.keys(newMappings).forEach((key) => {
        if (newMappings[key] === draggedItem) {
          delete newMappings[key];
        }
      });
      
      // Add to new zone
      newMappings[draggedItem] = zoneId;
      onMappingsChange(newMappings);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const getItemsInZone = (zoneId: string) => {
    return Object.entries(mappings)
      .filter(([_, zone]) => zone === zoneId)
      .map(([itemId]) => items.find((item) => item.id === itemId))
      .filter((item): item is DraggableItem => item !== undefined);
  };

  const getUnplacedItems = () => {
    const placedItemIds = Object.keys(mappings);
    return items.filter((item) => !placedItemIds.includes(item.id));
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Unplaced items */}
      <div className="bg-grade1Nordic-snow/50 rounded-2xl p-6 border-2 border-dashed border-grade1Nordic-mist">
        <p className="text-sm text-grade1Nordic-stone mb-4">Træk elementerne:</p>
        <div className="flex flex-wrap gap-3">
          {getUnplacedItems().map((item) => (
            <DraggableItemComponent
              key={item.id}
              item={item}
              disabled={disabled}
              onDragStart={() => handleDragStart(item.id)}
              onDragEnd={handleDragEnd}
            />
          ))}
        </div>
      </div>

      {/* Drop zones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dropZones.map((zone) => (
          <div
            key={zone.id}
            onDrop={() => handleDrop(zone.id)}
            onDragOver={handleDragOver}
            className={cn(
              'min-h-[120px] p-6 rounded-2xl border-2 border-dashed',
              'transition-all duration-200',
              draggedItem ? 'border-grade1Nordic-blue bg-grade1Nordic-blue/5' : 'border-grade1Nordic-mist bg-white',
              'flex flex-col gap-3'
            )}
          >
            <p className="text-sm font-medium text-grade1Nordic-stone">{zone.label}</p>
            <div className="flex flex-wrap gap-2">
              {getItemsInZone(zone.id).map((item) => (
                <DraggableItemComponent
                  key={item.id}
                  item={item}
                  disabled={disabled}
                  onDragStart={() => handleDragStart(item.id)}
                  onDragEnd={handleDragEnd}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface DraggableItemComponentProps {
  item: DraggableItem;
  disabled: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
}

function DraggableItemComponent({
  item,
  disabled,
  onDragStart,
  onDragEnd,
}: DraggableItemComponentProps) {
  return (
    <div
      draggable={!disabled}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className={cn(
        'px-4 py-2 rounded-xl border-2 border-grade1Nordic-blue bg-white',
        'text-grade1Nordic-charcoal font-medium',
        'cursor-move select-none',
        'transition-all duration-200',
        'hover:shadow-md',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      {item.type === 'emoji' ? (
        <span className="text-2xl">{item.content}</span>
      ) : (
        <span>{item.content}</span>
      )}
    </div>
  );
}

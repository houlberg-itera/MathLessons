/**
 * Exercise Question Card Component
 * 
 * Display the question text and visual elements
 */

'use client';

import { cn } from '@/lib/utils';

interface VisualElement {
  type: 'emoji' | 'image' | 'svg';
  content: string; // Emoji string or URL
  count?: number; // For repeated elements
  alt?: string; // Accessibility text
}

interface ExerciseQuestionCardProps {
  questionText: string; // e.g., "Hvor mange æbler er der?"
  visualElements?: VisualElement[]; // Optional images, emojis, etc.
  className?: string;
}

export function ExerciseQuestionCard({
  questionText,
  visualElements,
  className,
}: ExerciseQuestionCardProps) {
  return (
    <div
      className={cn(
        'bg-grade1Nordic-birch border border-grade1Nordic-mist',
        'rounded-3xl p-8 mb-6',
        className
      )}
    >
      <p className="text-grade1Nordic-charcoal text-lg leading-relaxed text-center mb-6">
        {questionText}
      </p>

      {visualElements && visualElements.length > 0 && (
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {visualElements.map((element, idx) => (
            <VisualElement key={idx} element={element} />
          ))}
        </div>
      )}
    </div>
  );
}

function VisualElement({ element }: { element: VisualElement }) {
  const { type, content, count = 1, alt } = element;

  if (type === 'emoji') {
    // Repeat emoji if count > 1
    return (
      <div className="flex gap-2">
        {Array.from({ length: count }).map((_, i) => (
          <span key={i} className="text-4xl" role="img" aria-label={alt || 'emoji'}>
            {content}
          </span>
        ))}
      </div>
    );
  }

  if (type === 'image') {
    return (
      <img
        src={content}
        alt={alt || 'Question image'}
        className="max-w-xs w-full h-auto rounded-xl"
      />
    );
  }

  if (type === 'svg') {
    return (
      <div
        className="max-w-xs"
        dangerouslySetInnerHTML={{ __html: content }}
        aria-label={alt || 'Visual element'}
      />
    );
  }

  return null;
}

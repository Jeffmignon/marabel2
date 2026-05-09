"use client";

interface ResizeHandleProps {
  onMouseDown: (e: React.MouseEvent) => void;
  ariaLabel?: string;
}

export function ResizeHandle({ onMouseDown, ariaLabel = "Resize" }: ResizeHandleProps) {
  return (
    <div className="relative w-px shrink-0 bg-line" role="separator" aria-orientation="vertical">
      <button
        aria-label={ariaLabel}
        onMouseDown={onMouseDown}
        className="absolute inset-y-0 -left-1 -right-1 z-10 cursor-col-resize transition-colors hover:bg-accent/15 active:bg-accent/25"
        tabIndex={-1}
      />
    </div>
  );
}

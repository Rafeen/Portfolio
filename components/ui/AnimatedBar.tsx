"use client";

/**
 * Animated gradient bar
 * Displays smooth red-purple gradient flowing left to right
 */
export function AnimatedBar() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-1 overflow-hidden">
      <div 
        className="h-full w-[200%] animate-gradient-x"
        style={{
          background: 'linear-gradient(90deg, #ef4444 0%, #3b82f6 17%, #8b5cf6 33%, #ec4899 50%, #ef4444 67%, #3b82f6 83%, #ef4444 100%)'
        }}
      />
    </div>
  );
}

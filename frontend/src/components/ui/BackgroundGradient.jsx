import { useRef, useEffect } from "react";
import { cn } from "../../lib/utils";

export default function BackgroundGradient({
  children,
  className,
  containerClassName,
  animate = true,
}) {
  const interactiveRef = useRef(null);

  useEffect(() => {
    if (!animate) return;
    const el = interactiveRef.current;
    if (!el) return;

    let animationId;
    let angle = 0;

    const rotate = () => {
      angle = (angle + 0.5) % 360;
      el.style.setProperty("--angle", `${angle}deg`);
      animationId = requestAnimationFrame(rotate);
    };

    animationId = requestAnimationFrame(rotate);
    return () => cancelAnimationFrame(animationId);
  }, [animate]);

  return (
    <div className={cn("relative p-[1px] rounded-2xl group", containerClassName)}>
      {/* Animated gradient border */}
      <div
        ref={interactiveRef}
        className="absolute inset-0 rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "conic-gradient(from var(--angle, 0deg), #d4af37, #0d9488, #7c3aed, #d4af37)",
        }}
      />
      {/* Content */}
      <div
        className={cn(
          "relative rounded-2xl bg-[#111827] z-10",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}

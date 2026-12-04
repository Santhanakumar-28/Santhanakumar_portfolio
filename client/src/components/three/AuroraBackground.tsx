import React from 'react';

export const AuroraBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dark Space Gradient */}
      <div className="absolute inset-0 bg-[#030014] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.25),rgba(255,255,255,0))]" />

      {/* Moonlit Top Glow (radial gradient avoids expensive CSS blur filter repaints) */}
      <div
        className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[700px] sm:w-[1000px] h-[550px] rounded-full animate-aurora-1 will-change-transform pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(147,51,234,0.12) 45%, transparent 72%)',
        }}
      />

      {/* Secondary Aurora Ambient Sphere */}
      <div
        className="absolute top-[30%] right-[-12%] w-[620px] h-[620px] rounded-full animate-aurora-2 will-change-transform pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(147,51,234,0.16) 0%, rgba(6,182,212,0.08) 45%, transparent 70%)',
        }}
      />

      {/* Bottom Subtle Cyan Moonlight */}
      <div
        className="absolute bottom-[-15%] left-[-10%] w-[680px] h-[500px] rounded-full animate-aurora-1 will-change-transform pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(8,145,178,0.16) 0%, rgba(79,70,229,0.08) 45%, transparent 70%)',
        }}
      />

      {/* Subtle Grid Lines Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
    </div>
  );
};

import React from 'react';
import terraceAnimation from '../../assets/videos/greengrow-terrace-animation.webm';

const leafPath = 'M50 4C25 14 9 34 8 58c-1 18 12 31 29 28 23-4 39-31 13-82ZM37 77c4-21 11-39 22-55';

export const GardenBackground: React.FC = () => (
  <div aria-hidden="true" className="bg-garden-pattern pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#F1F1E6] via-[#E4EFE6] to-[#F3EEE0]">
    <video className="garden-background-video absolute inset-0 h-full w-full object-cover opacity-35 saturate-75" autoPlay loop muted playsInline>
      <source src={terraceAnimation} type="video/webm" />
    </video>
    <div className="garden-sunbeam absolute inset-[-25%]" />
    <div className="ambient-orb ambient-orb-one absolute -left-24 top-[12%] h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl" />
    <div className="ambient-orb ambient-orb-two absolute right-[4%] top-[36%] h-96 w-96 rounded-full bg-lime-200/30 blur-3xl" />
    <div className="ambient-orb ambient-orb-three absolute bottom-[-8rem] left-[38%] h-96 w-96 rounded-full bg-amber-100/40 blur-3xl" />

    <span className="garden-mote garden-mote-one absolute left-[14%] top-[34%] h-2 w-2 rounded-full bg-emerald-300/60 blur-[1px]" />
    <span className="garden-mote garden-mote-two absolute left-[47%] top-[18%] h-1.5 w-1.5 rounded-full bg-amber-300/70 blur-[1px]" />
    <span className="garden-mote garden-mote-three absolute right-[17%] top-[54%] h-2 w-2 rounded-full bg-lime-300/60 blur-[1px]" />
    <span className="garden-mote garden-mote-four absolute left-[69%] top-[82%] h-1.5 w-1.5 rounded-full bg-emerald-300/60 blur-[1px]" />
    <span className="garden-mote garden-mote-five absolute left-[31%] top-[71%] h-1.5 w-1.5 rounded-full bg-amber-200/70 blur-[1px]" />

    <svg className="leaf-silhouette leaf-silhouette-one absolute left-[7%] top-[18%] h-24 w-24 text-emerald-800/[0.06]" viewBox="0 0 100 100" fill="currentColor"><path d={leafPath} /></svg>
    <svg className="leaf-silhouette leaf-silhouette-two absolute right-[9%] top-[27%] h-32 w-32 text-emerald-800/[0.06]" viewBox="0 0 100 100" fill="currentColor"><path d={leafPath} /></svg>
    <svg className="leaf-silhouette leaf-silhouette-three absolute left-[18%] top-[62%] h-20 w-20 text-emerald-800/[0.06]" viewBox="0 0 100 100" fill="currentColor"><path d={leafPath} /></svg>
    <svg className="leaf-silhouette leaf-silhouette-four absolute right-[22%] top-[72%] h-28 w-28 text-emerald-800/[0.06]" viewBox="0 0 100 100" fill="currentColor"><path d={leafPath} /></svg>
    <svg className="leaf-silhouette leaf-silhouette-five absolute right-[4%] top-[88%] h-16 w-16 text-emerald-800/[0.06]" viewBox="0 0 100 100" fill="currentColor"><path d={leafPath} /></svg>
  </div>
);

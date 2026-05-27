"use client";

import { type ReactNode } from "react";
import { StudioRail } from "@/components/marketplace/StudioRail";

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full">
      <StudioRail />
      <div className="flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

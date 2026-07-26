"use client";

import { createContext, useContext, useState } from "react";
import { PanelSidebar } from "@/components/panel/sidebar";

const PanelLayoutContext = createContext<{ onMenuClick: () => void }>({
  onMenuClick: () => {},
});

export function usePanelLayout() {
  return useContext(PanelLayoutContext);
}

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <PanelLayoutContext.Provider value={{ onMenuClick: () => setSidebarOpen(true) }}>
      <div className="flex min-h-screen bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/50">
        <PanelSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex min-w-0 flex-1 flex-col">
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </PanelLayoutContext.Provider>
  );
}

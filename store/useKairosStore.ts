import { create } from "zustand";
import { persist } from "zustand/middleware";

interface KairosStore {
  // Global AI/CRM toggles
  aiEngineEnabled: boolean;
  crmEnabled: boolean;
  toggleAiEngine: () => void;
  toggleCrm: () => void;

  // Sidebar state
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;

  // Active bot/connection
  activeBotId: string | null;
  setActiveBotId: (id: string | null) => void;

  // Notifications
  notificationCount: number;
  setNotificationCount: (count: number) => void;
}

export const useKairosStore = create<KairosStore>()(
  persist(
    (set) => ({
      aiEngineEnabled: true,
      crmEnabled: true,
      toggleAiEngine: () =>
        set((state) => ({ aiEngineEnabled: !state.aiEngineEnabled })),
      toggleCrm: () =>
        set((state) => ({ crmEnabled: !state.crmEnabled })),

      sidebarCollapsed: false,
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

      activeBotId: null,
      setActiveBotId: (id) => set({ activeBotId: id }),

      notificationCount: 3,
      setNotificationCount: (count) => set({ notificationCount: count }),
    }),
    {
      name: "kairos-store",
      partialize: (state) => ({
        aiEngineEnabled: state.aiEngineEnabled,
        crmEnabled: state.crmEnabled,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
);

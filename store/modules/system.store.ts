import { create } from "zustand";

export type ModuleType =
  | "boot"
  | "hub"
  | "software"
  | "gamedev"
  | "journey"
  | "skills"
  | "contact";

interface SystemState {
  isBootCompleted: boolean;

  isLoading: boolean;

  currentModule: ModuleType;

  finishBoot: () => void;

  setLoading: (loading: boolean) => void;

  setModule: (module: ModuleType) => void;
}

export const useSystemStore = create<SystemState>((set) => ({
  isBootCompleted: false,

  isLoading: true,

  currentModule: "boot",

  finishBoot: () =>
    set({
      isBootCompleted: true,
      currentModule: "hub",
    }),

  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),

  setModule: (module) =>
    set({
      currentModule: module,
    }),
}));
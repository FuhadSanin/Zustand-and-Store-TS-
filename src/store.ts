import { create } from "zustand";

interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () =>
    set((state) => ({
      count: state.count + 1,
    })),
  decrement: () =>
    set((state) => {
      if (state.count === 0) {
        return { count: 0 };
      }
      return { count: state.count - 1 };
    }),
}));

// For user

interface UserState {
  name: string;
  permission: string[];
  is_authenticated?: boolean;
  login?: (name: string, password: string) => void; // ? is used to make it optional
  logout?: () => void;
  hasPermission?: (perm: string) => boolean;
}

export const useUserStore = create<UserState>((set, get) => ({
  name: "Guest",
  permission: [],
  login: (name: string, password: string) => {
    if (name === "admin" && password === "admin") {
      set({ name: "Admin", permission: ["read", "write"] , is_authenticated: true});
    } else {
      set({ name, permission: ["read"], is_authenticated: true });
    }
  },
  logout: () =>
    set(() => ({
      name: "Guest",
      permission: [],
      is_authenticated: false,
    })),
    hasPermission: (perm: string) => get().permission.includes(perm),

}));
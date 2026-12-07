import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useProfileStore } from "@/store/profileStore";

export type AuthUser = {
  role: "admin" | "student";
  id: string;
  name: string;
  email: string;
  department?: string;
};

type State = {
  currentUser: AuthUser | null;
  token: string | null;
};
type Actions = {
  setSession: (user: AuthUser, token: string) => void;
  logout: () => void;
};

export const useAuthStore = create<State & Actions>()(
  persist(
    (set) => ({
      currentUser: null,
      token: null,
      setSession: (currentUser, token) => set({ currentUser, token }),
      logout: () => {
        set({ currentUser: null, token: null });
        useProfileStore.getState().clearProfiles();

        // Remove persisted user data as well as clearing the in-memory stores.
        useAuthStore.persist.clearStorage();
        useProfileStore.persist.clearStorage();
      },
    }),
    { name: "libraryhub-auth" },
  ),
);

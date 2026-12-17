import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import i18n, { updateDocumentDirection } from '../i18n/config';

export type AppTheme = 'light' | 'dark';
export type AppLanguage = 'en' | 'ur';

interface UIState {
  theme: AppTheme;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  language: AppLanguage;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setLanguage: (lang: AppLanguage) => void;
}

const applyThemeToDOM = (theme: AppTheme) => {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
};

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      sidebarCollapsed: false,
      mobileMenuOpen: false,
      language: 'en',

      setTheme: (theme) => {
        applyThemeToDOM(theme);
        set({ theme });
      },

      toggleTheme: () => {
        const nextTheme = get().theme === 'light' ? 'dark' : 'light';
        applyThemeToDOM(nextTheme);
        set({ theme: nextTheme });
      },

      toggleSidebar: () => {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
      },

      setSidebarCollapsed: (sidebarCollapsed) => {
        set({ sidebarCollapsed });
      },

      setMobileMenuOpen: (mobileMenuOpen) => {
        set({ mobileMenuOpen });
      },

      setLanguage: (lang) => {
        i18n.changeLanguage(lang);
        updateDocumentDirection(lang);
        set({ language: lang });
      },
    }),
    {
      name: 'healthcare-ui-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyThemeToDOM(state.theme);
          updateDocumentDirection(state.language);
        }
      },
    }
  )
);

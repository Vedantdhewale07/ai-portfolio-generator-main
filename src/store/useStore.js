import { create } from 'zustand'

export const useStore = create((set) => ({
  // Auth state
  isAuthenticated: false,
  user: null,
  login: (email, password) => set({ isAuthenticated: true, user: { email } }),
  logout: () => set({ isAuthenticated: false, user: null }),
  signup: (email, password) => set({ isAuthenticated: true, user: { email } }),

  // Portfolio state
  portfolio: {
    name: '',
    bio: '',
    profileImage: '',
    skills: [],
    projects: [],
    socialLinks: [],
    email: '',
    phone: '',
  },
  updatePortfolio: (portfolio) => set({ portfolio }),

  // Template state
  selectedTemplate: 'minimal',
  setTemplate: (template) => set({ selectedTemplate: template }),

  // Theme state
  isDarkMode: true,
  primaryColor: '#58a6ff',
  fontFamily: 'sans',
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  setPrimaryColor: (color) => set({ primaryColor: color }),
  setFontFamily: (font) => set({ fontFamily: font }),

  // UI state
  showPreview: true,
  showSidebar: true,
  setShowPreview: (show) => set({ showPreview: show }),
  setShowSidebar: (show) => set({ showSidebar: show }),
}))

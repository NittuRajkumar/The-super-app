import create from 'zustand'
import { persist } from 'zustand/middleware'

const initialState = {
  user: {
    name: '',
    username: '',
    email: '',
    mobile: '',
  },
  categories: [],
  notes: '',
  selectedMovie: null,
}

const useStore = create(
  persist(
    (set) => ({
      ...initialState,
      setUser: (user) => set({ user }),
      setCategories: (categories) => set({ categories }),
      setNotes: (notes) => set({ notes }),
      setSelectedMovie: (selectedMovie) => set({ selectedMovie }),
      resetStore: () => set(initialState),
    }),
    {
      name: 'super-app-store',
      partialize: (state) => ({ notes: state.notes }),
    }
  )
)

export default useStore

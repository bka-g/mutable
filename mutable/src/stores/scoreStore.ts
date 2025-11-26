import { create } from 'zustand';
import type { ScoreState, Note, Measure } from '../types/music';

export const useScoreStore = create<ScoreState>((set) => ({
  measures: [
    {
      id: 'measure-1',
      timeSignature: { beats: 4, noteValue: 4 },
      notes: []
    }
  ],
  selectedNoteId: null,
  currentDuration: 'q',
  
  addNote: (measureId, note) => set((state) => ({
    measures: state.measures.map(m => 
      m.id === measureId 
        ? { ...m, notes: [...m.notes, { ...note, id: `note-${Date.now()}` }] }
        : m
    )
  })),
  
  removeNote: (measureId, noteId) => set((state) => ({
    measures: state.measures.map(m =>
      m.id === measureId
        ? { ...m, notes: m.notes.filter(n => n.id !== noteId) }
        : m
    )
  })),
  
  setSelectedNote: (noteId) => set({ selectedNoteId: noteId }),
  setCurrentDuration: (duration) => set({ currentDuration: duration })
}));
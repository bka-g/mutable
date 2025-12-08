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
  
  addNote: (measureId, note) => set((state) => {
    const durationValues: { [key: string]: number } = {
      'w': 4, 'h': 2, 'q': 1, '8': 0.5, '16': 0.25
    };
    
    // Trouver la dernière mesure
    let lastMeasure = state.measures[state.measures.length - 1];
    
    // Calculer la durée totale de la dernière mesure
    let totalDuration = lastMeasure.notes.reduce(
      (sum, n) => sum + (durationValues[n.duration] || 1), 
      0
    );
    
    const noteDuration = durationValues[note.duration] || 1;
    const beatsPerMeasure = lastMeasure.timeSignature.beats;
    
    // Si la note dépasse la mesure actuelle, créer une nouvelle mesure
    if (totalDuration + noteDuration > beatsPerMeasure) {
      const newMeasure: Measure = {
        id: `measure-${Date.now()}`,
        timeSignature: { beats: 4, noteValue: 4 },
        notes: [{ ...note, id: `note-${Date.now()}` }]
      };
      return {
        measures: [...state.measures, newMeasure]
      };
    }
    
    // Sinon, ajouter la note à la dernière mesure
    return {
      measures: state.measures.map((m, idx) => 
        idx === state.measures.length - 1
          ? { ...m, notes: [...m.notes, { ...note, id: `note-${Date.now()}` }] }
          : m
      )
    };
  }),
  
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

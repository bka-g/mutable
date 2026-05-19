import { create } from 'zustand';
import type { ScoreState, Note, Measure } from '../types/music';

const DURATION_VALUES: Record<string, number> = {
  w: 4,    // Ronde
  h: 2,    // Blanche
  q: 1,    // Noire
  '8': 0.5,  // Croche
  '16': 0.25, // Double-croche
};

export const useScoreStore = create<ScoreState>((set) => ({
  measures: [
    {
      id: 'measure-1',
      timeSignature: { beats: 4, noteValue: 4 },
      notes: [],
    },
  ],
  selectedNoteId: null,
  currentDuration: 'q',

  addNote: (_measureId, note) =>
    set((state) => {
      const lastMeasure = state.measures[state.measures.length - 1];
      const totalDuration = lastMeasure.notes.reduce(
        (sum, n) => sum + (DURATION_VALUES[n.duration] ?? 1),
        0
      );
      const noteDuration = DURATION_VALUES[note.duration] ?? 1;
      const beatsPerMeasure = lastMeasure.timeSignature.beats;

      const newNote: Note = { ...note, id: `note-${Date.now()}` };

      // La note dépasse la mesure courante → nouvelle mesure
      if (totalDuration + noteDuration > beatsPerMeasure) {
        const newMeasure: Measure = {
          id: `measure-${Date.now()}`,
          timeSignature: { beats: 4, noteValue: 4 },
          notes: [newNote],
        };
        return { measures: [...state.measures, newMeasure] };
      }

      // Ajouter à la dernière mesure
      return {
        measures: state.measures.map((m, idx) =>
          idx === state.measures.length - 1
            ? { ...m, notes: [...m.notes, newNote] }
            : m
        ),
      };
    }),

  removeNote: (measureId, noteId) =>
    set((state) => ({
      measures: state.measures.map((m) =>
        m.id === measureId
          ? { ...m, notes: m.notes.filter((n) => n.id !== noteId) }
          : m
      ),
    })),

  setSelectedNote: (noteId) => set({ selectedNoteId: noteId }),
  setCurrentDuration: (duration) => set({ currentDuration: duration }),
}));

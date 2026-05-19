export interface Note {
  id: string;
  pitch: string;
  duration: string;
  fret?: number;
  string?: number;
}

export interface Measure {
  id: string;
  timeSignature: { beats: number; noteValue: number };
  notes: Note[];
}

export interface Score {
  id: string;
  title: string;
  instrument: 'guitar' | 'bass' | 'ukulele';
  tuning: string[];
  measures: Measure[];
}

export interface ScoreState {
  measures: Measure[];
  selectedNoteId: string | null;
  currentDuration: string;
  addNote: (measureId: string, note: Omit<Note, 'id'>) => void;
  removeNote: (measureId: string, noteId: string) => void;
  setSelectedNote: (noteId: string | null) => void;
  setCurrentDuration: (duration: string) => void;
}

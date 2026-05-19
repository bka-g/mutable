import { useScoreStore } from '../../stores/scoreStore';

const STRINGS = [
  { string: 1, openNote: 'E/5', name: 'Mi' },
  { string: 2, openNote: 'B/4', name: 'Si' },
  { string: 3, openNote: 'G/4', name: 'Sol' },
  { string: 4, openNote: 'D/4', name: 'Ré' },
  { string: 5, openNote: 'A/3', name: 'La' },
  { string: 6, openNote: 'E/3', name: 'Mi' },
];

const CHROMATIC = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FRETS = Array.from({ length: 13 }, (_, i) => i); // 0–12

function getNoteAtFret(openNote: string, fret: number): string {
  const [note, octave] = openNote.split('/');
  let noteIndex = CHROMATIC.indexOf(note);
  let newOctave = parseInt(octave);

  noteIndex += fret;
  while (noteIndex >= 12) {
    noteIndex -= 12;
    newOctave++;
  }

  return `${CHROMATIC[noteIndex]}/${newOctave}`;
}

export function NotePicker() {
  const { currentDuration, addNote } = useScoreStore();

  const handleNoteClick = (string: number, fret: number, openNote: string) => {
    addNote('', {
      pitch: getNoteAtFret(openNote, fret),
      duration: currentDuration,
      fret,
      string,
    });
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h3 className="text-white text-sm font-semibold mb-3">Sélectionner une note</h3>
      <div className="space-y-1">
        {STRINGS.map((s) => (
          <div key={s.string} className="flex items-center gap-2">
            <span className="text-gray-400 text-xs w-8">{s.name}</span>
            <div className="flex gap-1">
              {FRETS.map((f) => (
                <button
                  key={f}
                  onClick={() => handleNoteClick(s.string, f, s.openNote)}
                  className="w-8 h-8 bg-gray-700 hover:bg-blue-600 text-white text-xs rounded transition-colors"
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

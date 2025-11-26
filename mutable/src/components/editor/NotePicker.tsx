import { useScoreStore } from '../../stores/scoreStore';

export function NotePicker() {
  const { currentDuration, addNote } = useScoreStore();
  
  const strings = [
    { string: 1, openNote: 'E/5', name: 'Mi' },
    { string: 2, openNote: 'B/4', name: 'Si' },
    { string: 3, openNote: 'G/4', name: 'Sol' },
    { string: 4, openNote: 'D/4', name: 'Ré' },
    { string: 5, openNote: 'A/3', name: 'La' },
    { string: 6, openNote: 'E/3', name: 'Mi' }
  ];
  
  const frets = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  
  const getNoteAtFret = (openNote: string, fret: number): string => {
    const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const [note, octave] = openNote.split('/');
    let noteIndex = notes.indexOf(note);
    let newOctave = parseInt(octave);
    
    noteIndex += fret;
    while (noteIndex >= 12) {
      noteIndex -= 12;
      newOctave++;
    }
    
    return `${notes[noteIndex]}/${newOctave}`;
  };
  
  const handleNoteClick = (string: number, fret: number, openNote: string) => {
    const pitch = getNoteAtFret(openNote, fret);
    addNote('measure-1', {
      pitch,
      duration: currentDuration,
      fret,
      string
    });
  };
  
  return (
    <div className="bg-gray-800 p-4 rounded-lg mb-4">
      <h3 className="text-white text-sm font-semibold mb-3">Sélectionner une note</h3>
      <div className="space-y-1">
        {strings.map(s => (
          <div key={s.string} className="flex items-center gap-2">
            <span className="text-gray-400 text-xs w-8">{s.name}</span>
            <div className="flex gap-1">
              {frets.map(f => (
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
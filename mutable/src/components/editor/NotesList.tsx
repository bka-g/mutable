import { useScoreStore } from '../../stores/scoreStore';

export function NotesList() {
  const { measures, removeNote } = useScoreStore();
  const measure = measures[0];
  
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h3 className="text-white text-sm font-semibold mb-2">Notes ({measure.notes.length})</h3>
      {measure.notes.length === 0 ? (
        <p className="text-gray-500 text-sm">Aucune note ajoutée</p>
      ) : (
        <div className="space-y-1 max-h-40 overflow-y-auto">
          {measure.notes.map((note, idx) => (
            <div key={note.id} className="flex items-center justify-between bg-gray-700 p-2 rounded">
              <span className="text-gray-300 text-sm">
                #{idx + 1}: Corde {note.string} - Frette {note.fret} ({note.pitch})
              </span>
              <button
                onClick={() => removeNote('measure-1', note.id)}
                className="text-red-400 hover:text-red-300 text-xs"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
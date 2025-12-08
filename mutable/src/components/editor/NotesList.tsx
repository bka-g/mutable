import { useScoreStore } from '../../stores/scoreStore';

export function NotesList() {
  const { measures, removeNote } = useScoreStore();
  
  const totalNotes = measures.reduce((sum, m) => sum + m.notes.length, 0);
  
  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <h3 className="text-white text-sm font-semibold mb-2">
        Notes ({totalNotes}) - {measures.length} mesure{measures.length > 1 ? 's' : ''}
      </h3>
      {totalNotes === 0 ? (
        <p className="text-gray-500 text-sm">Aucune note ajoutée</p>
      ) : (
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {measures.map((measure, measureIdx) => (
            <div key={measure.id}>
              {measure.notes.length > 0 && (
                <>
                  <div className="text-blue-400 text-xs font-semibold mb-1">
                    Mesure {measureIdx + 1}
                  </div>
                  {measure.notes.map((note, idx) => (
                    <div key={note.id} className="flex items-center justify-between bg-gray-700 p-2 rounded mb-1">
                      <span className="text-gray-300 text-sm">
                        #{idx + 1}: Corde {note.string} - Frette {note.fret} ({note.pitch})
                      </span>
                      <button
                        onClick={() => removeNote(measure.id, note.id)}
                        className="text-red-400 hover:text-red-300 text-xs"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
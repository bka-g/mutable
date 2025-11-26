import { useScoreStore } from '../../stores/scoreStore';

export function Toolbar() {
  const { currentDuration, setCurrentDuration } = useScoreStore();
  
  const durations = [
    { value: 'w', label: '𝅝', name: 'Ronde' },
    { value: 'h', label: '𝅗𝅥', name: 'Blanche' },
    { value: 'q', label: '♩', name: 'Noire' },
    { value: '8', label: '♪', name: 'Croche' },
    { value: '16', label: '𝅘𝅥𝅯', name: 'Double-croche' }
  ];
  
  return (
    <div className="bg-gray-800 p-4 rounded-lg mb-4">
      <h3 className="text-white text-sm font-semibold mb-2">Durée de note</h3>
      <div className="flex gap-2">
        {durations.map(d => (
          <button
            key={d.value}
            onClick={() => setCurrentDuration(d.value)}
            className={`px-4 py-2 rounded text-2xl transition-colors ${
              currentDuration === d.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
            title={d.name}
          >
            {d.label}
          </button>
        ))}
      </div>
    </div>
  );
}
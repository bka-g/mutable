import { Toolbar } from './components/editor/Toolbar.tsx';
import { NotePicker } from './components/editor/NotePicker.tsx';
import { NotesList } from './components/editor/NotesList.tsx';
import { ScoreRenderer } from './components/editor/ScoreRenderer.tsx';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">
            Éditeur de Tablature 🎸
          </h1>
          <p className="text-gray-400">Phase 1 : Ajout de notes et affichage</p>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <ScoreRenderer />
            <Toolbar />
          </div>
          
          <div className="space-y-4">
            <NotePicker />
            <NotesList />
          </div>
        </div>
        
        <div className="mt-6 bg-blue-900/30 border border-blue-700 rounded-lg p-4">
          <h3 className="text-blue-300 font-semibold mb-2">📋 Instructions</h3>
          <ul className="text-blue-200 text-sm space-y-1">
            <li>1. Choisissez une durée de note (Toolbar)</li>
            <li>2. Cliquez sur une frette dans le sélecteur</li>
            <li>3. La note s'ajoute à la partition et la tablature</li>
            <li>4. Cliquez sur ✕ pour supprimer une note</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
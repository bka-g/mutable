import { useEffect, useRef } from 'react';
import { Factory, StaveNote, TabNote, TabStave } from 'vexflow';
import { useScoreStore } from '../../stores/scoreStore';

export function ScoreRenderer() {
  const { measures } = useScoreStore();
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    containerRef.current.innerHTML = '';
    
    // Ensure the container has an id
    if (!containerRef.current.id) {
      containerRef.current.id = 'score-renderer-container';
    }

    const vf = new Factory({
      renderer: { elementId: containerRef.current.id, width: 800, height: 300 }
    });
    
    const score = vf.EasyScore();
    const system = vf.System();
    
    const measure = measures[0];
    
    let staveNotes: any[] = [];
    let tabNotes: any[] = [];
    
    if (measure.notes.length === 0) {
      // Mesure vide : une pause complète
      staveNotes.push(new StaveNote({ keys: ['B/4'], duration: 'wr' }));
      tabNotes.push(new TabNote({ positions: [{ str: 3, fret: 'x' }], duration: 'wr' }));
    } else {
      // Calculer la durée totale des notes
      const durationValues: { [key: string]: number } = {
        'w': 4,   // Ronde = 4 temps
        'h': 2,   // Blanche = 2 temps
        'q': 1,   // Noire = 1 temps
        '8': 0.5, // Croche = 0.5 temps
        '16': 0.25 // Double-croche = 0.25 temps
      };
      
      let totalDuration = 0;
      
      measure.notes.forEach(note => {
        staveNotes.push(
          new StaveNote({
            keys: [note.pitch],
            duration: note.duration
          })
        );
        
        tabNotes.push(
          new TabNote({
            positions: [{ str: note.string!, fret: note.fret!.toString() }],
            duration: note.duration
          })
        );
        
        totalDuration += durationValues[note.duration] || 1;
      });
      
      // Compléter la mesure avec des pauses si nécessaire
      const beatsNeeded = measure.timeSignature.beats;
      if (totalDuration < beatsNeeded) {
        const remainingBeats = beatsNeeded - totalDuration;
        
        // Convertir les temps restants en pauses appropriées
        let remaining = remainingBeats;
        while (remaining > 0) {
          let restDuration = 'qr'; // pause noire par défaut
          let restValue = 1;
          
          if (remaining >= 4) {
            restDuration = 'wr';
            restValue = 4;
          } else if (remaining >= 2) {
            restDuration = 'hr';
            restValue = 2;
          } else if (remaining >= 1) {
            restDuration = 'qr';
            restValue = 1;
          } else if (remaining >= 0.5) {
            restDuration = '8r';
            restValue = 0.5;
          } else {
            restDuration = '16r';
            restValue = 0.25;
          }
          
          staveNotes.push(new StaveNote({ keys: ['B/4'], duration: restDuration }));
          tabNotes.push(new TabNote({ positions: [{ str: 3, fret: 'x' }], duration: restDuration }));
          
          remaining -= restValue;
        }
      }
    }
    
    // Portée de notation musicale
    system.addStave({
      voices: [
        score.voice(staveNotes, { time: '4/4' })
      ]
    }).addClef('treble').addTimeSignature('4/4');
    
    // Portée de tablature avec 6 lignes
    const tabStave = system.addStave({
      voices: [
        score.voice(tabNotes, { time: '4/4' })
      ]
    });
    
    // Créer une TabStave avec 6 lignes
    new TabStave(tabStave.getX(), tabStave.getY(), tabStave.getWidth(), {
      numLines: 6
    });
    
    tabStave.addClef('tab').addTimeSignature('4/4');
    
    system.addConnector('singleLeft');
    system.addConnector('singleRight');
    
    vf.draw();
    
  }, [measures]);

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <div ref={containerRef} id="score-renderer-container" />
    </div>
  );
}
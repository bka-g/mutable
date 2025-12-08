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

    const measuresPerLine = 4; // Nombre de mesures par ligne
    const measureWidth = 200; // Largeur de chaque mesure
    const lineHeight = 250; // Hauteur de chaque ligne
    const numLines = Math.ceil(measures.length / measuresPerLine);

    const vf = new Factory({
      renderer: { elementId: containerRef.current.id, width: 850, height: lineHeight * numLines }
    });
    
    const score = vf.EasyScore();
    
    measures.forEach((measure, measureIndex) => {
      const lineIndex = Math.floor(measureIndex / measuresPerLine);
      const positionInLine = measureIndex % measuresPerLine;
      
      const system = vf.System({
        x: 50 + (positionInLine * measureWidth),
        y: lineIndex * lineHeight + 50,
        width: measureWidth - 10
      });
      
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
          const noteDuration = durationValues[note.duration] || 1;
          
          // Ne pas ajouter la note si elle dépasse la mesure
          if (totalDuration + noteDuration <= measure.timeSignature.beats) {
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
            
            totalDuration += noteDuration;
          }
        });
        
        // Compléter la mesure avec des pauses si nécessaire
        const beatsNeeded = measure.timeSignature.beats;
        if (totalDuration < beatsNeeded) {
          let remaining = Math.round((beatsNeeded - totalDuration) * 4) / 4;
          
          while (remaining > 0.01) {
            let restDuration = 'qr';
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
            } else if (remaining >= 0.25) {
              restDuration = '16r';
              restValue = 0.25;
            } else {
              break;
            }
            
            staveNotes.push(new StaveNote({ keys: ['B/4'], duration: restDuration }));
            tabNotes.push(new TabNote({ positions: [{ str: 3, fret: 'x' }], duration: restDuration }));
            
            remaining = Math.round((remaining - restValue) * 4) / 4;
          }
        }
      }
      
      // Portée de notation musicale
      const stave = system.addStave({
        voices: [
          score.voice(staveNotes, { time: '4/4' })
        ]
      });

      if (measureIndex === 0) {
        stave.addClef('treble');
        stave.addTimeSignature('4/4');
      }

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

      if (measureIndex === 0) {
        tabStave.addClef('tab');
        tabStave.addTimeSignature('4/4');
      }

      system.addConnector('singleLeft');
      system.addConnector('singleRight');
    });
    
    vf.draw();
    
  }, [measures]);

  return (
    <div className="bg-gray-800 p-4 rounded-lg">
      <div ref={containerRef} id="score-renderer-container" />
    </div>
  );
}
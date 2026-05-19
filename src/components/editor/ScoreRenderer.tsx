import { useEffect, useRef } from 'react';
import { Factory, StaveNote, TabNote } from 'vexflow';
import { useScoreStore } from '../../stores/scoreStore';

const DURATION_VALUES: Record<string, number> = {
  w: 4,
  h: 2,
  q: 1,
  '8': 0.5,
  '16': 0.25,
};

const MEASURES_PER_LINE = 4;
const CONTAINER_WIDTH = 850;
const CONNECTOR_SPACE = 10;
const MEASURE_WIDTH = Math.floor((CONTAINER_WIDTH - CONNECTOR_SPACE) / MEASURES_PER_LINE);
const LINE_HEIGHT = 250;

export function ScoreRenderer() {
  const { measures } = useScoreStore();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = '';
    container.id = 'score-renderer-container';

    const numLines = Math.ceil(measures.length / MEASURES_PER_LINE);

    const vf = new Factory({
      renderer: {
        elementId: container.id,
        width: CONTAINER_WIDTH,
        height: LINE_HEIGHT * numLines,
      },
    });

    const score = vf.EasyScore();

    measures.forEach((measure, measureIndex) => {
      const lineIndex = Math.floor(measureIndex / MEASURES_PER_LINE);
      const positionInLine = measureIndex % MEASURES_PER_LINE;

      const system = vf.System({
        x: positionInLine * MEASURE_WIDTH,
        y: lineIndex * LINE_HEIGHT + 50,
        width: MEASURE_WIDTH,
      });

      let staveNotes: StaveNote[] = [];
      let tabNotes: TabNote[] = [];

      if (measure.notes.length === 0) {
        staveNotes.push(new StaveNote({ keys: ['B/4'], duration: 'wr' }));
        tabNotes.push(new TabNote({ positions: [{ str: 3, fret: 'x' }], duration: 'wr' }));
      } else {
        let totalDuration = 0;

        for (const note of measure.notes) {
          const noteDuration = DURATION_VALUES[note.duration] ?? 1;
          if (totalDuration + noteDuration > measure.timeSignature.beats) break;

          staveNotes.push(
            new StaveNote({ keys: [note.pitch], duration: note.duration })
          );
          tabNotes.push(
            new TabNote({
              positions: [{ str: note.string!, fret: note.fret!.toString() }],
              duration: note.duration,
            })
          );

          totalDuration += noteDuration;
        }

        // Compléter la mesure avec des pauses si nécessaire
        let remaining = Math.round((measure.timeSignature.beats - totalDuration) * 4) / 4;
        while (remaining > 0.01) {
          let restDuration = 'qr';
          let restValue = 1;

          if (remaining >= 4)       { restDuration = 'wr';  restValue = 4; }
          else if (remaining >= 2)  { restDuration = 'hr';  restValue = 2; }
          else if (remaining >= 1)  { restDuration = 'qr';  restValue = 1; }
          else if (remaining >= 0.5){ restDuration = '8r';  restValue = 0.5; }
          else if (remaining >= 0.25){ restDuration = '16r'; restValue = 0.25; }
          else break;

          staveNotes.push(new StaveNote({ keys: ['B/4'], duration: restDuration }));
          tabNotes.push(new TabNote({ positions: [{ str: 3, fret: 'x' }], duration: restDuration }));

          remaining = Math.round((remaining - restValue) * 4) / 4;
        }
      }

      // Portée de notation musicale
      const stave = system.addStave({
        voices: [score.voice(staveNotes, { time: '4/4' })],
      });

      if (measureIndex === 0) {
        stave.addClef('treble');
        stave.addTimeSignature('4/4');
      }

      // Portée de tablature
      const tabStave = system.addStave({
        voices: [score.voice(tabNotes, { time: '4/4' })],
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
    <div className="bg-gray-800 p-4 rounded-lg overflow-x-auto">
      <div ref={containerRef} id="score-renderer-container" />
    </div>
  );
}

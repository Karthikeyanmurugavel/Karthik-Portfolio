import { useEffect, useRef } from 'react';

/**
 * Smooth matrix code rain.
 * When `fixed` prop is true → covers the entire page as a fixed background.
 * When false (default) → fills its parent (absolute positioning).
 */
const MASK =
  'linear-gradient(to bottom, transparent 0%, #000 10%, #000 88%, transparent 100%)';

export default function MatrixCanvas({ fixed = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const FONT_SIZE = 14;
    // Characters to rain down
    const CHARS =
      'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン' +
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789</>{}[]|';

    // Shared accent palette — must match SectionMatrixBg so the rain keeps
    // one hue across the hero and every section below it.
    const HEAD = '230, 255, 160'; // pale lime flash
    const MID  = '200, 245, 66';  // --accent
    const TAIL = '150, 200, 40';  // deep lime

    let cols;
    let columns = []; // each: { y, speed, chars, opacity }
    let animId;

    const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

    const buildColumns = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      cols = Math.floor(canvas.width / FONT_SIZE);

      // Fill the canvas black on resize so old pixels disappear
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      columns = Array.from({ length: cols }, () => ({
        y:       Math.random() * -canvas.height,  // start above viewport (staggered)
        speed:   0.4 + Math.random() * 1.2,       // each col has its own pace
        // A stable ribbon of glyphs per column. Indexing into this by y means a
        // character stays put as it falls instead of being re-rolled every frame.
        chars:   Array.from({ length: 32 }, randomChar),
        opacity: 0.6 + Math.random() * 0.4,
      }));
    };

    buildColumns();

    const handleResize = () => buildColumns();
    window.addEventListener('resize', handleResize);

    const draw = () => {
      // Very thin semi-transparent overlay — creates long soft trails
      ctx.fillStyle = 'rgba(8, 8, 8, 0.055)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      columns.forEach((col, i) => {
        const x = i * FONT_SIZE;
        const yPx = col.y * FONT_SIZE;

        // Occasionally mutate one stored glyph — a slow flicker, not a strobe
        if (Math.random() < 0.018) {
          col.chars[Math.floor(Math.random() * col.chars.length)] = randomChar();
        }

        // Safe positive modulo — col.y starts well above the canvas (negative)
        const glyph = (t) => {
          const n = col.chars.length;
          return col.chars[(((Math.floor(col.y) - t) % n) + n) % n];
        };

        // Head — brightest
        ctx.font = `bold ${FONT_SIZE}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(${HEAD}, ${col.opacity})`;
        ctx.fillText(glyph(0), x, yPx);

        // One step behind — mid brightness glow
        ctx.font = `${FONT_SIZE}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(${MID}, 0.45)`;
        ctx.fillText(glyph(1), x, yPx - FONT_SIZE);

        // Two steps behind — dimmer
        ctx.fillStyle = `rgba(${TAIL}, 0.20)`;
        ctx.fillText(glyph(2), x, yPx - FONT_SIZE * 2);

        // Advance by fractional step (smooth)
        col.y += col.speed;

        // Reset column when it scrolls past the bottom
        if (yPx > canvas.height + FONT_SIZE * 4 && Math.random() > 0.97) {
          col.y     = -Math.random() * (canvas.height / FONT_SIZE) * 0.5;
          col.speed = 0.4 + Math.random() * 1.2;
          col.opacity = 0.6 + Math.random() * 0.4;
        }
      });

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      fixed ? 'fixed' : 'absolute',
        inset:         0,
        width:         '100%',
        height:        '100%',
        opacity:       fixed ? 0.18 : 0.30,
        // Dissolve into the background at the edges instead of ending on a hard line
        WebkitMaskImage: MASK,
        maskImage:       MASK,
        pointerEvents: 'none',
        zIndex:        fixed ? -1 : 0,
      }}
    />
  );
}

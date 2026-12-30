// Component ported from https://codepen.io/JuanFuentes/full/rgXKGQ

import { useEffect, useLayoutEffect, useRef, useMemo, useCallback } from 'react';

// Self-hosted variable font (weight + width axes), bundled by Vite so the
// headline never depends on a third-party URL.
import '@fontsource-variable/anybody/wdth.css';

const dist = (a, b) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.sqrt(dx * dx + dy * dy);
};

const getAttr = (distance, maxDist, minVal, maxVal) => {
  const val = maxVal - Math.abs((maxVal * distance) / maxDist);
  return Math.max(minVal, val + minVal);
};

// Axis values for a character `distance` px away from the cursor. The minimums
// keep distant letters readable instead of thinning out to hairlines.
const getVariation = (distance, maxDist, { width, weight, italic }) => {
  const wdth = width ? Math.floor(getAttr(distance, maxDist, 75, 150)) : 100;
  const wght = weight ? Math.floor(getAttr(distance, maxDist, 400, 900)) : 400;
  const ital = italic ? getAttr(distance, maxDist, 0, 1).toFixed(2) : '0';
  return `'wght' ${wght}, 'wdth' ${wdth}, 'ital' ${ital}`;
};

const TextPressure = ({
  text = 'Pressure',
  fontFamily = 'Anybody Variable',
  width = true,
  weight = true,
  italic = true,
  alpha = false,
  flex = true,
  stroke = false,
  textColor = '#FFFFFF',
  strokeColor = '#FF0000',
  className = ''
}) => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const spansRef = useRef([]);

  const mouseRef = useRef({ x: 0, y: 0 });
  const cursorRef = useRef({ x: 0, y: 0 });

  const chars = text.split('');

  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorRef.current.x = e.clientX;
      cursorRef.current.y = e.clientY;
    };
    const handleTouchMove = (e) => {
      const t = e.touches[0];
      cursorRef.current.x = t.clientX;
      cursorRef.current.y = t.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    if (containerRef.current) {
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      mouseRef.current.x = left + width / 2;
      mouseRef.current.y = top + height / 2;
      cursorRef.current.x = mouseRef.current.x;
      cursorRef.current.y = mouseRef.current.y;
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Pick the largest font size at which the line still fits its container.
  // The line is widest with the cursor at its centre, so measure that case:
  // the text can then never overflow, wherever the cursor goes.
  const fitText = useCallback(() => {
    const title = titleRef.current;
    const containerW = containerRef.current?.clientWidth;
    if (!title || !containerW) return;

    const spans = spansRef.current.filter(Boolean);
    const probeSize = 100;
    title.style.fontSize = `${probeSize}px`;

    spans.forEach((span, i) => {
      const position = (i + 0.5) / spans.length;
      const d = Math.abs(position - 0.5) * containerW;
      span.style.fontVariationSettings = getVariation(d, containerW / 2, {
        width,
        weight,
        italic
      });
    });

    const textW = spans.reduce(
      (total, span) => total + span.getBoundingClientRect().width,
      0
    );
    if (textW > 0) {
      title.style.fontSize = `${(containerW / textW) * probeSize * 0.97}px`;
    }
  }, [width, weight, italic]);

  useLayoutEffect(() => {
    let cancelled = false;
    fitText();

    const observer = new ResizeObserver(fitText);
    observer.observe(containerRef.current);

    // Re-fit once the real font has replaced the fallback.
    document.fonts
      .load(`16px "${fontFamily}"`, text)
      .then(() => {
        if (!cancelled) fitText();
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [fitText, fontFamily, text]);

  useEffect(() => {
    let rafId;
    const animate = () => {
      mouseRef.current.x += (cursorRef.current.x - mouseRef.current.x) / 15;
      mouseRef.current.y += (cursorRef.current.y - mouseRef.current.y) / 15;

      if (titleRef.current) {
        const titleRect = titleRef.current.getBoundingClientRect();
        const maxDist = titleRect.width / 2;

        spansRef.current.forEach((span) => {
          if (!span) return;

          const rect = span.getBoundingClientRect();
          const charCenter = {
            x: rect.x + rect.width / 2,
            y: rect.y + rect.height / 2
          };

          const d = dist(mouseRef.current, charCenter);

          const alphaVal = alpha ? getAttr(d, maxDist, 0, 1).toFixed(2) : '1';

          const newFontVariationSettings = getVariation(d, maxDist, {
            width,
            weight,
            italic
          });

          if (span.style.fontVariationSettings !== newFontVariationSettings) {
            span.style.fontVariationSettings = newFontVariationSettings;
          }
          if (alpha && span.style.opacity !== alphaVal) {
            span.style.opacity = alphaVal;
          }
        });
      }

      rafId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(rafId);
  }, [width, weight, italic, alpha]);

  const styleElement = useMemo(() => {
    return (
      <style>{`
        .text-pressure-flex {
          display: flex;
          justify-content: space-between;
        }

        .text-pressure-stroke span {
          position: relative;
          color: ${textColor};
        }
        .text-pressure-stroke span::after {
          content: attr(data-char);
          position: absolute;
          left: 0;
          top: 0;
          color: transparent;
          z-index: -1;
          -webkit-text-stroke-width: 3px;
          -webkit-text-stroke-color: ${strokeColor};
        }

        .text-pressure-title {
          color: ${textColor};
        }
      `}</style>
    );
  }, [textColor, strokeColor]);

  const dynamicClassName = [
    className,
    flex ? 'text-pressure-flex' : '',
    stroke ? 'text-pressure-stroke' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: 'transparent'
      }}
    >
      {styleElement}
      <div
        ref={titleRef}
        className={`text-pressure-title ${dynamicClassName}`}
        style={{
          fontFamily,
          textTransform: 'uppercase',
          lineHeight: 1,
          margin: 0,
          textAlign: 'center',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          fontWeight: 100,
          width: '100%'
        }}
      >
        {chars.map((char, i) => (
          <span
            key={i}
            ref={(el) => {
              spansRef.current[i] = el;
            }}
            data-char={char}
            style={{
              display: 'inline-block',
              whiteSpace: 'pre',
              color: stroke ? undefined : textColor
            }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TextPressure;

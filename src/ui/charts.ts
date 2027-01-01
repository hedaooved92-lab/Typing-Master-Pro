import type { SessionResult, ThemeMode } from '../types';

/**
 * Draws a crisp HiDPI WPM & Accuracy progress chart onto a <canvas>.
 */
export function renderProgressChart(
  canvas: HTMLCanvasElement,
  sessions: SessionResult[],
  theme: ThemeMode
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const rect = canvas.getBoundingClientRect();
  const cssWidth = Math.max(280, Math.floor(rect.width || 560));
  const cssHeight = Math.max(160, Math.floor(rect.height || 220));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(cssWidth * dpr);
  canvas.height = Math.floor(cssHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const isDark = theme === 'dark';
  const bg = isDark ? '#111827' : '#ffffff';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.08)';
  const labelColor = isDark ? '#94a3b8' : '#64748b';
  const wpmColor = '#3b82f6';
  const accColor = '#10b981';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, cssWidth, cssHeight);

  const recent = [...sessions].reverse().slice(-15);
  const padL = 42;
  const padR = 42;
  const padT = 26;
  const padB = 28;
  const chartW = cssWidth - padL - padR;
  const chartH = cssHeight - padT - padB;

  if (recent.length === 0) {
    ctx.fillStyle = labelColor;
    ctx.font = '13px "SpaceMono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Complete a practice, lesson, or exam to see your progress curve', cssWidth / 2, cssHeight / 2);
    return;
  }

  const maxWpm = Math.max(40, Math.ceil((Math.max(...recent.map((s) => s.wpm)) + 10) / 10) * 10);

  // Horizontal grid lines
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  ctx.font = '11px "SpaceMono", monospace';
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const y = padT + (chartH * i) / steps;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + chartW, y);
    ctx.stroke();

    const wpmVal = Math.round(maxWpm - (maxWpm * i) / steps);
    ctx.fillStyle = labelColor;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${wpmVal}`, padL - 8, y);

    const accVal = Math.round(100 - (100 * i) / steps);
    ctx.textAlign = 'left';
    ctx.fillText(`${accVal}%`, padL + chartW + 6, y);
  }

  const getX = (idx: number): number =>
    recent.length === 1
      ? padL + chartW / 2
      : padL + (chartW * idx) / (recent.length - 1);

  // WPM area fill
  const grad = ctx.createLinearGradient(0, padT, 0, padT + chartH);
  grad.addColorStop(0, isDark ? 'rgba(59, 130, 246, 0.30)' : 'rgba(59, 130, 246, 0.20)');
  grad.addColorStop(1, 'rgba(59, 130, 246, 0.0)');

  ctx.beginPath();
  recent.forEach((s, idx) => {
    const x = getX(idx);
    const y = padT + chartH - (s.wpm / maxWpm) * chartH;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineTo(getX(recent.length - 1), padT + chartH);
  ctx.lineTo(getX(0), padT + chartH);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // WPM line
  ctx.beginPath();
  ctx.strokeStyle = wpmColor;
  ctx.lineWidth = 2.5;
  recent.forEach((s, idx) => {
    const x = getX(idx);
    const y = padT + chartH - (s.wpm / maxWpm) * chartH;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Accuracy dashed line
  ctx.beginPath();
  ctx.strokeStyle = accColor;
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  recent.forEach((s, idx) => {
    const x = getX(idx);
    const y = padT + chartH - (Math.min(100, Math.max(0, s.accuracy)) / 100) * chartH;
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  // Points & X-axis labels
  recent.forEach((s, idx) => {
    const x = getX(idx);
    const yWpm = padT + chartH - (s.wpm / maxWpm) * chartH;
    const yAcc = padT + chartH - (Math.min(100, Math.max(0, s.accuracy)) / 100) * chartH;

    ctx.beginPath();
    ctx.fillStyle = wpmColor;
    ctx.arc(x, yWpm, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.fillStyle = accColor;
    ctx.arc(x, yAcc, 3, 0, Math.PI * 2);
    ctx.fill();

    if (recent.length <= 10 || idx % 2 === 0 || idx === recent.length - 1) {
      ctx.fillStyle = labelColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`#${idx + 1}`, x, padT + chartH + 8);
    }
  });

  // Legend top-left
  ctx.font = 'bold 11px "SpaceMono", monospace';
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillStyle = wpmColor;
  ctx.fillText('● WPM (Left)', padL, 6);
  ctx.fillStyle = accColor;
  ctx.fillText('--- Accuracy % (Right)', padL + 108, 6);
}

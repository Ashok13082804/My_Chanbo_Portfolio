import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  r: number; // radius
  d: number; // density / speed
  color: string;
  tilt: number;
  tiltAngleIncremental: number;
  tiltAngle: number;
}

interface SportsLine {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
}

export const FloatingPetals: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initialize floral petals
    const petalCount = 25;
    const petals: Petal[] = [];
    const colors = [
      'rgba(224, 176, 255, 0.4)', // Lavender
      'rgba(255, 182, 193, 0.4)', // Soft Pink
      'rgba(120, 81, 169, 0.25)', // Royal Purple
      'rgba(255, 240, 245, 0.35)', // Lavender Blush
    ];

    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        r: Math.random() * 6 + 4,
        d: Math.random() * 0.8 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 5,
        tiltAngleIncremental: Math.random() * 0.03 + 0.01,
        tiltAngle: 0,
      });
    }

    // Initialize sports lines
    const lineCount = 12;
    const lines: SportsLine[] = [];
    for (let i = 0; i < lineCount; i++) {
      lines.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 2 + 1,
        opacity: Math.random() * 0.15 + 0.05,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw sports lines (drifting horizontally to mimic sports speed/lines)
      ctx.lineWidth = 1;
      lines.forEach((line) => {
        ctx.strokeStyle = `rgba(0, 255, 255, ${line.opacity})`;
        ctx.beginPath();
        ctx.moveTo(line.x, line.y);
        ctx.lineTo(line.x + line.length, line.y);
        ctx.stroke();

        // Update line position
        line.x -= line.speed;
        if (line.x + line.length < 0) {
          line.x = width;
          line.y = Math.random() * height;
          line.length = Math.random() * 80 + 40;
          line.speed = Math.random() * 2 + 1;
          line.opacity = Math.random() * 0.15 + 0.05;
        }
      });

      // 2. Draw falling flower petals
      petals.forEach((petal) => {
        ctx.beginPath();
        // Drawing beautiful organic petal shape
        ctx.fillStyle = petal.color;
        petal.tiltAngle += petal.tiltAngleIncremental;
        petal.tilt = Math.sin(petal.tiltAngle - petal.r / 2) * 5;

        const x = petal.x + petal.tilt;
        ctx.ellipse(
          x,
          petal.y,
          petal.r,
          petal.r * 1.5,
          (petal.tiltAngle + 45) * (Math.PI / 180),
          0,
          2 * Math.PI
        );
        ctx.fill();

        // Update petal position
        petal.y += petal.d + petal.r / 10;
        petal.x += Math.sin(petal.tiltAngle) * 0.5;

        // Reset off-screen petals
        if (petal.y > height + 20) {
          petal.y = -20;
          petal.x = Math.random() * width;
          petal.d = Math.random() * 0.8 + 0.3;
        }
        if (petal.x > width + 20) {
          petal.x = -20;
        } else if (petal.x < -20) {
          petal.x = width + 20;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
    />
  );
};

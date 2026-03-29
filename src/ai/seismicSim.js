export function runWaveSim(canvas, getIntensity, getMouseX) {
    const ctx = canvas.getContext('2d');
    let waveTime = 0, animId;
    
    const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const w = canvas.width, h = canvas.height, cy = h/2; 
        const intensity = getIntensity();
        const wmx = getMouseX ? getMouseX() : -1000;
        waveTime += 0.05 + (intensity * 0.005);
        
        // 性能优化：加大绘图步长，减少计算量
        const step = 4;

        // 刚性结构波（白色）
        ctx.beginPath(); 
        ctx.strokeStyle = 'rgba(255,255,255,0.4)'; 
        ctx.lineWidth = 1.5;
        for(let x=0; x<w; x+=step) {
            const noise = intensity > 50 ? (Math.random()-0.5) * (intensity-50)*0.8 : 0;
            const y = cy - 25 + Math.sin(x*0.05 + waveTime) * (10 + intensity*0.8) + noise;
            if(x===0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // 柔性木构阻尼波（红色）- 移除 shadowBlur，改用伪发光
        const drawRedWave = (lineWidth, opacity) => {
            ctx.beginPath(); 
            ctx.strokeStyle = `rgba(155, 34, 38, ${opacity})`; 
            ctx.lineWidth = lineWidth;
            for(let x=0; x<w; x+=step) {
                let dampedAmp = 10 + Math.pow(intensity, 0.7); 
                const dist = Math.abs(x - wmx);
                if(dist < 60) { const disruption = (60 - dist) * 0.5; dampedAmp += disruption; }
                const y = cy + 25 + Math.sin(x*0.03 + waveTime*0.8) * dampedAmp;
                if(x===0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();
        };

        // 伪造发光：先画一层粗且透明的，再画一层细且不透明的
        drawRedWave(6, 0.3); 
        drawRedWave(2, 1.0);

        animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
}

export function runStressSim(canvas, getIntensity) {
    const ctx = canvas.getContext('2d');
    let waveTime = 0, animId;

    const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const intensity = getIntensity();
        waveTime += 0.05 + (intensity * 0.005);
        
        const w = canvas.width, h = canvas.height; const cx = w/2, cy = h/2 + 20;
        const sway = Math.sin(waveTime * 2) * (intensity * 0.2);
        
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(sway * Math.PI / 180);
        ctx.strokeStyle = '#0891b2'; ctx.lineWidth = 1.5;
        ctx.strokeRect(-10, 0, 20, 80); ctx.strokeRect(-20, -15, 40, 15); ctx.strokeRect(-60, -30, 120, 15);
        ctx.strokeRect(-55, -40, 15, 10); ctx.strokeRect(40, -40, 15, 10); ctx.strokeRect(-80, -55, 160, 15);

        const intensityNorm = intensity / 100;
        const drawGlow = (x, y, baseR) => {
            const r = baseR + (intensityNorm * 15) + Math.random()*2;
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
            const color = intensityNorm > 0.4 ? `rgba(155, 34, 38, ${intensityNorm + 0.2})` : `rgba(8, 145, 178, ${0.6 - intensityNorm})`;
            gradient.addColorStop(0, color); gradient.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = gradient; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2); ctx.fill();
        }

        drawGlow(0, -15, 10); drawGlow(-47.5, -30, 8); drawGlow(47.5, -30, 8);
        ctx.restore();
        animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
}
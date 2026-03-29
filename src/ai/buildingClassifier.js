export function analyzeImageColors(imgElement) {
    const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d');
    canvas.width = 50; canvas.height = 50; ctx.drawImage(imgElement, 0, 0, 50, 50);
    try {
        const data = ctx.getImageData(0, 0, 50, 50).data;
        let r=0, g=0, b=0, whiteCount=0, darkCount=0;
        const total = data.length / 4;
        for(let i=0; i<data.length; i+=4) { 
            let pr = data[i], pg = data[i+1], pb = data[i+2]; r+=pr; g+=pg; b+=pb; 
            if (pr > 230 && pg > 230 && pb > 230) whiteCount++;
            if (pr < 30 && pg < 30 && pb < 30) darkCount++;
        }
        r = Math.floor(r/total); g = Math.floor(g/total); b = Math.floor(b/total);
        if (whiteCount/total > 0.4 || darkCount/total > 0.8) return 'unknown';
        if (r > g + 20 && r > b + 20) return 'palace'; 
        if (r < 110 && g < 110 && b < 110) return 'huizhou'; 
        if (r > 130 && g > 110 && b < 100) return 'tulou'; 
        return 'default';
    } catch (e) { return 'unknown'; }
}
<template>
  <section class="absolute inset-0 flex-col w-full h-full overflow-y-auto p-4 md:p-8 flex">
      <div class="max-w-6xl mx-auto w-full space-y-6 relative">
          <div class="text-center mb-6">
              <h2 class="text-4xl font-black text-white mb-2 font-serif tracking-widest">千年溯源</h2>
              <p class="text-[#0891b2] font-mono tracking-[0.2em] text-xs">历代营造比例演进图谱</p>
          </div>

          <div class="glass-card p-3 flex items-center justify-between overflow-x-auto no-scrollbar gap-3 gradient-border-top relative z-20">
              <button v-for="(data, key) in dynasticData" :key="key" @click="selectEra(key)" :class="activeEra === key ? 'bg-white/10 border-[#d4af37]/50' : 'border-white/5'" class="interactive-btn flex-1 min-w-[120px] py-4 px-2 rounded-lg border hover:border-[#d4af37]/50 transition-all text-center">
                  <div class="text-[10px] text-[#d4af37]/80 font-mono mb-1 tracking-wider">{{ eraYears[key] }}</div>
                  <div class="text-lg font-bold text-white font-serif">{{ data.name }}</div>
              </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
              <div class="lg:col-span-8 glass-card p-8 flex flex-col justify-center relative overflow-hidden">
                  <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,145,178,0.05)_0%,transparent_70%)]"></div>
                  <div class="flex justify-between items-end mb-8 border-b border-white/10 pb-2 z-10">
                      <h3 class="text-xs font-bold text-[#d4af37] tracking-widest font-sans">建筑解构参数</h3>
                      <span class="text-gray-500 text-[10px]">数据驱动的可视化呈现</span>
                  </div>
                  <div class="flex flex-col md:flex-row items-center justify-around gap-8 z-10">
                      <div class="relative w-36 h-36 flex flex-col items-center">
                          <canvas ref="ringCanvas1" width="144" height="144" class="absolute inset-0"></canvas>
                          <div class="absolute inset-0 flex flex-col items-center justify-center pt-2">
                              <span class="text-3xl font-mono text-white tracking-tighter">{{ displayVal1 }}</span>
                              <span class="text-[10px] text-[#0891b2] mt-[-4px]">%</span>
                          </div>
                          <span class="absolute -bottom-8 text-xs text-[#0891b2] tracking-wider font-sans bg-black/40 px-2 py-0.5 rounded border border-[#0891b2]/30">斗拱/柱高比</span>
                      </div>
                      <div class="relative w-36 h-36 flex flex-col items-center">
                          <canvas ref="ringCanvas2" width="144" height="144" class="absolute inset-0"></canvas>
                          <div class="absolute inset-0 flex flex-col items-center justify-center pt-2">
                              <span class="text-3xl font-mono text-white tracking-tighter">{{ displayVal2 }}</span>
                              <span class="text-[10px] text-[#9b2226] mt-[-4px]">°</span>
                          </div>
                          <span class="absolute -bottom-8 text-xs text-[#9b2226] tracking-wider font-sans bg-black/40 px-2 py-0.5 rounded border border-[#9b2226]/30">屋面举折坡度</span>
                      </div>
                      <div class="relative w-36 h-36 flex flex-col items-center">
                          <canvas ref="ringCanvas3" width="144" height="144" class="absolute inset-0"></canvas>
                          <div class="absolute inset-0 flex flex-col items-center justify-center pt-2">
                              <span class="text-3xl font-mono text-white tracking-tighter">{{ displayVal3 }}</span>
                              <span class="text-[10px] text-[#d4af37] mt-[-4px]">m</span>
                          </div>
                          <span class="absolute -bottom-8 text-xs text-[#d4af37] tracking-wider font-sans bg-black/40 px-2 py-0.5 rounded border border-[#d4af37]/30">出檐深广度</span>
                      </div>
                  </div>
              </div>

              <div class="lg:col-span-4 glass-card p-8 flex flex-col">
                  <div class="text-8xl font-serif text-white/5 absolute top-2 right-2 pointer-events-none select-none">{{ currentData.bg }}</div>
                  <h3 class="text-3xl font-black text-[#d4af37] mb-1 font-serif z-10">{{ currentData.name }}</h3>
                  <p class="text-[10px] font-sans font-bold text-[#0891b2] mb-6 tracking-widest uppercase z-10 border-l-2 border-[#0891b2] pl-2 bg-[#0891b2]/10 inline-block px-1 w-max">结构分析报告</p>
                  <p class="text-xs text-gray-300 leading-loose font-sans text-justify z-10 bg-black/20 p-4 rounded-xl border border-white/5">{{ currentData.desc }}</p>
                  <div class="mt-auto pt-6 border-t border-white/10 z-10">
                      <div class="flex items-center space-x-2 text-xs text-gray-400 font-sans">
                          <span class="w-2 h-2 rounded-full bg-[#0891b2] shadow-[0_0_10px_rgba(8,145,178,0.8)] animate-pulse"></span>
                          <span>核心规律：受力主导逐步向装饰主导退化</span>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { dynasticData } from '@/data/buildingData';

const eraYears = { han: '公元前 206', tang: '公元 618', song: '公元 960', ming: '公元 1368', qing: '公元 1644' };
const activeEra = ref('tang');
const currentData = computed(() => dynasticData[activeEra.value]);

const ringCanvas1 = ref(null); const ringCanvas2 = ref(null); const ringCanvas3 = ref(null);
const displayVal1 = ref(0); const displayVal2 = ref(0); const displayVal3 = ref('0.0');

// 🌟 性能优化：保存所有运行中的动画帧，以便随时截断
let animationIds = [];

const selectEra = (eraKey) => {
    // 🌟 性能优化：点击前强制清除所有之前的动画帧，防止叠加卡死
    animationIds.forEach(id => cancelAnimationFrame(id));
    animationIds = [];

    activeEra.value = eraKey;
    const data = dynasticData[eraKey];
    
    animateValue(displayVal1, data.dg, false); 
    animateValue(displayVal2, data.slope, false); 
    animateValue(displayVal3, data.eave, true);
    
    nextTick(() => {
        drawRing(ringCanvas1.value, data.dg, 60, '#0891b2'); 
        drawRing(ringCanvas2.value, data.slope, 60, '#9b2226'); 
        drawRing(ringCanvas3.value, data.eave, 5.0, '#d4af37');
    });
};

const drawRing = (canvas, value, max, colorStr) => {
    if (!canvas) return; 
    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2, cy = canvas.height / 2, r = 55;
    let progress = 0; const targetProgress = value / max;
    
    const animateRing = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 6; ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI/2, -Math.PI/2 + (Math.PI * 2 * progress)); ctx.strokeStyle = colorStr; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.shadowBlur = 15; ctx.shadowColor = colorStr; ctx.stroke(); ctx.shadowBlur = 0;
        
        for(let i = 0; i < 36; i++) {
            const angle = (i * 10 * Math.PI / 180) - Math.PI/2;
            const active = angle <= (-Math.PI/2 + (Math.PI * 2 * progress));
            ctx.beginPath(); ctx.moveTo(cx + (r-12) * Math.cos(angle), cy + (r-12) * Math.sin(angle)); ctx.lineTo(cx + (r-8) * Math.cos(angle), cy + (r-8) * Math.sin(angle));
            ctx.strokeStyle = active ? colorStr : 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1.5; ctx.stroke();
        }
        
        if(progress < targetProgress) { 
            progress += 0.05; 
            if(progress > targetProgress) progress = targetProgress; 
            animationIds.push(requestAnimationFrame(animateRing)); 
        }
    };
    animationIds.push(requestAnimationFrame(animateRing));
};

const animateValue = (refVar, end, isFloat) => {
    let start = parseFloat(refVar.value) || 0; if(start === end) return;
    const duration = 600; let startTimestamp = null;
    
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentVal = (progress * (end - start) + start);
        refVar.value = isFloat ? currentVal.toFixed(1) : Math.floor(currentVal);
        if (progress < 1) { animationIds.push(window.requestAnimationFrame(step)); }
    };
    animationIds.push(window.requestAnimationFrame(step));
};

onMounted(() => { selectEra('tang'); });
onBeforeUnmount(() => { animationIds.forEach(id => cancelAnimationFrame(id)); animationIds = []; });
</script>
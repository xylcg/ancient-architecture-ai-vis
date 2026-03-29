<template>
  <section class="absolute inset-0 flex-col overflow-y-auto p-4 md:p-8 w-full h-full flex">
      <div class="max-w-7xl mx-auto w-full space-y-6">
          <div class="text-center mb-6">
              <h2 class="text-4xl font-black text-white mb-2 font-serif tracking-widest">力学演算</h2>
              <p class="text-[#9b2226] font-sans tracking-[0.2em] text-xs font-bold shadow-[0_0_10px_rgba(155,34,38,0.6)] inline-block px-2">物理与运动学仿真模型</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div class="glass-card p-6 flex flex-col relative overflow-hidden gradient-border-top">
                  <h3 class="font-black text-xl mb-1 text-white font-serif">🌊 动态流体干涉波</h3>
                  <p class="text-[9px] text-gray-400 font-mono mb-4 tracking-widest">KINEMATIC WAVE INTERFERENCE</p>
                  
                  <div class="ux-guide !py-2 !mb-4">
                      <p class="text-[11px] text-gray-400 leading-relaxed">
                          对比刚性与柔性结构对地震波的物理耗散能力。可拖动滑块增加震级，或<strong class="text-[#0891b2]">将鼠标移入波形区域产生流体力学扰动</strong>。
                      </p>
                  </div>
                  
                  <div class="bg-black/30 p-4 rounded-xl border border-white/5 mb-4 relative z-10">
                      <label class="block text-[#9b2226] mb-2 font-sans text-xs flex justify-between font-bold tracking-widest">
                          <span>调整输入震幅量级</span>
                          <span class="font-mono text-sm text-white">{{ intensity.toFixed(1) }}</span>
                      </label>
                      <input type="range" v-model.number="intensity" min="0" max="100" class="w-full h-1 bg-white/10 rounded-lg appearance-none accent-[#9b2226] cursor-pointer">
                  </div>
                  
                  <div class="w-full h-[200px] bg-[#05080f] rounded-xl border border-white/5 relative flex flex-col items-center justify-center overflow-hidden cursor-crosshair" @mousemove="onMouseMoveWave" @mouseleave="onMouseLeaveWave">
                      <canvas ref="waveCanvasRef" class="absolute inset-0 w-full h-full"></canvas>
                      <div class="absolute top-3 left-3 flex flex-col space-y-1 pointer-events-none">
                          <div class="flex items-center space-x-2 text-[9px] font-sans text-gray-400"><span class="w-1.5 h-1.5 bg-white/50 rounded-full"></span><span>刚性结构 (产生共振脆断)</span></div>
                          <div class="flex items-center space-x-2 text-[9px] font-sans text-[#9b2226]"><span class="w-1.5 h-1.5 bg-[#9b2226] shadow-[0_0_10px_#9b2226] rounded-full"></span><span>柔性木构 (阻尼平滑耗能)</span></div>
                      </div>
                  </div>
              </div>

              <div class="glass-card p-6 flex flex-col relative overflow-hidden gradient-border-top">
                  <h3 class="font-black text-xl mb-1 text-white font-serif">⚡ 榫卯应力场计算</h3>
                  <p class="text-[9px] text-gray-400 font-mono mb-4 tracking-widest">STRESS DISTRIBUTION FIELD</p>
                  
                  <div class="ux-guide !py-2 !mb-4">
                      <p class="text-[11px] text-gray-400 leading-relaxed">
                          实时演算榫卯节点在振动下的受力分布。随左侧震级升高，节点发光颜色由青变红，代表<strong class="text-white border-b border-[#9b2226]">摩擦热力耗能达到了极值点</strong>。
                      </p>
                  </div>
                  
                  <div class="w-full flex-1 min-h-[220px] bg-[#05080f] rounded-xl border border-white/5 relative overflow-hidden">
                      <canvas ref="stressCanvasRef" class="absolute inset-0 w-full h-full"></canvas>
                      <div class="absolute bottom-3 left-0 w-full text-center pointer-events-none">
                          <span class="px-2 py-0.5 bg-black/60 rounded text-[9px] text-[#d4af37] border border-[#d4af37]/30 font-sans font-bold tracking-widest">
                              摩擦耗能热力图已激活
                          </span>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { runWaveSim, runStressSim } from '@/ai/seismicSim';

const intensity = ref(0);
const waveCanvasRef = ref(null);
const stressCanvasRef = ref(null);
let stopWave, stopStress;
let wmx = -1000;

const onMouseMoveWave = (e) => { wmx = e.offsetX; };
const onMouseLeaveWave = () => { wmx = -1000; };

const handleResize = () => {
    if(waveCanvasRef.value) { waveCanvasRef.value.width = waveCanvasRef.value.parentElement.clientWidth; waveCanvasRef.value.height = waveCanvasRef.value.parentElement.clientHeight; }
    if(stressCanvasRef.value) { stressCanvasRef.value.width = stressCanvasRef.value.parentElement.clientWidth; stressCanvasRef.value.height = stressCanvasRef.value.parentElement.clientHeight; }
};

onMounted(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    stopWave = runWaveSim(waveCanvasRef.value, () => intensity.value, () => wmx);
    stopStress = runStressSim(stressCanvasRef.value, () => intensity.value);
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize);
    if(stopWave) stopWave();
    if(stopStress) stopStress();
});
</script>
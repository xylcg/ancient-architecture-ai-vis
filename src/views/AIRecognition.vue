<template>
  <section class="absolute inset-0 flex-col overflow-y-auto p-4 md:p-8 w-full h-full flex">
      <div class="max-w-7xl mx-auto w-full space-y-6">
          <div class="text-center mb-6">
              <h2 class="text-4xl font-black text-white mb-2 font-serif tracking-widest">视觉感知系统</h2>
              <p class="text-[#0891b2] font-mono tracking-[0.2em] text-xs">前置神经网络图谱提取分类</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div class="glass-card p-8 flex flex-col relative overflow-hidden items-center justify-center min-h-[420px] border-t-2 border-t-[#0891b2]">
                  <div v-show="!isScanning && !scanCompleted" class="text-center z-10 w-full flex flex-col items-center">
                      <input type="file" ref="fileInput" accept="image/*" class="hidden" @change="handleUpload">
                      
                      <div v-if="previewSrc" class="mb-6 relative rounded-xl overflow-hidden border border-[#0891b2]/50 w-40 h-40">
                          <img :src="previewSrc" class="w-full h-full object-cover">
                          <button @click="clearUpload" class="absolute top-1 right-1 bg-black/70 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-[#9b2226] transition text-xs">✖</button>
                      </div>
                      
                      <div v-else class="w-full flex flex-col items-center">
                          <button @click="fileInput.click()" class="w-20 h-20 mx-auto border border-[#0891b2] rounded-full flex items-center justify-center mb-4 hover:bg-[#0891b2]/20 transition relative interactive-btn group bg-black/40">
                              <span class="text-3xl relative z-10">📥</span>
                          </button>
                          <h3 class="text-xl font-bold text-white mb-2 font-serif tracking-widest">导入建筑图谱</h3>
                      </div>
                      
                      <p class="text-[11px] text-gray-400 font-sans leading-relaxed max-w-sm mb-6 text-center">
                          请上传本地古建筑图片。<br>系统将分析色彩矩阵，识别建筑影像并拦截图纸截图。
                      </p>
                      
                      <button @click="triggerScan" :class="{'text-[#9b2226] border-[#9b2226]': hasError}" class="bg-[#0891b2]/20 border border-[#0891b2] text-[#0891b2] px-6 py-2 rounded-lg text-sm font-bold hover:bg-[#0891b2] hover:text-black transition-all">
                          执行智能特征扫描
                      </button>
                      <p v-if="hasError" class="text-[#9b2226] text-xs font-bold mt-4 animate-pulse">⚠️ 拦截：请先导入影像源！</p>
                  </div>
                  
                  <div v-show="isScanning" class="absolute inset-0 scanning">
                      <img v-if="previewSrc" :src="previewSrc" class="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-screen">
                      <div class="absolute inset-0 bg-[#070a10]/70 mix-blend-overlay"></div>
                      <div class="w-full h-[2px] bg-[#0891b2] absolute top-0 left-0 z-10 opacity-0 scanner-line"></div>
                      
                      <div class="absolute inset-0 flex items-center justify-center flex-col z-20 bg-black/60 backdrop-blur-sm">
                          <div class="text-[#0891b2] font-sans font-bold text-[11px] tracking-widest mb-3 animate-pulse">{{ scanText }}</div>
                          <div class="w-48 h-1 bg-white/10 rounded overflow-hidden">
                              <div class="h-full bg-[#0891b2] transition-all duration-[2500ms] ease-out" :style="{ width: scanProgress + '%' }"></div>
                          </div>
                      </div>
                  </div>
              </div>

              <div class="glass-card p-6 flex flex-col relative overflow-hidden gradient-border-top">
                  <h3 class="font-black text-xl mb-1 text-white font-serif">🧠 潜空间多维聚类池</h3>
                  <p class="text-[9px] text-[#d4af37] font-mono mb-4 tracking-widest">LATENT SPACE PROJECTION</p>
                  
                  <div class="ux-guide !mb-4">
                      <p class="text-[11px] text-gray-400 leading-relaxed">
                          扫描后，系统将图像降维为特征向量点阵。搭载<strong class="text-white border-b border-[#9b2226]">异常数据剔除机制</strong>。若上传非建筑图纸，粒子将呈现无法拟合的混乱状态。
                      </p>
                  </div>

                  <div class="w-full h-[200px] bg-[#05080f] rounded-xl border border-white/5 relative mb-4 overflow-hidden">
                      <canvas ref="particleCanvasRef" class="absolute inset-0 w-full h-full"></canvas>
                  </div>

                  <div v-if="scanCompleted && aiResult" class="flex-col flex-1 animate-fade-in space-y-3 flex">
                      <div class="flex justify-between items-end border-b border-white/10 pb-2">
                          <h4 class="text-xl font-bold font-serif" :class="aiResult.isError ? 'text-[#9b2226]' : 'text-[#d4af37]'">{{ aiResult.title }}</h4>
                          <span class="text-[10px] font-sans font-bold text-white px-2 py-0.5 rounded" :class="aiResult.isError ? 'bg-[#9b2226] animate-pulse' : 'bg-[#0891b2]'">置信度 {{ aiResult.conf }}</span>
                      </div>
                      <div class="grid grid-cols-2 gap-2">
                          <div v-for="tag in aiResult.tags" :key="tag" class="bg-white/5 p-2 rounded flex items-center space-x-2 border" :class="aiResult.isError ? 'border-[#9b2226]/30' : 'border-white/5'">
                              <span class="w-1.5 h-1.5 rounded-full" :style="{ backgroundColor: aiResult.color }"></span>
                              <span class="text-[10px] text-gray-300 font-sans">{{ tag }}</span>
                          </div>
                      </div>
                  </div>
                  <div v-else class="flex-1 flex items-center justify-center opacity-30">
                      <span class="font-sans font-bold text-[10px] tracking-widest border border-white/20 px-3 py-1 rounded">感知模块待机中</span>
                  </div>
              </div>
          </div>
      </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { analyzeImageColors } from '@/ai/buildingClassifier';
import { aiDatabase } from '@/data/buildingData';

const fileInput = ref(null);
const previewSrc = ref('');
const imgRef = new Image();
const isScanning = ref(false);
const scanCompleted = ref(false);
const hasError = ref(false);
const scanText = ref('正在解析像素矩阵通道...');
const scanProgress = ref(0);
const aiResult = ref(null);

const particleCanvasRef = ref(null);
let pCtx, particles = [], pAnimId;

const handleUpload = (e) => {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        previewSrc.value = ev.target.result;
        imgRef.src = ev.target.result;
        hasError.value = false;
        scanCompleted.value = false;
        initParticles(); // 重置粒子
    };
    reader.readAsDataURL(file);
};

const clearUpload = () => {
    previewSrc.value = '';
    fileInput.value.value = '';
    scanCompleted.value = false;
    aiResult.value = null;
    initParticles();
};

const triggerScan = () => {
    if(!previewSrc.value) {
        hasError.value = true;
        setTimeout(() => hasError.value = false, 2000);
        return;
    }
    const featureKey = analyzeImageColors(imgRef);
    aiResult.value = aiDatabase[featureKey];

    isScanning.value = true;
    scanProgress.value = 10;
    setTimeout(() => scanProgress.value = 100, 50);
    setTimeout(() => scanText.value = '正在映射降维潜空间分布...', 800);

    const w = particleCanvasRef.value.width, h = particleCanvasRef.value.height;
    const c1 = {x: w*0.3, y: h*0.5}, c2 = {x: w*0.7, y: h*0.5};
    
    // 给定粒子新的目标位置
    particles.forEach(p => {
        if (aiResult.value.isError) {
            p.tx = Math.random() * w; p.ty = Math.random() * h;
        } else {
            const target = Math.random() > 0.5 ? c1 : c2;
            p.tx = target.x + (Math.random()-0.5)*60; p.ty = target.y + (Math.random()-0.5)*60;
        }
        if(Math.random() > 0.3) p.c = aiResult.value.color;
    });

    setTimeout(() => {
        isScanning.value = false; scanCompleted.value = true; scanProgress.value = 0; scanText.value = '正在解析像素矩阵通道...';
    }, 2500);
};

const initParticles = () => {
    const canvas = particleCanvasRef.value;
    if(!canvas) return;
    canvas.width = canvas.parentElement.clientWidth; canvas.height = canvas.parentElement.clientHeight;
    pCtx = canvas.getContext('2d');
    
    // 性能优化：粒子降至 60 个，取消阴影计算
    particles = Array.from({length: 60}, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        tx: Math.random() * canvas.width, ty: Math.random() * canvas.height,
        c: '#0891b2', s: Math.random() * 2 + 1
    }));
    if(!pAnimId) drawParticles();
};

const drawParticles = () => {
    if(!particleCanvasRef.value) return;
    pCtx.fillStyle = 'rgba(7,10,16,0.4)'; pCtx.fillRect(0, 0, particleCanvasRef.value.width, particleCanvasRef.value.height);
    
    particles.forEach(p => {
        p.x += (p.tx - p.x) * 0.08; 
        p.y += (p.ty - p.y) * 0.08;
        
        pCtx.beginPath(); pCtx.arc(p.x, p.y, p.s, 0, Math.PI*2); 
        pCtx.fillStyle = p.c; pCtx.fill();
    });
    pAnimId = requestAnimationFrame(drawParticles);
};

onMounted(() => { initParticles(); });
onBeforeUnmount(() => { cancelAnimationFrame(pAnimId); });
</script>
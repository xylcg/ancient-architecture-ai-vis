<template>
  <div class="app-wrapper bg-[#070a10] text-slate-200 h-screen flex flex-col overflow-hidden font-sans">
    <canvas ref="globalBgCanvas" class="fixed inset-0 z-[-1] opacity-30 pointer-events-none"></canvas>
    
    <header class="bg-[#070a10]/60 backdrop-blur-xl z-50 flex-shrink-0 border-b border-white/5 relative">
        <div class="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent"></div>
        <div class="container mx-auto px-6 h-16 flex items-center justify-between">
            <div class="flex items-center space-x-4">
                <span class="text-[#d4af37] text-2xl font-serif font-black drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">⛩️ 营造密码</span>
                <span class="hidden md:inline text-[10px] text-[#0891b2]/70 border-l border-[#0891b2]/30 pl-4 ml-2 tracking-widest font-mono">新中式数字交互图志</span>
            </div>
            <nav class="flex space-x-2 overflow-x-auto no-scrollbar py-2">
                <router-link to="/" class="nav-btn px-5 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:text-white border border-transparent hover:border-white/10 transition-all duration-300" active-class="text-white bg-white/10 !border-white/10">🏠 首页</router-link>
                <router-link to="/map" class="nav-btn px-5 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:text-white border border-transparent hover:border-white/10 transition-all duration-300" active-class="text-white bg-white/10 !border-white/10">🗺️ 地理网格</router-link>
                <router-link to="/knowledge" class="nav-btn px-5 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:text-white border border-transparent hover:border-white/10 transition-all duration-300" active-class="text-white bg-white/10 !border-white/10">⏳ 时代溯源</router-link>
                <router-link to="/structure" class="nav-btn px-5 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:text-white border border-transparent hover:border-white/10 transition-all duration-300" active-class="text-white bg-white/10 !border-white/10">📐 拓扑解构</router-link>
                <router-link to="/ai" class="nav-btn px-5 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:text-white border border-transparent hover:border-white/10 transition-all duration-300" active-class="text-white bg-white/10 !border-white/10">🤖 视觉感知(智能识别)</router-link>
                <router-link to="/seismic" class="nav-btn px-5 py-1.5 rounded-full text-xs font-bold text-gray-400 hover:text-white border border-transparent hover:border-white/10 transition-all duration-300" active-class="text-white bg-white/10 !border-white/10">⚖️ 力学演算</router-link>
            </nav>
        </div>
    </header>

    <main class="flex-1 relative overflow-hidden flex bg-gradient-to-br from-[#05080f] to-[#0a0f18]">
        <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
                <component :is="Component" />
            </transition>
        </router-view>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';

const globalBgCanvas = ref(null);
let bgAnimId;

onMounted(() => {
    const canvas = globalBgCanvas.value;
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h;
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();
    
    // 性能优化：粒子数量降低，去除连线和阴影计算
    const dots = Array.from({length: 40}, () => ({ 
        x: Math.random()*w, y: Math.random()*h, 
        vx: (Math.random()-0.5)*0.2, vy: (Math.random()-0.5)*0.2, r: Math.random()*2
    }));

    const draw = () => {
        ctx.clearRect(0,0,w,h);
        ctx.fillStyle = 'rgba(212, 175, 55, 0.4)';
        dots.forEach((d) => {
            d.x += d.vx; d.y += d.vy;
            if(d.x<0 || d.x>w) d.vx*=-1; if(d.y<0 || d.y>h) d.vy*=-1;
            ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI*2); ctx.fill();
        });
        bgAnimId = requestAnimationFrame(draw);
    };
    draw();
});

onBeforeUnmount(() => { cancelAnimationFrame(bgAnimId); });
</script>

<style>
@tailwind base;
@tailwind components;
@tailwind utilities;

body { font-family: 'Noto Serif SC', serif; background-color: #070a10; color: #e2e8f0; margin: 0; overflow: hidden; cursor: crosshair; }
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); }
::-webkit-scrollbar-thumb { background: #d4af37; border-radius: 2px; }

.glass-card { 
    background: linear-gradient(135deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%);
    backdrop-filter: blur(10px); /* 降低高斯模糊提升渲染帧率 */
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(212, 175, 55, 0.15); 
    box-shadow: inset 0 0 20px rgba(212, 175, 55, 0.02), 0 8px 32px rgba(0, 0, 0, 0.8);
    border-radius: 12px;
}

.gradient-border-top { position: relative; }
.gradient-border-top::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, #d4af37, transparent); }
.data-bar-track { background: rgba(255,255,255,0.05); border-radius: 999px; height: 4px; overflow: hidden; position: relative; margin-top: 6px; }
.data-bar-fill { height: 100%; border-radius: 999px; transition: width 1.2s cubic-bezier(0.22, 1, 0.36, 1); position: relative; }

.interactive-btn { position: relative; overflow: hidden; transition: all 0.3s ease; }
.interactive-btn::after { content: ''; position: absolute; top: 50%; left: 50%; width: 0; height: 0; background: rgba(212, 175, 55, 0.2); border-radius: 50%; transform: translate(-50%, -50%); transition: width 0.4s ease, height 0.4s ease; }
.interactive-btn:hover::after { width: 300px; height: 300px; }

.ux-guide { background: linear-gradient(90deg, rgba(8, 145, 178, 0.1) 0%, transparent 100%); border-left: 3px solid #0891b2; padding: 12px 16px; border-radius: 0 8px 8px 0; font-family: sans-serif; margin-bottom: 1.5rem; }
canvas { outline: none; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
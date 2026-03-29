<template>
  <section class="absolute inset-0 flex-col md:flex-row w-full h-full flex">
      <div class="w-full md:w-[420px] glass-card m-4 md:m-6 md:mr-0 h-[auto] md:h-[calc(100%-3rem)] flex flex-col z-10 shrink-0 overflow-hidden relative">
          <div class="p-6 pb-2">
              <h2 class="text-3xl font-black text-[#F8F4E6] mb-1 tracking-wider font-serif">广厦万千</h2>
              <p class="text-[10px] text-[#d4af37]/80 font-mono mb-4 tracking-[0.2em]">空间维度数据分布图谱</p>
              <div class="ux-guide">
                  <strong class="text-[#0891b2] text-xs tracking-wider block mb-1">💠 交互指引</strong>
                  <p class="text-[11px] text-gray-400 leading-relaxed">
                      右侧为古建地理坐标系。您可以<span class="text-white">缩放拖拽</span>地图，并<span class="text-[#d4af37] font-bold border-b border-[#d4af37]">点击发光节点</span>提取各项建筑指数。
                  </p>
              </div>
          </div>

          <div v-if="!activeData" class="flex-1 flex flex-col items-center justify-center text-[#d4af37]/40 p-6">
              <div class="w-20 h-20 border border-dashed border-[#d4af37]/30 rounded-full animate-[spin_8s_linear_infinite] flex items-center justify-center mb-4 relative">
                  <div class="absolute w-2 h-2 bg-[#d4af37] rounded-full top-0"></div>
                  <span class="text-2xl animate-none" style="animation-direction: reverse;">📍</span>
              </div>
              <p class="font-mono text-[10px] tracking-widest animate-pulse">等待地理数据连线</p>
          </div>

          <div v-else class="flex-1 flex-col h-full p-6 pt-0 animate-fade-in overflow-y-auto no-scrollbar">
              <div class="mb-5 relative">
                  <div class="absolute -left-6 top-1 w-1 h-10 bg-[#9b2226] shadow-[0_0_15px_rgba(155,34,38,0.6)] rounded-r"></div>
                  <h3 class="text-2xl font-black text-white mb-2 font-serif">{{ activeData.name }}</h3>
                  <div class="flex flex-wrap gap-2">
                      <span class="text-[10px] font-sans text-[#070a10] bg-[#d4af37] px-2 py-0.5 rounded-sm font-bold shadow-[0_0_10px_rgba(212,175,55,0.4)]">{{ activeData.type }}</span>
                      <span class="text-[10px] font-sans text-[#0891b2] border border-[#0891b2]/50 px-2 py-0.5 rounded-sm">{{ activeData.climate }}</span>
                  </div>
              </div>
              <p class="text-xs text-gray-300 leading-loose mb-6 font-sans bg-black/40 p-4 rounded-lg border border-white/5 text-justify">{{ activeData.desc }}</p>
              <div class="space-y-5 mb-6 bg-black/20 p-4 rounded-lg border border-white/5">
                  <h4 class="font-sans font-bold text-[11px] text-gray-400 tracking-widest border-b border-white/10 pb-2 mb-4">核心多维量化指标 <span class="text-[#d4af37] float-right text-[10px]">智能评估</span></h4>
                  <div v-for="(stat, i) in activeData.stats" :key="i" class="data-row group">
                      <div class="flex justify-between text-xs font-sans">
                          <span class="text-gray-300">{{ labels[i].name }}</span>
                          <span class="font-mono" :class="labels[i].colorClass">{{ displayStats[i] }}</span>
                      </div>
                      <div class="data-bar-track">
                          <div class="data-bar-fill" :class="labels[i].bgClass" :style="{ width: stat + '%' }"></div>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      <div class="w-full md:w-[calc(100%-420px)] h-[50vh] md:h-full relative">
          <ChinaMap @node-click="handleNodeClick" />
      </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import ChinaMap from '@/components/ChinaMap.vue';

const activeData = ref(null);
const displayStats = ref([0, 0, 0, 0]);
let intervals = [];

const labels = [
    { name: '体量规模', colorClass: 'text-[#d4af37]', bgClass: 'bg-gradient-to-r from-transparent to-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.6)]' },
    { name: '形制等级', colorClass: 'text-[#9b2226]', bgClass: 'bg-gradient-to-r from-transparent to-[#9b2226] shadow-[0_0_15px_rgba(155,34,38,0.6)]' },
    { name: '气候适应', colorClass: 'text-[#0891b2]', bgClass: 'bg-gradient-to-r from-transparent to-[#0891b2] shadow-[0_0_15px_rgba(8,145,178,0.6)]' },
    { name: '艺术美学', colorClass: 'text-pink-500', bgClass: 'bg-gradient-to-r from-transparent to-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.6)]' }
];

const handleNodeClick = (data) => {
    activeData.value = data;
    intervals.forEach(clearInterval); intervals = []; displayStats.value = [0, 0, 0, 0];
    setTimeout(() => {
        data.stats.forEach((val, i) => {
            let curr = 0;
            const int = setInterval(() => {
                curr += Math.ceil(val/15);
                if(curr >= val) { curr = val; clearInterval(int); }
                displayStats.value[i] = curr;
            }, 30);
            intervals.push(int);
        });
    }, 100);
};
</script>
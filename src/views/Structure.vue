<template>
  <section class="absolute inset-0 flex-col md:flex-row w-full h-full flex bg-[#05080f]">
      <div class="w-full md:w-2/3 h-[50vh] md:h-full relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,212,0.05)_0%,transparent_70%)]"></div>
          
          <ExploderCanvas @partSelected="handlePartSelection" />
          
      </div>

      <div class="w-full md:w-1/3 glass-card m-4 md:m-6 md:ml-0 h-[auto] md:h-[calc(100%-3rem)] flex flex-col z-10 shrink-0 p-6 overflow-y-auto no-scrollbar">
          <h2 class="text-2xl font-black text-white mb-1 font-serif tracking-widest">关键节点透视</h2>
          <p class="text-[9px] text-[#d4af37] font-mono tracking-[0.2em] mb-4">NODE INSPECTION</p>

          <div class="ux-guide">
              <strong class="text-[#0891b2] text-xs tracking-wider block mb-1">💠 交互指引</strong>
              <p class="text-[11px] text-gray-400 leading-relaxed">
                  尝试在左侧 3D 空间中<strong class="text-white border-b border-[#0891b2]">悬停并点击</strong>不同部位，系统将高亮提取该节点的力学与功能属性报告。
              </p>
          </div>

          <div v-if="selectedInfo" class="mt-4 animate-fade-in bg-black/40 p-5 rounded-xl border border-[#0891b2]/50">
              <h3 class="text-lg font-bold text-[#d4af37] mb-2">{{ selectedInfo.name }}</h3>
              <p class="text-xs text-gray-300 leading-relaxed font-sans mb-3">{{ selectedInfo.explanation }}</p>
              <div class="bg-[#0891b2]/10 p-3 rounded border border-[#0891b2]/30">
                  <span class="text-[10px] text-[#0891b2] block font-bold mb-1">📐 力学原理</span>
                  <p class="text-xs text-white">{{ selectedInfo.mechanics }}</p>
              </div>
          </div>
          
          <div v-else class="flex-1 flex items-center justify-center text-gray-500 text-xs font-mono opacity-50 border border-dashed border-gray-600 rounded-xl mt-4">
             AWAITING NODE SELECTION...
          </div>
      </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import ExploderCanvas from '@/components/ExploderCanvas.vue';

const selectedInfo = ref(null);

const handlePartSelection = (info) => {
    selectedInfo.value = info;
};
</script>
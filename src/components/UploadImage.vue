<template>
  <div class="w-full flex flex-col items-center">
      <input type="file" ref="fileInput" accept="image/*" class="hidden" @change="handleUpload">
      
      <div v-if="previewSrc" class="mb-6 relative rounded-xl overflow-hidden border border-[#0891b2]/50 shadow-[0_0_15px_rgba(8,145,178,0.5)] w-40 h-40">
          <img :src="previewSrc" class="w-full h-full object-cover">
          <button @click="clearUpload" class="absolute top-1 right-1 bg-black/70 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-[#9b2226] transition text-xs">✖</button>
      </div>
      
      <div v-else class="w-full flex flex-col items-center">
          <button @click="fileInput.click()" class="w-20 h-20 mx-auto border border-[#0891b2] rounded-full flex items-center justify-center mb-4 hover:bg-[#0891b2]/20 transition relative interactive-btn group bg-black/40 shadow-[0_0_15px_rgba(8,145,178,0.5)]">
              <div class="absolute inset-0 rounded-full border border-[#0891b2] animate-ping opacity-20 group-hover:opacity-100"></div>
              <span class="text-3xl relative z-10">📥</span>
          </button>
          <h3 class="text-xl font-bold text-white mb-2 font-serif tracking-widest">导入建筑图谱</h3>
      </div>
      
      <p class="text-[11px] text-gray-400 font-sans leading-relaxed max-w-sm mb-6 text-center">
          请上传本地的中华古建筑图片。<br>系统将分析色彩矩阵，识别建筑影像并拦截图纸截图。
      </p>
      
      <button @click="emit('scan-start')" :class="{'error-shake': hasError}" class="bg-[#0891b2]/20 border border-[#0891b2] text-[#0891b2] px-6 py-2 rounded-lg text-sm font-bold hover:bg-[#0891b2] hover:text-black transition-all shadow-[0_0_15px_rgba(8,145,178,0.5)]">
          执行智能特征扫描
      </button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const props = defineProps(['hasError']);
const emit = defineEmits(["file-ready", "scan-start", "clear"]);
const fileInput = ref(null);
const previewSrc = ref('');

const handleUpload = (e) => {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        previewSrc.value = ev.target.result;
        emit("file-ready", ev.target.result);
    };
    reader.readAsDataURL(file);
};

const clearUpload = () => {
    previewSrc.value = '';
    fileInput.value.value = '';
    emit("clear");
};
</script>
<style scoped>
@keyframes errorShake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-5px); } 40%, 80% { transform: translateX(5px); } }
.error-shake { animation: errorShake 0.4s ease-in-out; border-color: #9b2226 !important; color: #9b2226 !important; box-shadow: 0 0 15px rgba(155,34,38,0.4) !important; }
</style>
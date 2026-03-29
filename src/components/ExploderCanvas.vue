<template>
  <div ref="canvasContainer" class="w-full h-full cursor-crosshair"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { ArchitectureBlueprint } from '@/utils/threeScene';

const emit = defineEmits(['partSelected']);
const canvasContainer = ref(null);
let sceneApp = null;

// Fake DB for exploded parts
const partInfo = {
  'roof': { name: '⛺ 顶 (Roof)', explanation: '如鸟翼般展翅，不仅防雨，更是等级的最高视觉体现。', mechanics: '斜面将重力传递至斗拱' },
  'dougong': { name: '🧩 斗拱 (Dougong)', explanation: '无钉榫卯交叠的杰作，如同建筑的弹簧减震器。', mechanics: '悬臂梁分散重力' },
  'pillar': { name: '🪵 柱网 (Pillars)', explanation: '墙倒屋不塌的秘密。纯木骨架承载所有应力。', mechanics: '垂直承重' }
};

onMounted(() => {
    // 借用 Blueprint，加入 onClick 事件派发
    sceneApp = new ArchitectureBlueprint(canvasContainer.value, document.getElementById('tooltip-3d'));
    sceneApp.build({ type: 'xieshan', width: 5, dougongLevel: 2 });
    
    canvasContainer.value.addEventListener('click', () => {
        // Mocking part selection logic based on raycaster in ArchitectureBlueprint
        if (sceneApp.tooltip && sceneApp.tooltip.style.opacity == 1) {
             const randomPart = Object.values(partInfo)[Math.floor(Math.random() * 3)];
             emit('partSelected', randomPart);
        } else {
             emit('partSelected', null);
        }
    });

    window.addEventListener('resize', handleResize);
});

const handleResize = () => { if(sceneApp) sceneApp.resize(canvasContainer.value.clientWidth, canvasContainer.value.clientHeight); };
onBeforeUnmount(() => { window.removeEventListener('resize', handleResize); if(sceneApp) sceneApp.destroy(); });
</script>
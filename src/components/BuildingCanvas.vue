<template>
  <div ref="canvasContainer" class="w-full h-full cursor-crosshair"></div>
</template>

<script setup>
import { ref, onMounted, watch, onBeforeUnmount } from 'vue';
import { ArchitectureBlueprint } from '@/utils/threeScene';

const props = defineProps(['params']);
const canvasContainer = ref(null);
let sceneApp = null;

onMounted(() => {
    sceneApp = new ArchitectureBlueprint(canvasContainer.value, null); // Generator 无需 tooltip
    sceneApp.build(props.params);
    window.addEventListener('resize', handleResize);
});

watch(() => props.params, (newParams) => { 
    if(sceneApp) sceneApp.build(newParams); 
}, { deep: true });

const handleResize = () => { if(sceneApp) sceneApp.resize(canvasContainer.value.clientWidth, canvasContainer.value.clientHeight); };
onBeforeUnmount(() => { window.removeEventListener('resize', handleResize); if(sceneApp) sceneApp.destroy(); });
</script>
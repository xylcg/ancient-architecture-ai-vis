<template>
    <div ref="mapDom" class="w-full h-full"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import * as echarts from 'echarts';
// 🌟 这里修改了导入名称，使用全新的 geoDataList 数据
import { geoDataList } from '@/data/buildingData';

const emit = defineEmits(['node-click']);
const mapDom = ref(null);
let eMap = null;

onMounted(async () => {
    eMap = echarts.init(mapDom.value, null, { renderer: 'canvas' });
    try {
        // 请求阿里云的中国地图 GeoJSON 数据
        const res = await fetch(import.meta.env.VITE_GEOJSON_API || 'https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json');
        const geoJson = await res.json();
        echarts.registerMap('china', geoJson);
        
        eMap.setOption({
            backgroundColor: 'transparent', 
            tooltip: { show: false },
            geo: {
                map: 'china', 
                roam: true, // 允许鼠标缩放和平移
                zoom: 1.4,
                label: { emphasis: { show: false } },
                itemStyle: {
                    normal: { areaColor: 'rgba(15, 23, 42, 0.6)', borderColor: '#0891b2', borderWidth: 0.5 },
                    emphasis: { areaColor: 'rgba(8, 145, 178, 0.2)' }
                }
            },
            series: [{
                name: '节点', 
                type: 'effectScatter', 
                coordinateSystem: 'geo',
                // 🌟 这里使用了新的 geoDataList 数据结构
                data: geoDataList.map(d => ({ name: d.name, value: d.coord, detail: d })),
                symbolSize: 12, 
                showEffectOn: 'render', 
                rippleEffect: { brushType: 'stroke', scale: 5, color: '#d4af37' },
                label: { formatter: '{b}', position: 'right', show: true, color: '#e2e8f0', fontSize: 12, fontFamily: "'Noto Serif SC', serif" },
                itemStyle: { color: '#d4af37', shadowBlur: 20, shadowColor: '#d4af37' }
            }]
        });
        
        // 监听点击事件，将点击的节点数据传递给父组件（MapView.vue）
        eMap.on('click', function (params) { 
            if(params.componentType === 'series') {
                emit('node-click', params.data.detail); 
            }
        });
    } catch (e) {
        console.warn("地理数据加载失败，尝试重新加载或检查网络...");
    }
    
    // 监听窗口大小变化，自适应地图大小
    window.addEventListener('resize', () => {
        if (eMap) eMap.resize();
    });
});

onBeforeUnmount(() => {
    if (eMap) eMap.dispose();
});
</script>
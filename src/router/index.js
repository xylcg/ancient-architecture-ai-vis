import { createRouter, createWebHashHistory } from "vue-router";
import Home from "../views/Home.vue";
import MapView from "../views/MapView.vue";
import Structure from "../views/Structure.vue";
import AIRecognition from "../views/AIRecognition.vue";
import SeismicSimulator from "../views/SeismicSimulator.vue";
import KnowledgeBase from "../views/KnowledgeBase.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/map", component: MapView },
  { path: "/knowledge", component: KnowledgeBase },
  { path: "/structure", component: Structure },
  { path: "/ai", component: AIRecognition },
  { path: "/seismic", component: SeismicSimulator }
];

export default createRouter({
  history: createWebHashHistory(), // 使用 Hash 路由避免刷新白屏
  routes
});
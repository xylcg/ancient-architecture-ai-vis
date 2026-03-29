<template>
  <section class="absolute inset-0 items-center justify-center p-8 overflow-y-auto flex">
      <div class="max-w-4xl text-center space-y-8 z-10 glass-card p-10 relative overflow-hidden">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]"></div>
          <h2 class="text-5xl md:text-6xl font-black text-[#9b2226] mb-6 tracking-widest drop-shadow-sm font-serif relative z-10">
              中华古建筑<br>数字全息可视化图志
          </h2>
          <p class="text-lg text-gray-400 mb-8 leading-relaxed font-sans relative z-10">
              基于原生的 WebGL 顶点运算与全息数据蓝图渲染引擎。<br>
              摒弃静态贴图模型，我们在数字空间中实时演算千年的飞檐翘角与力学节点，解构东方建筑的工程密码。
          </p>
          <div class="flex justify-center space-x-6 relative z-10">
              <router-link to="/map" class="bg-[#9b2226] text-white px-8 py-3 rounded-sm font-bold shadow-[0_0_20px_rgba(155,34,38,0.5)] hover:bg-red-800 transition text-lg tracking-widest">开启全息图谱 🗺️</router-link>
          </div>
      </div>
  </section>
</template>
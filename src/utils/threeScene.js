// 文件路径：src/utils/threeScene.js
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class ArchitectureBlueprint {
    constructor(container, tooltipDom) {
        this.container = container;
        this.tooltip = tooltipDom;
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        
        // 🌟 性能优化：限制最大像素比为 2，防止高分屏下 GPU 算力崩溃
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        container.appendChild(this.renderer.domElement);

        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true; this.controls.dampingFactor = 0.05; 
        this.controls.autoRotate = true; this.controls.autoRotateSpeed = 0.5; this.controls.enableZoom = false;
        this.camera.position.set(0, 15, 25); this.controls.target.set(0, 5, 0);

        this.raycaster = new THREE.Raycaster();
        this.raycaster.params.Points.threshold = 0.6;
        this.mouse = new THREE.Vector2();
        this.modelGroup = null;

        this.onMouseMove = this.onMouseMove.bind(this);
        this.animate = this.animate.bind(this);
        
        container.addEventListener('mousemove', this.onMouseMove);
        this.animate();
    }

    onMouseMove(event) {
        const rect = this.container.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / this.container.clientWidth) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / this.container.clientHeight) * 2 + 1;
    }

    build(params) {
        if(this.modelGroup) this.scene.remove(this.modelGroup);
        this.modelGroup = new THREE.Group();

        const type = typeof params === 'string' ? params : params.type;
        const bays = params.width || 5;

        const hLine = new THREE.LineBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.6 }); 
        const pMat = new THREE.PointsMaterial({ color: 0x0891b2, size: 0.4, transparent: true, opacity: 0.8 });
        const grid = new THREE.GridHelper(20, 20, 0x0891b2, 0x1e293b); grid.material.opacity = 0.1; grid.material.transparent = true;
        this.modelGroup.add(grid);

        const rGeo = new THREE.BufferGeometry(); const rVerts = [];
        const rw = bays*2, rd = 8, rh = 5, yOff = 5, res = 1.0;

        for(let x = -rw/2; x <= rw/2; x += res) {
            for(let z = -rd/2; z <= rd/2; z += res) {
                let y = 0; const nx = Math.abs(x) / (rw/2), nz = Math.abs(z) / (rd/2);
                if(type === 'wudian') { y = rh * (1 - Math.pow(Math.max(nx, nz), 1.2)); } 
                else if (type === 'xieshan') { if (nz > 0.5) y = rh * (1 - nz); else y = rh * (1 - nx); } 
                else { if(nx <= 1.0) y = rh * (1 - nz); else continue; }
                if(nx > 0.7 || nz > 0.7) y += Math.pow(Math.max(nx, nz), 3) * 1.5; 
                if(x < rw/2) rVerts.push(x, y+yOff, z, x+res, y+yOff, z);
                if(z < rd/2) rVerts.push(x, y+yOff, z, x, y+yOff, z+res);
            }
        }
        rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rVerts, 3));
        this.modelGroup.add(new THREE.LineSegments(rGeo, hLine)); this.modelGroup.add(new THREE.Points(rGeo, pMat));
        this.scene.add(this.modelGroup);
    }

    animate() {
        this.animId = requestAnimationFrame(this.animate);
        this.controls.update();

        // 射线拾取交互逻辑
        if(this.modelGroup && !this.controls.state && this.mouse.x !== 0 && this.tooltip) {
            this.raycaster.setFromCamera(this.mouse, this.camera);
            const pointsMesh = this.modelGroup.children.find(c => c.type === 'Points');
            if(pointsMesh) {
                const intersects = this.raycaster.intersectObject(pointsMesh);
                if(intersects.length > 0) {
                    const point = intersects[0].point;
                    this.tooltip.style.opacity = 1;
                    const vector = point.clone().project(this.camera);
                    vector.x = (vector.x + 1)/2 * this.container.clientWidth; 
                    vector.y = -(vector.y - 1)/2 * this.container.clientHeight;
                    this.tooltip.style.left = vector.x + 'px'; 
                    this.tooltip.style.top = vector.y + 'px';
                    this.tooltip.innerHTML = `坐标 X:${point.x.toFixed(1)} Y:${point.y.toFixed(1)} Z:${point.z.toFixed(1)}<br><span style="color:#d4af37">应力监测点已锁定</span>`;
                } else { 
                    this.tooltip.style.opacity = 0; 
                }
            }
        }
        this.renderer.render(this.scene, this.camera);
    }

    resize(w, h) {
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
    }

    destroy() {
        cancelAnimationFrame(this.animId);
        this.container.removeEventListener('mousemove', this.onMouseMove);
        this.renderer.dispose();
    }
}
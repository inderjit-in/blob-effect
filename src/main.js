import * as THREE from 'three';
import GUI from 'lil-gui'; 
import vertex from '../src/shaders/vertex.glsl'
import fragment from '../src/shaders/fragment.glsl'
import { Wireframe } from 'three/examples/jsm/Addons.js';
const canvas = document.querySelector('.canvas')
const data = {
  fov:75,
  aspc: window.innerWidth / window.innerHeight,
  min: 1,
  max:100
}

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(data.fov, data.aspc, data.min, data.max)
camera.position.z = 5



const geometry = new THREE.IcosahedronGeometry(2,32);
const material = new THREE.ShaderMaterial({
  vertexShader: vertex,
  fragmentShader: fragment,
  uniforms:{
    uTime:{value:0.0},
    uColorToggle:{value:0}
  },
  wireframe:false
})


console.log(material.uniforms.uTime.value)

const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

const renderer = new THREE.WebGLRenderer({canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))

const resizeUpdate = () =>{
  camera.aspect = window.innerWidth/window.innerHeight
  camera.updateProjectionMatrix()

  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
}

window.addEventListener('resize',resizeUpdate)

// -------------------- GUI --------------------
const gui = new GUI();

const myObject = {
  Size: 2,
  Detail: 32,
  WireFrame:false
};

// Update geometry when slider changes
gui.add(myObject, 'Size', 1, 3).onChange((value) => {
  mesh.geometry.dispose(); // remove old geometry
  mesh.geometry = new THREE.IcosahedronGeometry(value, myObject.Detail);
});

gui.add(myObject, 'Detail', 4, 100, 1).onChange((value) => {
  mesh.geometry.dispose();
  mesh.geometry = new THREE.IcosahedronGeometry(myObject.Size, value);
});


gui.add(myObject, 'WireFrame').onChange((value => {
   mesh.material.wireframe = value;
}))
// --------------------------------------------------------

const clock = new THREE.Clock()
const animation = () => {
  requestAnimationFrame(animation)
  material.uniforms.uTime.value = clock.getElapsedTime();
  renderer.render(scene,camera)
}

animation()
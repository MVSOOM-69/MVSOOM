
import * as THREE from "three";

/* MVSOOM — CONTINUOUS 3D DESK */

const container = document.querySelector(".desk-scene");

if (container) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    35,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  camera.position.set(4.8, 6.5, 8.5);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  renderer.domElement.className = "creative-desk-canvas";
  document.body.appendChild(renderer.domElement);

  /* LIGHTING */

  scene.add(new THREE.AmbientLight("#fff2df", 1.8));

  const sunlight = new THREE.DirectionalLight("#fff8e9", 2.5);
  sunlight.position.set(-3, 8, 5);
  
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(2048, 2048);
sunlight.shadow.camera.left = -10;
sunlight.shadow.camera.right = 10;
sunlight.shadow.camera.top = 10;
sunlight.shadow.camera.bottom = -10;
sunlight.shadow.bias = -0.0005;
sunlight.shadow.normalBias = 0.03;

scene.add(sunlight);
  

  /* DESK */

  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.2, 8),
    new THREE.MeshStandardMaterial({
      color: "#c9ad8b",
      roughness: 0.85
    })
  );

  desk.position.y = -0.18;
  desk.receiveShadow = true;
  scene.add(desk);
  
/* WOODEN DESK SURFACE DETAIL */

const woodGrainMaterial = new THREE.MeshStandardMaterial({
  color: "#b89570",
  roughness: 0.92
});

for (let i = 0; i < 9; i++) {
  const grain = new THREE.Mesh(
    new THREE.BoxGeometry(
      10.8,
      0.006,
      0.012
    ),
    woodGrainMaterial
  );

  grain.position.set(
    0,
    -0.075,
    -3.3 + i * 0.8
  );

  scene.add(grain);
}


  /* MAIN PAPER */

  const paper = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.035, 4.6),
    new THREE.MeshStandardMaterial({
      color: "#f8f3e9",
      roughness: 0.95,
      side: THREE.DoubleSide
    })
  );

  paper.position.set(0, 0.02, 0);
  paper.rotation.x = -0.16;
  paper.rotation.z = -0.08;
  paper.castShadow = true;
  paper.receiveShadow = true;
  scene.add(paper);
  
/* LAYERED PAPER STACK */

const secondSheet = new THREE.Mesh(
  new THREE.BoxGeometry(3.5, 0.035, 4.6),
  new THREE.MeshStandardMaterial({
    color: "#e9dfce",
    roughness: 0.98,
    side: THREE.DoubleSide
  })
);

secondSheet.position.set(0.08, -0.015, 0.08);
secondSheet.rotation.x = -0.16;
secondSheet.rotation.z = -0.08;
secondSheet.castShadow = true;
secondSheet.receiveShadow = true;

scene.add(secondSheet);

  
/* FLOATING SERVICE PAPER — PRESENTATION DESIGN */

const servicePaper = new THREE.Group();

const serviceSheet = new THREE.Mesh(
  new THREE.BoxGeometry(2.2, 0.035, 2.8),
  new THREE.MeshStandardMaterial({
    color: "#f8f3e9",
    roughness: 0.9,
    side: THREE.DoubleSide
  })
);

servicePaper.add(serviceSheet);
  serviceSheet.castShadow = true;
serviceSheet.receiveShadow = true;

/* Presentation preview */

const previewMaterial = new THREE.MeshStandardMaterial({
  color: "#d8c8ae",
  roughness: 0.8
});

const preview = new THREE.Mesh(
  new THREE.BoxGeometry(1.65, 0.025, 1.05),
  previewMaterial
);

preview.position.set(0, 0.035, -0.35);
servicePaper.add(preview);

/* Decorative lines */

const lineMaterial = new THREE.MeshStandardMaterial({
  color: "#a47755"
});

for (let i = 0; i < 3; i++) {
  const line = new THREE.Mesh(
    new THREE.BoxGeometry(1.15 - i * 0.15, 0.018, 0.035),
    lineMaterial
  );

  line.position.set(-0.1, 0.055, 0.55 + i * 0.18);
  servicePaper.add(line);
}

servicePaper.position.set(-3.2, 1.8, -1.5);
servicePaper.rotation.set(-0.15, 0.25, -0.2);

scene.add(servicePaper);
  servicePaper.traverse(object => {
  if (object.isMesh) {
    object.castShadow = true;
    object.receiveShadow = true;
  }
});
  

  /* PENCIL */

  const pencilGroup = new THREE.Group();

  const pencilMaterial = new THREE.MeshStandardMaterial({
    color: "#a47755",
    roughness: 0.55
  });

  const pencilBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 3.2, 8),
    pencilMaterial
  );

  pencilBody.rotation.z = Math.PI / 2;
  pencilGroup.add(pencilBody);

  const pencilTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.055, 0.22, 8),
    new THREE.MeshStandardMaterial({ color: "#d7bd96" })
  );

  pencilTip.rotation.z = -Math.PI / 2;
  pencilTip.position.x = 1.71;
  pencilGroup.add(pencilTip);

  const graphite = new THREE.Mesh(
    new THREE.ConeGeometry(0.018, 0.08, 6),
    new THREE.MeshStandardMaterial({ color: "#25231f" })
  );

  graphite.rotation.z = -Math.PI / 2;
  graphite.position.x = 1.84;
  pencilGroup.add(graphite);

  pencilGroup.position.set(0.3, 0.22, 2.2);
  pencilGroup.rotation.y = -0.35;
  pencilGroup.rotation.z = -0.35;

  pencilGroup.traverse(object => {
    if (object.isMesh) object.castShadow = true;
  });

  scene.add(pencilGroup);


  
/* SCROLL CAMERA */

let scrollProgress = 0;
let currentProgress = 0;

function updateScroll() {
  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;

  scrollProgress = maxScroll > 0
    ? window.scrollY / maxScroll
    : 0;
}

window.addEventListener("scroll", updateScroll, {
  passive: true
});

updateScroll();

/* ANIMATION */

function animate() {
  requestAnimationFrame(animate);

  currentProgress +=
    (scrollProgress - currentProgress) * 0.035;

  const angle = currentProgress * Math.PI * 0.65;
  const radius = 10;

  const targetX = Math.sin(angle) * radius;
  const targetZ = Math.cos(angle) * radius;

  camera.position.x +=
    (targetX - camera.position.x) * 0.025;

  camera.position.z +=
    (targetZ - camera.position.z) * 0.025;

  camera.position.y +=
    ((6.5 + Math.sin(angle) * 1.2) - camera.position.y) * 0.025;

  camera.lookAt(0, 0, 0);

  paper.rotation.z =
    -0.08 + Math.sin(currentProgress * 5) * 0.025;

  /* FLOATING PAPER */

  const floatTime = performance.now() * 0.001;

  servicePaper.position.y =
    1.8 + Math.sin(floatTime * 1.5) * 0.4;

  servicePaper.rotation.z =
    -0.2 + Math.sin(floatTime * 0.9) * 0.12;

  servicePaper.rotation.x =
    -0.15 + Math.sin(floatTime * 0.6) * 0.08;

  /* RENDER THE SCENE */

  renderer.render(scene, camera);
}

/* START ANIMATION */

animate();

/* RESPONSIVE */

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
}


  

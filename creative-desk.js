
import * as THREE from "three";

/* MVSOOM — 3D CREATIVE DESK */

const sceneContainer = document.querySelector(".desk-scene");

if (sceneContainer) {
  const scene = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.PerspectiveCamera(
    35,
    sceneContainer.clientWidth / sceneContainer.clientHeight,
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
  renderer.setSize(
    sceneContainer.clientWidth,
    sceneContainer.clientHeight
  );

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  renderer.domElement.className = "creative-desk-canvas";
  sceneContainer.appendChild(renderer.domElement);

  /* LIGHTING */

  const ambient = new THREE.AmbientLight("#fff2df", 2);
  scene.add(ambient);

  const sunlight = new THREE.DirectionalLight("#fff8e9", 3);
  sunlight.position.set(-3, 7, 5);
  sunlight.castShadow = true;
  scene.add(sunlight);

  /* DESK */

  const deskMaterial = new THREE.MeshStandardMaterial({
    color: "#c9ad8b",
    roughness: 0.85
  });

  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.2, 8),
    deskMaterial
  );

  desk.position.y = -0.18;
  desk.receiveShadow = true;
  scene.add(desk);

  /* PAPER */

  const paperMaterial = new THREE.MeshStandardMaterial({
    color: "#f8f3e9",
    roughness: 0.95,
    side: THREE.DoubleSide
  });

  const paper = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.035, 4.6),
    paperMaterial
  );

  paper.position.set(0, 0.02, 0);
paper.rotation.x = -0.16;
paper.rotation.z = -0.08;
  paper.castShadow = true;
  paper.receiveShadow = true;
  scene.add(paper);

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

  pencilGroup.position.set(0.2, 0.18, 2.2);
  pencilGroup.rotation.y = -0.12;
  pencilGroup.rotation.z = -0.12;
  pencilGroup.traverse(object => {
    if (object.isMesh) object.castShadow = true;
  });

  scene.add(pencilGroup);

  /* ANIMATION */

  let targetRotation = 0;
  let currentRotation = 0;

  window.addEventListener("scroll", () => {
    const rect = sceneContainer.getBoundingClientRect();
    const progress = 1 - rect.top / window.innerHeight;

    targetRotation = THREE.MathUtils.clamp(
      progress * 0.12,
      -0.1,
      0.2
    );
  }, { passive: true });

  function animate() {
    requestAnimationFrame(animate);

    currentRotation += (targetRotation - currentRotation) * 0.035;

    paper.rotation.z = currentRotation;
    pencilGroup.rotation.z = -0.12 + currentRotation * 0.5;

    renderer.render(scene, camera);
  }

  animate();

  /* RESPONSIVE */

  const resizeObserver = new ResizeObserver(() => {
    const width = sceneContainer.clientWidth;
    const height = sceneContainer.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  });

  resizeObserver.observe(sceneContainer);
}

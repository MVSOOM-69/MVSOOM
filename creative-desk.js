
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

  /* DESK COORDINATE SYSTEM */

  const DESK_SURFACE_Y = desk.position.y + 0.1;

  /* PHYSICAL PLACEMENT HELPER */

  function restOnDesk(object, x, z, gap = 0.006) {
    object.position.set(x, 0, z);
    object.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(object);

    object.position.y +=
      DESK_SURFACE_Y - bounds.min.y + gap;

    object.updateMatrixWorld(true);
  }

  /* WOODEN DESK SURFACE DETAIL */

  const woodGrainMaterial = new THREE.MeshStandardMaterial({
    color: "#b89570",
    roughness: 0.92
  });

  for (let i = 0; i < 9; i++) {
    const grain = new THREE.Mesh(
      new THREE.BoxGeometry(10.8, 0.006, 0.012),
      woodGrainMaterial
    );

    grain.position.set(
      0,
      DESK_SURFACE_Y + 0.003,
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

  paper.rotation.set(0, 0, 0);
  restOnDesk(paper, 0, 0, 0.009);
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

  secondSheet.rotation.set(0, 0, 0);
  restOnDesk(secondSheet, 0.08, 0.08, 0.006);
  secondSheet.castShadow = true;
  secondSheet.receiveShadow = true;
  scene.add(secondSheet);

  /* METAL PAPER CLIP */

  const clipGroup = new THREE.Group();

  const clipMaterial = new THREE.MeshStandardMaterial({
    color: "#9b9a96",
    metalness: 0.85,
    roughness: 0.25
  });

  const clipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.12, 0, 0),
    new THREE.Vector3(-0.12, 0, 0.32),
    new THREE.Vector3(0.12, 0, 0.32),
    new THREE.Vector3(0.12, 0, 0.08),
    new THREE.Vector3(-0.07, 0, 0.08),
    new THREE.Vector3(-0.07, 0, 0.24),
    new THREE.Vector3(0.07, 0, 0.24)
  ]);

  const clipWire = new THREE.Mesh(
    new THREE.TubeGeometry(clipCurve, 48, 0.018, 8, false),
    clipMaterial
  );

  clipGroup.add(clipWire);
  clipGroup.rotation.set(0, -0.2, 0);
  restOnDesk(clipGroup, 1.25, -1.55, 0.015);
  scene.add(clipGroup);

  /* 3D ERASER */

  const eraser = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.22, 0.38),
    new THREE.MeshStandardMaterial({
      color: "#c98778",
      roughness: 0.8
    })
  );

  eraser.rotation.y = -0.3;
  eraser.rotation.z = 0;
  restOnDesk(eraser, -2.4, 2.5, 0.006);
  eraser.castShadow = true;
  eraser.receiveShadow = true;
  scene.add(eraser);

  /* 3D WOODEN RULER */

  const rulerGroup = new THREE.Group();

  const ruler = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.045, 0.32),
    new THREE.MeshStandardMaterial({
      color: "#d8bd96",
      roughness: 0.65
    })
  );

  rulerGroup.add(ruler);

  const markingMaterial = new THREE.MeshStandardMaterial({
    color: "#755b43"
  });

  for (let i = 0; i < 17; i++) {
    const marking = new THREE.Mesh(
      new THREE.BoxGeometry(
        0.018,
        0.012,
        i % 4 === 0 ? 0.19 : 0.09
      ),
      markingMaterial
    );

    marking.position.set(
      -1.45 + i * 0.18,
      0.028,
      -0.08
    );

    rulerGroup.add(marking);
  }

  rulerGroup.rotation.y = -0.25;
  rulerGroup.rotation.z = 0;

  rulerGroup.traverse(object => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  restOnDesk(rulerGroup, 2.5, 2.8, 0.006);
  scene.add(rulerGroup);

  /* CLOSED NOTEBOOK */

  const notebookGroup = new THREE.Group();

  const notebookCover = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.16, 2.3),
    new THREE.MeshStandardMaterial({
      color: "#725548",
      roughness: 0.8
    })
  );

  notebookGroup.add(notebookCover);

  /* NOTEBOOK PAGES */

  const notebookPages = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.12, 2.22),
    new THREE.MeshStandardMaterial({
      color: "#f3eadb",
      roughness: 0.95
    })
  );

  notebookPages.position.y = 0.09;
  notebookGroup.add(notebookPages);

  /* NOTEBOOK SPINE */

  const spine = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.18, 2.3),
    new THREE.MeshStandardMaterial({
      color: "#49362e",
      roughness: 0.8
    })
  );

  spine.position.x = -0.84;
  notebookGroup.add(spine);

  notebookGroup.rotation.y = -0.35;
  notebookGroup.rotation.z = 0;

  notebookGroup.traverse(object => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  restOnDesk(notebookGroup, 4, -1.8, 0.006);
  scene.add(notebookGroup);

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

  servicePaper.traverse(object => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  scene.add(servicePaper);
  servicePaper.userData.category = "presentations";

  /* FLOATING SERVICE PAPER — WEBSITE DESIGN */

  const websitePaper = new THREE.Group();

  const websiteSheet = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.035, 2.8),
    new THREE.MeshStandardMaterial({
      color: "#f8f3e9",
      roughness: 0.9,
      side: THREE.DoubleSide
    })
  );

  websitePaper.add(websiteSheet);

  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.035, 1.05),
    new THREE.MeshStandardMaterial({
      color: "#25231f",
      roughness: 0.55
    })
  );

  screen.position.set(0, 0.04, -0.35);
  websitePaper.add(screen);

  const websiteBlockMaterial = new THREE.MeshStandardMaterial({
    color: "#a47755"
  });

  const websiteBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.025, 0.42),
    websiteBlockMaterial
  );

  websiteBlock.position.set(-0.43, 0.065, -0.42);
  websitePaper.add(websiteBlock);

  const websiteLine = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.025, 0.06),
    new THREE.MeshStandardMaterial({
      color: "#f3ebdd"
    })
  );

  websiteLine.position.set(0.42, 0.065, -0.55);
  websitePaper.add(websiteLine);

  websitePaper.position.set(3.2, 2.2, -2.5);
  websitePaper.rotation.set(-0.12, -0.3, 0.18);

  websitePaper.traverse(object => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  scene.add(websitePaper);
  websitePaper.userData.category = "web";

  /* FLOATING SERVICE PAPER — BRANDING */

  const brandingPaper = new THREE.Group();

  const brandingSheet = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.035, 2.8),
    new THREE.MeshStandardMaterial({
      color: "#f8f3e9",
      roughness: 0.9,
      side: THREE.DoubleSide
    })
  );

  brandingPaper.add(brandingSheet);

  const brandCircle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 0.035, 48),
    new THREE.MeshStandardMaterial({
      color: "#a47755",
      roughness: 0.65
    })
  );

  brandCircle.rotation.x = Math.PI / 2;
  brandCircle.position.set(-0.35, 0.045, -0.4);
  brandingPaper.add(brandCircle);

  const brandLineMaterial = new THREE.MeshStandardMaterial({
    color: "#25231f"
  });

  for (let i = 0; i < 3; i++) {
    const brandLine = new THREE.Mesh(
      new THREE.BoxGeometry(0.85 - i * 0.12, 0.02, 0.045),
      brandLineMaterial
    );

    brandLine.position.set(
      0.42,
      0.05,
      -0.65 + i * 0.16
    );

    brandingPaper.add(brandLine);
  }

  brandingPaper.position.set(0, 2.7, -4);
  brandingPaper.rotation.set(-0.1, 0.05, -0.12);

  brandingPaper.traverse(object => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  scene.add(brandingPaper);
  brandingPaper.userData.category = "graphic";

  /* FLOATING SERVICE PAPER — LETTER & DOCUMENT DESIGN */

  const letterPaper = new THREE.Group();

  const letterSheet = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.035, 2.8),
    new THREE.MeshStandardMaterial({
      color: "#f8f3e9",
      roughness: 0.95,
      side: THREE.DoubleSide
    })
  );

  letterPaper.add(letterSheet);

  const letterHeading = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.02, 0.07),
    new THREE.MeshStandardMaterial({
      color: "#a47755"
    })
  );

  letterHeading.position.set(-0.25, 0.035, -0.85);
  letterPaper.add(letterHeading);

  const letterLineMaterial = new THREE.MeshStandardMaterial({
    color: "#8c8173"
  });

  for (let i = 0; i < 6; i++) {
    const line = new THREE.Mesh(
      new THREE.BoxGeometry(
        i === 5 ? 0.75 : 1.55 - (i % 3) * 0.12,
        0.015,
        0.025
      ),
      letterLineMaterial
    );

    line.position.set(-0.05, 0.04, -0.45 + i * 0.22);
    letterPaper.add(line);
  }

  const signature = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.025, 0.09),
    new THREE.MeshStandardMaterial({
      color: "#a47755"
    })
  );

  signature.position.set(0.45, 0.045, 0.95);
  letterPaper.add(signature);

  letterPaper.position.set(-4.2, 2.4, -3.2);
  letterPaper.rotation.set(-0.18, 0.35, 0.16);

  letterPaper.traverse(object => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  scene.add(letterPaper);
  letterPaper.userData.category = "documents";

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
    new THREE.MeshStandardMaterial({
      color: "#d7bd96"
    })
  );

  pencilTip.rotation.z = -Math.PI / 2;
  pencilTip.position.x = 1.71;
  pencilGroup.add(pencilTip);

  const graphite = new THREE.Mesh(
    new THREE.ConeGeometry(0.018, 0.08, 6),
    new THREE.MeshStandardMaterial({
      color: "#25231f"
    })
  );

  graphite.rotation.z = -Math.PI / 2;
  graphite.position.x = 1.84;
  pencilGroup.add(graphite);

  pencilGroup.rotation.y = -0.35;
  pencilGroup.rotation.z = 0;

  pencilGroup.traverse(object => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  restOnDesk(pencilGroup, 0.3, 2.2, 0.008);
  scene.add(pencilGroup);

  /* SERVICE PAPER INTERACTION */

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const servicePapers = [
    servicePaper,
    websitePaper,
    brandingPaper,
    letterPaper
  ];

  /* DETECT SERVICE PAPER CLICKS */

  window.addEventListener("click", event => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const clickableObjects = [];

    servicePapers.forEach(service => {
      service.traverse(object => {
        if (object.isMesh) {
          clickableObjects.push(object);
        }
      });
    });

    const hits = raycaster.intersectObjects(clickableObjects);

    if (hits.length > 0) {
      let selectedPaper = hits[0].object;

      while (
        selectedPaper.parent &&
        !selectedPaper.userData.category
      ) {
        selectedPaper = selectedPaper.parent;
      }

      const category = selectedPaper.userData.category;

      if (category) {
        const button = document.querySelector(
          `.service-object[data-category="${category}"]`
        );

        if (button) {
          button.click();

          document.getElementById("services").scrollIntoView({
            behavior: "smooth"
          });
        }
      }
    }
  });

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

    /* MAIN PAPER STAYS FLAT */

    paper.rotation.z = 0;

    /* FLOATING PAPER ANIMATION */

    const floatTime = performance.now() * 0.001;

    servicePaper.position.y =
      1.8 + Math.sin(floatTime * 1.5) * 0.4;

    servicePaper.rotation.z =
      -0.2 + Math.sin(floatTime * 0.9) * 0.12;

    servicePaper.rotation.x =
      -0.15 + Math.sin(floatTime * 0.6) * 0.08;

    /* WEBSITE PAPER ANIMATION */

    websitePaper.position.y =
      2.2 + Math.sin(floatTime * 1.1 + 1.5) * 0.3;

    websitePaper.rotation.z =
      0.18 + Math.sin(floatTime * 0.8 + 1.5) * 0.08;

    websitePaper.rotation.x =
      -0.12 + Math.sin(floatTime * 0.7 + 1.5) * 0.06;

    /* BRANDING PAPER ANIMATION */

    brandingPaper.position.y =
      2.7 + Math.sin(floatTime * 0.9 + 3) * 0.35;

    brandingPaper.rotation.z =
      -0.12 + Math.sin(floatTime * 0.65 + 3) * 0.09;

    brandingPaper.rotation.x =
      -0.1 + Math.sin(floatTime * 0.8 + 3) * 0.07;

    /* LETTER PAPER ANIMATION */

    letterPaper.position.y =
      2.4 + Math.sin(floatTime * 1.2 + 4.5) * 0.32;

    letterPaper.rotation.z =
      0.16 + Math.sin(floatTime * 0.75 + 4.5) * 0.08;

    letterPaper.rotation.x =
      -0.18 + Math.sin(floatTime * 0.65 + 4.5) * 0.06;

    renderer.render(scene, camera);
  }

  animate();

  /* RESPONSIVE */

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
}

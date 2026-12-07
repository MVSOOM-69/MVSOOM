
import * as THREE from "three";

/* =========================================
   MVSOOM — CONTINUOUS 3D WORLD
   STAGE 3 — ENVIRONMENT & CAMERA
========================================= */

const container = document.getElementById("worldStage");

if (!container) {
  console.error("MVSOOM: #worldStage was not found.");
} else {

  /* SCENE */

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    38,
    window.innerWidth / window.innerHeight,
    0.1,
    150
  );

  camera.position.set(4.8, 6.5, 8.5);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  renderer.domElement.className = "creative-desk-canvas";

  container.appendChild(renderer.domElement);


  /* LIGHTING */

  const ambientLight = new THREE.AmbientLight(
    0xffead2,
    1.6
  );

  scene.add(ambientLight);

  const mainLight = new THREE.DirectionalLight(
    0xffe4c4,
    3
  );

  mainLight.position.set(-4, 9, 6);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.set(2048, 2048);

  scene.add(mainLight);

  const fillLight = new THREE.PointLight(
    0xc49a72,
    35,
    30
  );

  fillLight.position.set(5, 5, -5);
  scene.add(fillLight);


  /* MATERIALS */

  const materials = {
    wood: new THREE.MeshStandardMaterial({
      color: 0x92765c,
      roughness: 0.72
    }),

    woodDetail: new THREE.MeshStandardMaterial({
      color: 0xb28e6a,
      roughness: 0.8
    }),

    paper: new THREE.MeshStandardMaterial({
      color: 0xf8f3e9,
      roughness: 0.88
    }),

    paperBack: new THREE.MeshStandardMaterial({
      color: 0xe4d8c5,
      roughness: 0.9
    }),

    graphite: new THREE.MeshStandardMaterial({
      color: 0x393632,
      roughness: 0.5
    }),

    bronze: new THREE.MeshStandardMaterial({
      color: 0xa47755,
      metalness: 0.45,
      roughness: 0.4
    }),

    metal: new THREE.MeshStandardMaterial({
      color: 0xaaa49a,
      metalness: 0.75,
      roughness: 0.3
    })
  };


  /* DESK */

  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.2, 8),
    materials.wood
  );

  desk.position.y = -0.18;
  desk.receiveShadow = true;
  desk.castShadow = true;

  scene.add(desk);

  const DESK_SURFACE_Y = desk.position.y + 0.1;


  /* DESK EDGES */

  const edgeMaterial = new THREE.MeshStandardMaterial({
    color: 0x604b39,
    roughness: 0.8
  });

  const frontEdge = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.12, 0.08),
    edgeMaterial
  );

  frontEdge.position.set(0, -0.27, 4.02);
  scene.add(frontEdge);

  const leftEdge = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.12, 8),
    edgeMaterial
  );

  leftEdge.position.set(-6, -0.27, 0);
  scene.add(leftEdge);


  /* DESK OBJECT HELPER */

  function restOnDesk(object, x, z, gap = 0.01) {
    object.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(object);

    object.position.y +=
      DESK_SURFACE_Y - bounds.min.y + gap;
  }


  /* PAPER LINES */

  function addPaperLines(group, width, height, count = 7) {

    const lineMaterial = new THREE.MeshBasicMaterial({
      color: 0xb8aa98,
      transparent: true,
      opacity: 0.65
    });

    for (let i = 0; i < count; i++) {

      const line = new THREE.Mesh(
        new THREE.BoxGeometry(
          width * (0.65 + Math.random() * 0.25),
          0.008,
          0.012
        ),
        lineMaterial
      );

      line.position.set(
        -width * 0.08,
        0.025,
        -height * 0.3 + i * (height * 0.085)
      );

      group.add(line);
    }
  }


  /* MAIN PAPER */

  const mainPaper = new THREE.Group();

  const mainSheet = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.035, 4.6),
    materials.paper
  );

  mainSheet.castShadow = true;
  mainSheet.receiveShadow = true;

  mainPaper.add(mainSheet);

  const paperLines = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.012, 0.018),
    materials.paperBack
  );

  paperLines.position.set(0, 0.025, -0.9);
  mainPaper.add(paperLines);

  addPaperLines(mainPaper, 2.6, 3.2, 9);

  mainPaper.rotation.y = -0.08;
  mainPaper.position.set(0, 0, 0);

  restOnDesk(mainPaper, 0, 0, 0.015);

  scene.add(mainPaper);


  /* SECOND PAPER */

  const secondPaper = new THREE.Mesh(
    new THREE.BoxGeometry(3.3, 0.025, 4.4),
    materials.paperBack
  );

  secondPaper.position.set(0.08, 0, 0.08);
  secondPaper.rotation.y = 0.04;

  restOnDesk(secondPaper, 0.08, 0.08, 0.005);

  scene.add(secondPaper);


  /* PENCIL */

  const pencil = new THREE.Group();

  const pencilBody = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.055,
      0.055,
      3.3,
      12
    ),
    new THREE.MeshStandardMaterial({
      color: 0xb58a5c,
      roughness: 0.55
    })
  );

  pencilBody.rotation.x = Math.PI / 2;
  pencil.add(pencilBody);

  const pencilTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.055, 0.22, 12),
    materials.woodDetail
  );

  pencilTip.rotation.x = -Math.PI / 2;
  pencilTip.position.z = 1.75;

  pencil.add(pencilTip);

  const graphiteTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.018, 0.08, 8),
    materials.graphite
  );

  graphiteTip.rotation.x = -Math.PI / 2;
  graphiteTip.position.z = 1.88;

  pencil.add(graphiteTip);

  const pencilEnd = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.056,
      0.056,
      0.18,
      12
    ),
    materials.bronze
  );

  pencilEnd.rotation.x = Math.PI / 2;
  pencilEnd.position.z = -1.7;

  pencil.add(pencilEnd);

  pencil.rotation.set(0.02, -0.3, 0.05);

  restOnDesk(pencil, 0.3, 2.2, 0.015);

  scene.add(pencil);


  /* ERASER */

  const eraser = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.22, 0.38),
    new THREE.MeshStandardMaterial({
      color: 0xd6a69c,
      roughness: 0.9
    })
  );

  eraser.rotation.y = -0.3;

  restOnDesk(eraser, -2.4, 2.5, 0.01);

  eraser.castShadow = true;
  scene.add(eraser);


  /* RULER */

  const ruler = new THREE.Group();

  const rulerBody = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.045, 0.32),
    new THREE.MeshStandardMaterial({
      color: 0xc9ad82,
      roughness: 0.7,
      transparent: true,
      opacity: 0.9
    })
  );

  ruler.add(rulerBody);

  for (let i = 0; i < 17; i++) {

    const mark = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.01, 0.08),
      materials.graphite
    );

    mark.position.set(
      -1.45 + i * 0.18,
      0.03,
      -0.08
    );

    ruler.add(mark);
  }

  ruler.rotation.y = -0.25;

  restOnDesk(ruler, 2.5, 2.8, 0.01);

  scene.add(ruler);


  /* NOTEBOOK */

  const notebook = new THREE.Group();

  const notebookCover = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.16, 2.3),
    new THREE.MeshStandardMaterial({
      color: 0x8c624b,
      roughness: 0.8
    })
  );

  notebook.add(notebookCover);

  const notebookPages = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.12, 2.22),
    materials.paper
  );

  notebookPages.position.y = 0.09;
  notebook.add(notebookPages);

  const notebookSpine = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.18, 2.3),
    materials.bronze
  );

  notebookSpine.position.x = -0.84;
  notebook.add(notebookSpine);

  notebook.rotation.y = -0.35;

  restOnDesk(notebook, 4, -1.8, 0.01);

  notebook.traverse(object => {
    if (object.isMesh) object.castShadow = true;
  });

  scene.add(notebook);


  /* PAPER CLIP */

  const clipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.12, 0, 0),
    new THREE.Vector3(-0.12, 0.12, 0),
    new THREE.Vector3(0.12, 0.12, 0),
    new THREE.Vector3(0.12, -0.12, 0),
    new THREE.Vector3(-0.07, -0.12, 0),
    new THREE.Vector3(-0.07, 0.07, 0)
  ]);

  const clip = new THREE.Mesh(
    new THREE.TubeGeometry(
      clipCurve,
      48,
      0.018,
      8,
      false
    ),
    materials.metal
  );

  clip.rotation.set(0, 0.3, 0);
  restOnDesk(clip, 1.25, -1.55, 0.025);

  scene.add(clip);


  /* FLOATING SERVICE PAPERS */

  const floatingPapers = [];

  function createFloatingPaper(
    category,
    x,
    y,
    z,
    rotationY,
    width = 2.1,
    height = 2.8
  ) {

    const group = new THREE.Group();

    const sheet = new THREE.Mesh(
      new THREE.BoxGeometry(width, 0.035, height),
      materials.paper
    );

    sheet.castShadow = true;
    sheet.receiveShadow = true;

    group.add(sheet);

    const topLine = new THREE.Mesh(
      new THREE.BoxGeometry(
        width * 0.65,
        0.015,
        0.055
      ),
      materials.bronze
    );

    topLine.position.set(
      0,
      0.03,
      -height * 0.34
    );

    group.add(topLine);

    addPaperLines(
      group,
      width * 0.7,
      height * 0.65,
      6
    );

    const preview = new THREE.Mesh(
      new THREE.BoxGeometry(
        width * 0.65,
        0.025,
        height * 0.22
      ),
      materials.paperBack
    );

    preview.position.set(
      0,
      0.035,
      -height * 0.02
    );

    group.add(preview);

    group.position.set(x, y, z);
    group.rotation.set(
      -0.08,
      rotationY,
      (Math.random() - 0.5) * 0.12
    );

    group.userData.category = category;
    group.userData.baseY = y;
    group.userData.phase = Math.random() * Math.PI * 2;

    scene.add(group);

    floatingPapers.push(group);

    return group;
  }


  /* SERVICE CONCEPT SHEETS */

  createFloatingPaper(
    "presentations",
    -3.2,
    1.8,
    -1.5,
    -0.25,
    2.1,
    2.8
  );

  createFloatingPaper(
    "web",
    3.2,
    2.2,
    -2.5,
    0.2,
    2.2,
    2.8
  );

  createFloatingPaper(
    "graphic",
    0,
    2.7,
    -4,
    -0.15,
    2.3,
    3
  );

  createFloatingPaper(
    "documents",
    -4.2,
    2.4,
    -3.2,
    0.25,
    2,
    2.7
  );


  /* EXTRA FLOATING PAPER DETAILS */

  const smallPaper = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.025, 1.7),
    materials.paper
  );

  smallPaper.position.set(4.2, 1.3, 1.5);
  smallPaper.rotation.set(0.1, -0.3, 0.12);

  scene.add(smallPaper);


  
  /* CAMERA WAYPOINTS */

  const cameraWaypoints = [
    {
      section: "home",
      position: new THREE.Vector3(4.8, 6.5, 8.5),
      target: new THREE.Vector3(0, 0, 0)
    },
    {
      section: "services",
      position: new THREE.Vector3(-7.5, 5.5, 5),
      target: new THREE.Vector3(0, 0.5, -0.5)
    },
    {
      section: "work",
      position: new THREE.Vector3(-5, 7, -7),
      target: new THREE.Vector3(0, 0.5, -1)
    },
    {
      section: "process",
      position: new THREE.Vector3(7, 5.5, -6),
      target: new THREE.Vector3(0, 0.5, 0)
    },
    {
      section: "about",
      position: new THREE.Vector3(8, 6, 4),
      target: new THREE.Vector3(0, 0.5, 0)
    },
    {
      section: "contact",
      position: new THREE.Vector3(0, 5.5, 10),
      target: new THREE.Vector3(0, 0.5, 0)
    }
  ];

  /* CONNECT CAMERA TO REAL PAGE SECTIONS */

  let sectionAnchors = [];

  let scrollPosition =
    window.scrollY + window.innerHeight * 0.5;

  function refreshSectionAnchors() {

    sectionAnchors = cameraWaypoints
      .map(waypoint => {

        const element = document.querySelector(
          `[data-world-section="${waypoint.section}"]`
        );

        if (!element) return null;

        const rect = element.getBoundingClientRect();

        return {
          waypoint,
          position:
            rect.top +
            window.scrollY +
            rect.height * 0.5
        };
      })
      .filter(Boolean);

    sectionAnchors.sort(
      (a, b) => a.position - b.position
    );
  }

  function updateScrollPosition() {

    scrollPosition =
      window.scrollY + window.innerHeight * 0.5;
  }

  window.addEventListener(
    "scroll",
    updateScrollPosition,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    refreshSectionAnchors
  );

  window.addEventListener(
    "load",
    refreshSectionAnchors
  );

  refreshSectionAnchors();
  updateScrollPosition();


  /* CAMERA MOVEMENT */

  const currentCameraPosition = camera.position.clone();

  const currentCameraTarget =
    new THREE.Vector3(0, 0, 0);

  const desiredCameraPosition =
    new THREE.Vector3();

  const desiredCameraTarget =
    new THREE.Vector3();

  function updateCamera(delta) {

    if (sectionAnchors.length < 2) return;

    let segment = 0;
    let progress = 0;

    if (scrollPosition <= sectionAnchors[0].position) {

      segment = 0;
      progress = 0;

    } else if (
      scrollPosition >=
      sectionAnchors[sectionAnchors.length - 1].position
    ) {

      segment = sectionAnchors.length - 2;
      progress = 1;

    } else {

      for (let i = 0; i < sectionAnchors.length - 1; i++) {

        const start = sectionAnchors[i];
        const end = sectionAnchors[i + 1];

        if (
          scrollPosition >= start.position &&
          scrollPosition <= end.position
        ) {

          segment = i;

          progress =
            (scrollPosition - start.position) /
            (end.position - start.position);

          break;
        }
      }
    }

    /* Smooth transition */

    progress =
      progress * progress * (3 - 2 * progress);

    const start = sectionAnchors[segment].waypoint;
    const end = sectionAnchors[segment + 1].waypoint;

    desiredCameraPosition
      .copy(start.position)
      .lerp(end.position, progress);

    desiredCameraTarget
      .copy(start.target)
      .lerp(end.target, progress);

    /* Frame-rate independent camera smoothing */

    const smoothing =
      1 - Math.exp(-3.5 * delta);

    currentCameraPosition.lerp(
      desiredCameraPosition,
      smoothing
    );

    currentCameraTarget.lerp(
      desiredCameraTarget,
      smoothing
    );

    camera.position.copy(currentCameraPosition);

    camera.lookAt(currentCameraTarget);
       }
   

  



  /* FLOATING ANIMATION */

  const clock = new THREE.Clock();

  function updateFloatingObjects(time) {

    floatingPapers.forEach((paper, index) => {

      const phase = paper.userData.phase;

      paper.position.y =
        paper.userData.baseY +
        Math.sin(time * 0.7 + phase) * 0.12;

      paper.rotation.z =
        Math.sin(time * 0.45 + phase) * 0.035;

      paper.rotation.x =
        -0.08 +
        Math.cos(time * 0.4 + phase) * 0.025;
    });

    smallPaper.position.y =
      1.3 + Math.sin(time * 0.6) * 0.08;
  }


function animate() {

  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  const elapsed = clock.elapsedTime;

  updateCamera(delta);
  updateFloatingObjects(elapsed);

  renderer.render(scene, camera);
}

animate();


  /* RESPONSIVE RESIZE */

  function resizeScene() {

    camera.aspect =
      window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );
  }

  window.addEventListener(
    "resize",
    resizeScene
  );

  console.log("MVSOOM continuous 3D world initialized.");

}

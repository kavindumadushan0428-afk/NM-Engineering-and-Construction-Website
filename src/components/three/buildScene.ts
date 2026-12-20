import {
  BoxGeometry,
  BufferGeometry,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  OrthographicCamera,
  Scene,
  SphereGeometry,
  WebGLRenderer,
  PCFSoftShadowMap,
  DoubleSide,
  CylinderGeometry,
} from "three";

// Metres, Y up. Each construction layer shares one datum and one transform.
// Batch identical shapes per phase so that adding a louvre costs no draw call.
export function buildScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const scene = new Scene();
  const camera = new OrthographicCamera(-10, 10, 8, -8, 0.1, 100);
  const sky = new HemisphereLight(0xfff8ee, 0xc6c3be, 1.72);
  const sun = new DirectionalLight(0xffedd2, 2.4);
  sun.position.set(9, 16, 8);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -14,
    right: 14,
    top: 14,
    bottom: -14,
    near: 0.1,
    far: 45,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.bias = -0.00018;
  sun.shadow.normalBias = 0.021;
  scene.add(sky, sun);

  const cube = new BoxGeometry();
  const shrub = new SphereGeometry(0.5, 9, 7);
  const trunk = new CylinderGeometry(0.37, 0.5, 1, 9);
  const frond = new BufferGeometry();
  const vertices: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16,
      y = 2.7 * t - 3.2 * t * t,
      width = Math.sin(Math.PI * t) * 0.16 * (i % 2 ? 0.78 : 1);
    vertices.push(-width, y - width, t, 0, y, t, width, y - width, t);
    if (i)
      for (const a of [i * 3 - 3, i * 3 - 2])
        indices.push(a, a + 3, a + 1, a + 1, a + 3, a + 4);
  }
  frond.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  frond.setIndex(indices);
  frond.computeVertexNormals();
  const matte = new MeshStandardMaterial({ roughness: 0.86 });
  const leaves = new MeshStandardMaterial({ side: DoubleSide, roughness: 0.9 });
  const glass = new MeshStandardMaterial({
    transparent: true,
    opacity: 0.47,
    depthWrite: false,
    roughness: 0.15,
  });
  const lamps = new MeshStandardMaterial({
    emissive: 0xffb65a,
    emissiveIntensity: 1.4,
  });
  const phases: Group[] = [];
  const batches: InstancedMesh[] = [];
  const temp = new Object3D();
  const stone = 0xd1c7b7,
    plaster = 0xf6f2e9,
    steel = 0x303437,
    wood = 0xae6637,
    concrete = 0xc5c0b7;
  function layer(
    start: number,
    end: number,
    base: number,
    mode: "grow" | "draw" | "settle" = "grow",
  ) {
    const group = new Group();
    group.userData = { start, end, base, mode };
    phases.push(group);
    scene.add(group);
    const parts = new Map<
      string,
      {
        shape: BufferGeometry;
        material: MeshStandardMaterial;
        items: { matrix: typeof temp.matrix; color: Color }[];
      }
    >();
    function part(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      color: number,
      shape: BufferGeometry = cube,
      material = matte,
      turn = 0,
      tilt = 0,
    ) {
      const key = shape.id + "-" + material.id;
      if (!parts.has(key)) parts.set(key, { shape, material, items: [] });
      temp.position.set(x, y - base, z);
      temp.rotation.set(tilt, turn, 0, "YXZ");
      temp.scale.set(w, h, d);
      temp.updateMatrix();
      parts
        .get(key)!
        .items.push({ matrix: temp.matrix.clone(), color: new Color(color) });
    }
    function finish() {
      for (const { shape, material, items } of parts.values()) {
        const mesh = new InstancedMesh(shape, material, items.length);
        mesh.castShadow = material === matte || material === leaves;
        mesh.receiveShadow = material === matte;
        items.forEach(({ matrix, color }, i) => {
          mesh.setMatrixAt(i, matrix);
          mesh.setColorAt(i, color);
        });
        group.add(mesh);
        batches.push(mesh);
      }
    }
    return { part, finish };
  }
  const land = layer(-1, 0, 0);
  land.part(0, -0.32, 0, 18, 0.56, 14, 0xafa498);
  land.part(0, -0.025, 0, 18.04, 0.05, 14.04, 0xe9e3d8);
  land.finish();

  const grid = layer(0, 0.1, 0, "draw");
  for (let i = -8; i <= 8; i++)
    grid.part(i, 0.009, 0, 0.018, 0.01, 13.8, 0xa79988);
  for (let i = -6; i <= 6; i++)
    grid.part(0, 0.009, i, 17.8, 0.01, 0.018, 0xa79988);
  for (const x of [-5, 5])
    for (const z of [-4, 3]) {
      grid.part(x, 0.02, z, 0.5, 0.03, 0.06, 0xbd272b);
      grid.part(x, 0.02, z, 0.06, 0.03, 0.5, 0xbd272b);
      grid.part(x, 0.18, z, 0.06, 0.36, 0.06, 0xbd272b);
    }
  grid.finish();
  const plan = layer(0.1, 0.2, 0, "draw");
  for (const x of [-5, 5]) plan.part(x, 0.035, -0.5, 0.14, 0.035, 7, steel);
  for (const z of [-4, 3]) plan.part(0, 0.035, z, 10, 0.035, 0.14, steel);
  for (const x of [-1.7, 1.7])
    plan.part(x, 0.035, -2.25, 0.11, 0.035, 3.5, steel);
  for (const x of [0, 3.8]) plan.part(x, 0.035, -0.5, 2.4, 0.035, 0.12, steel);
  for (let i = 0; i < 18; i++)
    plan.part(-4.15, 0.035, 2.5 - i * 0.25, 1.25, 0.04, 0.055, steel);
  for (const x of [-5, 5]) plan.part(x, 0.035, 4.6, 0.04, 0.04, 0.7, 0xbd272b);
  plan.part(0, 0.035, 4.6, 10.5, 0.04, 0.04, 0xbd272b);
  plan.finish();

  const base = layer(0.2, 0.3, 0);
  base.part(0, 0.16, -0.5, 10.4, 0.32, 7.4, 0x867f74);
  base.part(0, 0.39, 0, 10.8, 0.18, 8.7, concrete);
  for (let i = 0; i < 3; i++)
    base.part(
      1,
      0.075 * (3 - i),
      4.5 + i * 0.34,
      8.8,
      0.15 * (3 - i),
      0.34,
      stone,
    );
  base.finish();
  const frame = layer(0.3, 0.4, 0.48);
  const upper = layer(0.46, 0.51, 3.68);
  const beams = layer(0.4, 0.46, 3.22);
  for (const x of [-5, -1.7, 1.7, 5]) {
    for (const z of [-4, -0.5, 3]) {
      frame.part(x, 1.95, z, 0.25, 2.94, 0.25, concrete);
      upper.part(x, 5.05, z, 0.23, 2.74, 0.23, concrete);
    }
    beams.part(x, 3.36, -0.5, 0.26, 0.28, 7.3, concrete);
  }
  for (const z of [-4, -0.5, 3])
    beams.part(
      z === -0.5 ? 0.875 : 0,
      3.36,
      z,
      z === -0.5 ? 8.55 : 10.3,
      0.29,
      0.26,
      concrete,
    );
  // A stairwell along the west wall joins both levels.
  beams.part(1.15, 3.59, -0.15, 9.1, 0.2, 8.7, plaster);
  beams.part(-5.3, 3.59, -0.15, 0.8, 0.2, 8.7, plaster);
  beams.part(-4.15, 3.59, -3.2, 1.5, 0.2, 2.6, plaster);
  beams.part(-4.15, 3.59, 2.9, 1.5, 0.2, 2.6, plaster);
  const stair = layer(0.42, 0.5, 0.48);
  for (let i = 0; i < 18; i++) {
    const rise = ((i + 1) * 3.21) / 18;
    stair.part(
      -4.15,
      0.48 + rise / 2,
      2.5 - i * 0.25,
      1.32,
      rise,
      0.25,
      concrete,
    );
  }
  stair.finish();
  frame.finish();
  beams.finish();
  upper.finish();
  for (const level of [0, 1]) {
    const y = level ? 3.69 : 0.48,
      h = level ? 2.72 : 3.0;
    const walls = layer(0.5 + level * 0.03, 0.58 + level * 0.02, y);
    const windows = layer(0.6, 0.69, y);
    const trim = layer(0.7, 0.8, y);
    walls.part(0, y + h / 2, -4, 10, h, 0.2, plaster);
    walls.part(-5, y + h / 2, -0.5, 0.2, h, 7, plaster);
    walls.part(5, y + h / 2, -2.25, 0.2, h, 3.5, plaster);
    walls.part(-4.16, y + h / 2, 3, 1.68, h, 0.2, plaster);
    walls.part(-2.55, y + (h + 2.48) / 2, 3, 1.54, h - 2.48, 0.2, plaster);
    for (const x of [-1.7, 1.7])
      walls.part(x, y + h / 2, -2.25, 0.16, h, 3.5, plaster);
    for (const x of [0, 3.85])
      walls.part(x, y + h / 2, -0.5, 2.3, h, 0.15, 0xe6dcc9);
    windows.part(1.7, y + h / 2, 3, 6.58, h, 0.035, 0x526d79, cube, glass);
    windows.part(5, y + h / 2, 1.25, 0.035, h, 3.5, 0x526d79, cube, glass);
    for (let i = 0; i <= 8; i++)
      windows.part(-1.62 + i * 0.82, y + h / 2, 3.04, 0.055, h, 0.1, steel);
    for (let i = 0; i <= 4; i++)
      windows.part(5.05, y + h / 2, -0.48 + i * 0.86, 0.09, h, 0.055, steel);
    for (const dy of [0.05, h - 0.48, h - 0.05]) {
      windows.part(1.7, y + dy, 3.055, 6.64, 0.055, 0.08, steel);
      windows.part(5.055, y + dy, 1.25, 0.08, 0.055, 3.5, steel);
    }
    windows.part(-2.58, y + 1.24, 3.12, 1.38, 2.48, 0.08, wood);
    trim.part(-2.12, y + 1.18, 3.2, 0.04, 0.8, 0.06, steel);
    for (let i = 0; i < (level ? 24 : 12); i++)
      trim.part(
        -5.05 + i * 0.14,
        y + h / 2,
        3.23,
        0.077,
        h,
        0.22,
        i % 3 ? wood : 0x8d512c,
      );
    for (let i = 0; i < 22; i++)
      trim.part(5.17, y + h / 2, -4 + i * 0.16, 0.24, h, 0.08, wood);
    for (let i = 0; i < 6; i++)
      trim.part(
        -1.5 + i * 1.22,
        y + h - 0.08,
        2.45,
        0.18,
        0.06,
        0.18,
        0xffde99,
        cube,
        lamps,
      );
    // Interior seating and low table behind the corner glazing.
    trim.part(2.9, y + 0.23, 0.8, 2.85, 0.46, 0.98, 0xe3c6a4);
    trim.part(2.9, y + 0.64, 0.42, 2.85, 0.52, 0.26, 0xe3c6a4);
    trim.part(2.85, y + 0.2, 1.95, 1.36, 0.4, 0.67, wood);
    walls.finish();
    windows.finish();
    trim.finish();
  }
  const roof = layer(0.64, 0.7, 6.41, "settle");
  roof.part(0, 6.51, -0.15, 11.9, 0.21, 9, plaster);
  roof.part(0, 6.64, -0.15, 11.98, 0.065, 9.08, steel);
  roof.part(0, 6.38, -0.15, 11.8, 0.07, 8.9, wood);
  for (let i = 0; i < 23; i++)
    roof.part(-5.72 + i * 0.52, 6.69, -0.15, 0.025, 0.045, 9.06, 0x46494a);
  roof.finish();
  const deck = layer(0.7, 0.8, 3.68);
  for (let i = 0; i < 15; i++)
    deck.part(-5.5 + i * 0.78, 4.2, 4.04, 0.045, 1.05, 0.045, steel);
  for (let i = 0; i < 6; i++)
    deck.part(-0.05, 3.85 + i * 0.17, 4.04, 11.04, 0.028, 0.035, steel);
  deck.part(-0.05, 4.74, 4.04, 11.08, 0.07, 0.08, wood);
  for (const x of [-5.5, 5.42]) {
    deck.part(x, 4.21, 2.2, 0.04, 1.05, 3.7, 0x829094, cube, glass);
    deck.part(x, 4.74, 2.2, 0.065, 0.07, 3.7, steel);
  }
  deck.finish();
  const lights = layer(0.81, 0.9, 0.48);
  for (const y of [0.48, 3.69]) {
    for (const x of [0, 3.45]) {
      lights.part(x, y + 1.82, 0.12, 0.026, 1.32, 0.026, steel);
      lights.part(x, y + 1.62, 0.12, 0.52, 0.25, 0.52, 0xffd79c, shrub, lamps);
      lights.part(x, y + 1.24, -0.402, 1.45, 1.55, 0.04, 0xffc183, cube, lamps);
    }
  }
  lights.finish();
  const garden = layer(0.8, 0.9, 0);
  const planter = layer(0.81, 0.9, 3.69);
  planter.part(3.42, 3.92, 3.65, 3.1, 0.46, 0.56, stone);
  for (let i = 0; i < 22; i++)
    planter.part(
      2 + i * 0.135,
      4.2,
      3.68 + Math.sin(i) * 0.12,
      0.42,
      0.52 + Math.cos(i) * 0.28,
      0.5,
      i % 2 ? 0x52723b : 0x80954a,
      shrub,
    );
  planter.finish();
  garden.part(0, 0.028, 0, 17.96, 0.055, 13.95, 0x869457);
  for (let i = 0; i < 4; i++)
    garden.part(1, 0.08, 5.56 + 0.41 * i, 2.75, 0.06, 0.35, stone);
  for (let i = 0; i < 10; i++)
    garden.part(6.45, 0.08, -3.7 + i * 0.87, 1.25, 0.06, 0.68, stone);
  for (const [x, z, h] of [
    [-7, 2, 5.9],
    [-6, -4.8, 7.4],
    [7.1, -4.2, 5.4],
    [7, 4.7, 3.3],
    [-5.8, 4.5, 3.1],
  ]) {
    garden.part(x, h / 2, z, 0.22, h, 0.22, 0x79573e, trunk);
    for (let i = 0; i < 16; i++) {
      const k = Math.min(1, h / 5);
      garden.part(
        x,
        h,
        z,
        1.38 * k,
        1.4 * k,
        (1.9 + (i % 3) * 0.18) * k,
        i % 2 ? 0x426830 : 0x64813d,
        frond,
        leaves,
        i * 2.4,
        ((i % 5) - 2) * 0.29,
      );
    }
  }
  for (let i = 0; i < 100; i++) {
    const x = i < 40 ? -8.2 : i < 80 ? 8.2 : Math.sin(i * 4) * 5.6;
    const z = i < 80 ? (i % 40) * 0.33 - 6.5 : -6;
    const h = 0.65 + 0.38 * Math.sin(i * 17);
    garden.part(
      x + Math.sin(i) * 0.28,
      h * 0.45,
      z,
      1.14,
      h,
      0.88,
      i % 3 ? 0x4c6b36 : 0x80964c,
      shrub,
    );
  }
  garden.finish();
  const warm = layer(0.87, 0.94, 0);
  for (const x of [-0.7, 2.7, 5.8, -4.7]) {
    warm.part(x, 0.29, 5.96, 0.12, 0.5, 0.12, steel);
    warm.part(x, 0.59, 5.96, 0.13, 0.11, 0.13, 0xffd99a, cube, lamps);
  }
  warm.finish();

  const ease = (x: number) => {
    const t = Math.max(0, Math.min(x, 1));
    return t * t * (3 - 2 * t);
  };
  let width = 0,
    height = 0;
  function render(progress: number, rotation = 0) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w;
      height = h;
      renderer.setPixelRatio(Math.min(1.65, devicePixelRatio, 1400 / w));
      renderer.setSize(w, h, false);
    }
    for (const group of phases) {
      const { start, end, base, mode } = group.userData;
      const t = ease((progress - start) / (end - start));
      group.visible = t > 0;
      group.position.y = base;
      if (mode === "draw") {
        const fade = 1 - ease((progress - 0.21) / 0.09);
        group.visible = t * fade > 0;
        group.scale.x = t * fade;
      } else if (mode === "settle") {
        group.position.y += 1.6 * (1 - t);
        group.scale.y = t;
      } else group.scale.y = t;
    }
    const orbit = ease((progress - 0.16) / 0.84);
    const az =
      rotation + 0.08 + 0.65 * orbit - 0.3 * ease((progress - 0.86) / 0.14);
    const pitch = 1.39 - 1.04 * orbit;
    // Keep the site rectangle inside the frame when viewed from a corner.
    const half = Math.max(
      ((9.2 * Math.abs(Math.cos(az)) + 7.2 * Math.abs(Math.sin(az))) * h) / w,
      (9.2 * Math.abs(Math.sin(az)) + 7.2 * Math.abs(Math.cos(az))) *
        Math.sin(pitch) +
        0.7,
      8.55 + 2.65 * Math.sin(orbit * Math.PI),
      ((10 + 2 * Math.sin(orbit * Math.PI) + 1.6 * orbit) * h) / w,
    );
    // Keep the tops of the rear palms in view as the camera drops to facade height.
    const y =
      2.55 * ease((progress - 0.25) / 0.45) +
      0.65 * ease((progress - 0.8) / 0.1);
    camera.position.set(
      35 * Math.sin(az) * Math.cos(pitch),
      y + 35 * Math.sin(pitch),
      35 * Math.cos(az) * Math.cos(pitch),
    );
    camera.lookAt(0, y, 0);
    Object.assign(camera, {
      left: (-half * w) / h,
      right: (half * w) / h,
      top: half,
      bottom: -half,
    });
    camera.updateProjectionMatrix();
    const evening = ease((progress - 0.81) / 0.16);
    sun.color.setRGB(1, 0.87 - evening * 0.15, 0.72 - evening * 0.27);
    sky.intensity = 1.85 - evening * 0.37;
    lamps.emissiveIntensity = evening * 2.3;
    renderer.render(scene, camera);
  }
  function dispose() {
    for (const item of [
      ...batches,
      cube,
      frond,
      shrub,
      trunk,
      matte,
      glass,
      lamps,
      leaves,
      sun.shadow,
      renderer,
    ])
      item.dispose();
  }
  return { render, dispose };
}

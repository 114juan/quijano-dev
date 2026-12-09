'use strict';

(function (global) {
  // =========================================================================
  // Choreographed 62-Cubie Three.js 3D Megaminx Engine
  // - Flatter, straighter minimalist tiles (kInner=0.46, tSplit=0.27, shallow
  //   extrude + minimal <=0.005 bevel, matte paper-satin roughness=0.68)
  // - ZERO face monograms or text on tiles
  // - Cryptographically random congruent 24-move scramble + randomized 12-face
  //   solving route on every reload
  // - 4 beats per step k (1..12, u in 0..1), never opening during a turn:
  //     Beat 1 (0.00..0.10): close the open pieces flush
  //     Beat 2 (0.10..0.36): mechanical +-72/+-144 turns, camera follows
  //     Beat 3 (0.36..0.46): zoom in and open the target face
  //     Beat 4 (0.46..1.00): project text written on the face (app.js)
  // - Finale (12..13): last face closes, cube slides to a random side
  // =========================================================================

  function randomInt(max) {
    if (global.crypto && global.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      global.crypto.getRandomValues(buf);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function createMegaminxEngine(options) {
    const canvas = options.canvas;
    const facesMeta = options.faces; // 12 items { id, color }
    const onStateChange = options.onStateChange || function () {};
    const onFaceClick = options.onFaceClick || function () {};
    const onFaceHover = options.onFaceHover || function () {};

    if (!canvas || typeof global.THREE === 'undefined') {
      return null;
    }

    const THREE = global.THREE;
    const PHI = (1 + Math.sqrt(5)) / 2;
    const R_IN = 1.0;
    const STEP_ANGLE = (2 * Math.PI) / 5; // 72 deg
    const DOT_ADJ = 0.4;
    const DOT_SLICE = 0.68;
    const MAX_PROGRESS = 13;
    const TOTAL_MOVES = 24;
    // Beat boundaries inside each step (u in 0..1). Reading gets the longest
    // share so the text has room to appear and leave while scrolling.
    const B_CLOSE = 0.1;
    const B_TURN = 0.36;
    const B_OPEN = 0.46;
    // Reading stop (u) where each project's text is fully visible
    const PHASE_U = [0.72];
    const onFrame = options.onFrame || function () {};

    const prefersReduced =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let scene, camera, renderer, raycaster;
    let megaminxGroup, shadowPlane, hemiLight, keyLight, fillLight, rimLight;
    let faceNormals = [];
    let faceFrames = [];
    let cubies = [];
    let hitMeshes = [];
    let homeSliceIds = [];

    // Scramble, randomized route & continuous progress state
    let solvingPath = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    let moves = [];            // 24 forward solve moves { faceId, mult, angle }
    let snapshots = [];        // 25 exact congruent 62-cubie states [0..24]
    let currentProgress = 0;   // smoothly damped [0..13]
    let targetProgress = 0;    // driven by dual-axis scroll & autoplay
    let scrambleId = 0;

    // Tracked telemetry for UI & verification
    let currentBeat = 'intro-open';
    let currentMaxLift = 0.34;
    let currentOverlayOpacity = 0;
    let currentActiveFaceId = 0;
    let currentReadT = -1;     // 0..1 inside the reading beat, -1 elsewhere
    let currentFinaleU = 0;    // 0..1 across the finale step
    let currentSideT = 0;      // 0..1 how far the solved cube slid aside
    let finaleSide = 1;        // +1 cube ends on the right, -1 on the left
    let viewW = 1;
    let viewH = 1;

    // Autoplay & visual scramble state
    let isAutoSolving = false;
    let isScramblingAnim = false;
    let pendingTargetRoute = null;
    let pendingTargetMoves = null;
    let pendingTargetSnapshots = null;
    let solveAfterScramble = false;
    let scrambleAnim = null;
    let scrambleSteps = [];
    let scrambleStepIdx = 0;
    let scrambleStepT = 0;
    let pendingFinaleSide = 1;

    // Camera state (macro, turn orbit, zoomed-in face reading)
    let camPos = new THREE.Vector3(0.4, 1.3, 5.4);
    let targetCamDir = new THREE.Vector3(0.08, 0.25, 0.96).normalize();
    let targetCamDist = 5.5;
    let currentCamDist = 5.5;
    let inspectYaw = 0;
    let inspectPitch = 0;
    let isDragging = false;
    let dragMoved = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let idleTime = 0;
    let hoveredFace = -1;
    let lastTime = performance.now();
    let lastUiEmitKey = '';
    let rafId = null;
    let renderPaused = false; // true while a full-height panel covers the cube

    // -----------------------------------------------------------------------
    // 1. Exact Upright Traditional Megaminx Geometry (Flatter, Straighter)
    // -----------------------------------------------------------------------
    function computeDodecahedronGeometry() {
      const raw = [
        [0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI],
        [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0],
        [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1]
      ].map((v) => new THREE.Vector3(v[0], v[1], v[2]).normalize());

      const tilt = -Math.atan2(PHI, 1);
      const qAlign = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), tilt);
      const aligned = raw.map((v) => v.clone().applyQuaternion(qAlign).normalize());

      const south = aligned.filter((v) => v.y < -0.9);
      const lower = aligned.filter((v) => v.y < -0.1 && v.y >= -0.9);
      const upper = aligned.filter((v) => v.y > 0.1 && v.y <= 0.9);
      const north = aligned.filter((v) => v.y > 0.9);

      const sortAz = (arr) =>
        arr.sort((a, b) => {
          const angA = (Math.atan2(a.x, a.z) + Math.PI * 2) % (Math.PI * 2);
          const angB = (Math.atan2(b.x, b.z) + Math.PI * 2) % (Math.PI * 2);
          return angA - angB;
        });

      faceNormals = [...sortAz(upper), ...north, ...sortAz(lower), ...south];

      faceFrames = faceNormals.map((n) => {
        const refUp = Math.abs(n.y) > 0.9
          ? new THREE.Vector3(0, 0, n.y > 0 ? -1 : 1)
          : new THREE.Vector3(0, 1, 0);
        const u = new THREE.Vector3().crossVectors(refUp, n).normalize();
        const v = new THREE.Vector3().crossVectors(n, u).normalize();
        return { u, v, n: n.clone() };
      });

      const vertices = [];
      for (let a = 0; a < 12; a++) {
        for (let b = a + 1; b < 12; b++) {
          if (faceNormals[a].dot(faceNormals[b]) < DOT_ADJ) continue;
          for (let c = b + 1; c < 12; c++) {
            if (faceNormals[a].dot(faceNormals[c]) > DOT_ADJ && faceNormals[b].dot(faceNormals[c]) > DOT_ADJ) {
              const s = new THREE.Vector3().add(faceNormals[a]).add(faceNormals[b]).add(faceNormals[c]);
              const pos = s.clone().multiplyScalar(R_IN / s.dot(faceNormals[a]));
              vertices.push({ id: vertices.length, pos, faces: [a, b, c] });
            }
          }
        }
      }

      const edges = [];
      for (let a = 0; a < 12; a++) {
        for (let b = a + 1; b < 12; b++) {
          if (faceNormals[a].dot(faceNormals[b]) > DOT_ADJ) {
            edges.push({ id: edges.length, faces: [a, b] });
          }
        }
      }

      return { qAlign, vertices, edges };
    }

    function insetPoly2D(pts, margin) {
      let cx = 0;
      let cy = 0;
      for (const p of pts) {
        cx += p.x;
        cy += p.y;
      }
      cx /= pts.length;
      cy /= pts.length;
      return pts.map((p) => {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const len = Math.hypot(dx, dy) || 1;
        const sc = Math.max(0.25, (len - margin) / len);
        return new THREE.Vector2(cx + dx * sc, cy + dy * sc);
      });
    }

    function ensureCCW(pts) {
      let area = 0;
      for (let i = 0; i < pts.length; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % pts.length];
        area += p1.x * p2.y - p2.x * p1.y;
      }
      return area < 0 ? pts.slice().reverse() : pts;
    }

    // Banner look: ivory pieces with a soft tint of the face color and a
    // hairline in that color. Only the brand face (0) is solid orange.
    const IVORY = new THREE.Color('#F6F4EF');
    function capColorsFor(faceId, hex) {
      const full = new THREE.Color(hex);
      if (faceId === 0) {
        return { fill: full, line: new THREE.Color('#C25A0A') };
      }
      return { fill: IVORY.clone().lerp(full, 0.2), line: full };
    }

    // Flat, straight tile: shallow extrude, minimal bevel, matte finish
    function createFlatTile(pts2D, faceId, baseMat, capColorHex) {
      const tileGroup = new THREE.Group();
      const { u, v, n } = faceFrames[faceId];
      const basis = new THREE.Matrix4().makeBasis(u, v, n);
      tileGroup.position.copy(n).multiplyScalar(R_IN);
      tileGroup.quaternion.setFromRotationMatrix(basis);

      const backingPts = ensureCCW(insetPoly2D(pts2D, 0.011));
      const backingGeo = new THREE.ExtrudeGeometry(new THREE.Shape(backingPts), {
        depth: 0.12,
        bevelEnabled: true,
        bevelThickness: 0.004,
        bevelSize: 0.003,
        bevelSegments: 1
      });
      backingGeo.translate(0, 0, -0.12);
      const backingMesh = new THREE.Mesh(backingGeo, baseMat);
      backingMesh.castShadow = true;
      backingMesh.receiveShadow = true;
      tileGroup.add(backingMesh);

      const tones = capColorsFor(faceId, capColorHex);
      const capColor = tones.fill.clone().convertSRGBToLinear();
      const capMat = new THREE.MeshStandardMaterial({
        color: capColor,
        roughness: 0.82,
        metalness: 0.02,
        emissive: capColor.clone(),
        emissiveIntensity: 0
      });

      const capPts = ensureCCW(insetPoly2D(pts2D, 0.017));
      const capGeo = new THREE.ExtrudeGeometry(new THREE.Shape(capPts), {
        depth: 0.015,
        bevelEnabled: true,
        bevelThickness: 0.005,
        bevelSize: 0.004,
        bevelSegments: 2
      });
      capGeo.translate(0, 0, 0.001);
      const capMesh = new THREE.Mesh(capGeo, capMat);
      capMesh.castShadow = true;
      capMesh.receiveShadow = true;
      capMesh.userData = { homeFaceId: faceId };
      tileGroup.add(capMesh);

      // Hairline outline on top of the cap, like the banner drawing
      const linePts = insetPoly2D(capPts, 0.006).map((p) => new THREE.Vector3(p.x, p.y, 0.0215));
      const outline = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(linePts),
        new THREE.LineBasicMaterial({ color: tones.line.clone().convertSRGBToLinear(), transparent: true, opacity: 0.9 })
      );
      tileGroup.add(outline);

      return { tileGroup, capMesh };
    }

    function buildMegaminxCubies(qAlign, vertices, edges) {
      megaminxGroup = new THREE.Group();
      scene.add(megaminxGroup);

      const coreGeo = new THREE.DodecahedronGeometry(0.955, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xcdc7bc).convertSRGBToLinear(),
        roughness: 0.9,
        metalness: 0.04
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.quaternion.copy(qAlign);
      coreMesh.receiveShadow = true;
      megaminxGroup.add(coreMesh);

      const graphiteMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xe6e1d8).convertSRGBToLinear(),
        roughness: 0.9,
        metalness: 0.04
      });

      cubies = [];
      hitMeshes = [];

      // 12 Fixed Centers
      const centerCubies = [];
      for (let f = 0; f < 12; f++) {
        const g = new THREE.Group();
        megaminxGroup.add(g);
        const c = {
          id: cubies.length,
          type: 'center',
          homeFace: f,
          group: g,
          homeAnchor: faceNormals[f].clone(),
          capMeshes: []
        };
        cubies.push(c);
        centerCubies.push(c);
      }

      // 30 Edges
      const edgeMap = new Map();
      edges.forEach((e) => {
        const key = e.faces[0] + '-' + e.faces[1];
        const g = new THREE.Group();
        megaminxGroup.add(g);
        const anchor = new THREE.Vector3()
          .add(faceNormals[e.faces[0]])
          .add(faceNormals[e.faces[1]])
          .normalize();
        const c = {
          id: cubies.length,
          type: 'edge',
          group: g,
          homeAnchor: anchor,
          capMeshes: []
        };
        cubies.push(c);
        edgeMap.set(key, c);
      });

      // 20 Corners
      const cornerMap = new Map();
      vertices.forEach((v) => {
        const key = v.faces.join('-');
        const g = new THREE.Group();
        megaminxGroup.add(g);
        const anchor = v.pos.clone().normalize();
        const c = {
          id: cubies.length,
          type: 'corner',
          group: g,
          homeAnchor: anchor,
          capMeshes: []
        };
        cubies.push(c);
        cornerMap.set(key, c);
      });

      // Traditional Megaminx proportions: kInner = 0.46, tSplit = 0.27
      const kInner = 0.46;
      const tSplit = 0.27;

      for (let f = 0; f < 12; f++) {
        const { u, v, n } = faceFrames[f];
        const colorHex = (facesMeta[f] && facesMeta[f].color) || '#F29A52';

        const faceVerts = vertices
          .filter((vtx) => vtx.faces.includes(f))
          .map((vtx) => {
            const rel = vtx.pos.clone().sub(n.clone().multiplyScalar(R_IN));
            const px = rel.dot(u);
            const py = rel.dot(v);
            return { vtx, p2: new THREE.Vector2(px, py), ang: Math.atan2(py, px) };
          })
          .sort((a, b) => a.ang - b.ang);

        const P = faceVerts.map((item) => item.p2);
        const Q = P.map((p) => p.clone().multiplyScalar(kInner));

        // 1) Center pentagon (ZERO monogram/text)
        const { tileGroup: centerTile, capMesh: centerCap } = createFlatTile(Q, f, graphiteMat, colorHex);
        centerCap.userData.cubieId = centerCubies[f].id;
        centerCubies[f].group.add(centerTile);
        centerCubies[f].capMeshes.push(centerCap);
        hitMeshes.push(centerCap);

        // 2) 5 Trapezoid Edges + 3) 5 Kite Corners
        for (let i = 0; i < 5; i++) {
          const next = (i + 1) % 5;
          const prev = (i + 4) % 5;

          const sharedFaces = faceVerts[i].vtx.faces.filter((fid) => faceVerts[next].vtx.faces.includes(fid));
          const otherFace = sharedFaces.find((fid) => fid !== f);
          const eKey = f < otherFace ? f + '-' + otherFace : otherFace + '-' + f;
          const edgeCubie = edgeMap.get(eKey);

          const eA = P[i].clone().lerp(P[next], tSplit);
          const eB = P[i].clone().lerp(P[next], 1 - tSplit);
          const edgePoly = [Q[i], eA, eB, Q[next]];
          const { tileGroup: edgeTile, capMesh: edgeCap } = createFlatTile(edgePoly, f, graphiteMat, colorHex);
          edgeCap.userData.cubieId = edgeCubie.id;
          edgeCubie.group.add(edgeTile);
          edgeCubie.capMeshes.push(edgeCap);
          hitMeshes.push(edgeCap);

          const cKey = faceVerts[i].vtx.faces.join('-');
          const cornerCubie = cornerMap.get(cKey);

          const cPrev = P[prev].clone().lerp(P[i], 1 - tSplit);
          const cNext = P[i].clone().lerp(P[next], tSplit);
          const cornerPoly = [Q[i], cPrev, P[i], cNext];
          const { tileGroup: cornerTile, capMesh: cornerCap } = createFlatTile(cornerPoly, f, graphiteMat, colorHex);
          cornerCap.userData.cubieId = cornerCubie.id;
          cornerCubie.group.add(cornerTile);
          cornerCubie.capMeshes.push(cornerCap);
          hitMeshes.push(cornerCap);
        }
      }

      homeSliceIds = faceNormals.map((n) => {
        const list = [];
        for (let i = 0; i < cubies.length; i++) {
          if (cubies[i].homeAnchor.dot(n) > DOT_SLICE) list.push(i);
        }
        return list;
      });
    }

    function createContactShadow() {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
      g.addColorStop(0, 'rgba(20, 20, 19, 0.13)');
      g.addColorStop(0.55, 'rgba(20, 20, 19, 0.05)');
      g.addColorStop(1, 'rgba(20, 20, 19, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);

      const tex = new THREE.CanvasTexture(c);
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(3.4, 3.4),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      plane.rotation.x = -Math.PI / 2;
      plane.position.y = -1.72;
      return plane;
    }

    // -----------------------------------------------------------------------
    // 2. Random Congruent Scramble + Randomized 12-Face Solving Path
    // -----------------------------------------------------------------------
    function buildRandomRouteAndScramble() {
      // Bentho (face 0) always opens the solve; the other 11 vary per reload
      const route = [0].concat(shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]));
      const multChoices = [-2, -1, 1, 2];
      const moveList = new Array(TOTAL_MOVES);
      let nextFace = -1;

      for (let i = TOTAL_MOVES - 1; i >= 0; i--) {
        const stepIdx = Math.floor(i / 2); // 0..11
        const isMainTurn = i % 2 === 1;
        const targetFace = route[stepIdx];
        let fid;

        if (isMainTurn && targetFace !== nextFace) {
          fid = targetFace;
        } else {
          fid = randomInt(12);
          while (fid === nextFace || (isMainTurn ? false : fid === targetFace)) {
            fid = randomInt(12);
          }
        }

        const mult = multChoices[randomInt(multChoices.length)];
        moveList[i] = { faceId: fid, mult, angle: mult * STEP_ANGLE };
        nextFace = fid;
      }

      const snaps = new Array(TOTAL_MOVES + 1);
      snaps[TOTAL_MOVES] = cubies.map((c) => ({
        quat: new THREE.Quaternion(),
        anchor: c.homeAnchor.clone()
      }));

      for (let i = TOTAL_MOVES - 1; i >= 0; i--) {
        const mv = moveList[i];
        const axis = faceNormals[mv.faceId];
        const qInv = new THREE.Quaternion().setFromAxisAngle(axis, -mv.angle);
        snaps[i] = snaps[i + 1].map((item) => {
          if (item.anchor.dot(axis) > DOT_SLICE) {
            return {
              quat: qInv.clone().multiply(item.quat),
              anchor: item.anchor.clone().applyQuaternion(qInv).normalize()
            };
          }
          return { quat: item.quat.clone(), anchor: item.anchor.clone() };
        });
      }

      return { route, moveList, snaps };
    }

    // -----------------------------------------------------------------------
    // 3. STRICT 4-Beat Choreography Evaluation (ZERO open during turns!)
    // -----------------------------------------------------------------------
    function applyGlobalOpen(snap, openFactor) {
      let maxL = 0;
      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const st = snap[i];
        const lift = (c.type === 'center' ? 0.18 : c.type === 'edge' ? 0.26 : 0.34) * openFactor;
        if (lift > maxL) maxL = lift;
        c.group.position.copy(st.anchor).multiplyScalar(lift);
        c.group.quaternion.copy(st.quat);
        for (let m = 0; m < c.capMeshes.length; m++) {
          c.capMeshes[m].material.emissiveIntensity = 0;
        }
      }
      currentMaxLift = maxL;
    }

    function applyFaceOpen(snap, faceId, openFactor) {
      const axis = faceNormals[faceId];
      let maxL = 0;
      const radialVec = new THREE.Vector3();

      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const st = snap[i];
        c.group.quaternion.copy(st.quat);

        if (openFactor > 0.0001 && st.anchor.dot(axis) > DOT_SLICE) {
          const normalLift = c.type === 'center' ? 0.22 : c.type === 'edge' ? 0.34 : 0.46;
          const radialSpread = c.type === 'center' ? 0.0 : c.type === 'edge' ? 0.045 : 0.085;

          radialVec.copy(st.anchor).addScaledVector(axis, -st.anchor.dot(axis));
          if (radialVec.lengthSq() > 0.0001) radialVec.normalize();

          c.group.position
            .set(0, 0, 0)
            .addScaledVector(axis, normalLift * openFactor)
            .addScaledVector(radialVec, radialSpread * openFactor);

          const mag = c.group.position.length();
          if (mag > maxL) maxL = mag;
        } else {
          c.group.position.set(0, 0, 0);
        }

        for (let m = 0; m < c.capMeshes.length; m++) {
          c.capMeshes[m].material.emissiveIntensity = 0;
        }
      }
      currentMaxLift = maxL;
    }

    function applyClosedMechanicalTurn(fromSnap, axis, angle, highlight) {
      const q = new THREE.Quaternion().setFromAxisAngle(axis, angle);
      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const st = fromSnap[i];
        // STRICT GUARANTEE: position is ALWAYS (0,0,0) during every mechanical rotation
        c.group.position.set(0, 0, 0);
        if (st.anchor.dot(axis) > DOT_SLICE) {
          c.group.quaternion.copy(q).multiply(st.quat);
          for (let m = 0; m < c.capMeshes.length; m++) {
            c.capMeshes[m].material.emissiveIntensity = highlight;
          }
        } else {
          c.group.quaternion.copy(st.quat);
          for (let m = 0; m < c.capMeshes.length; m++) {
            c.capMeshes[m].material.emissiveIntensity = 0;
          }
        }
      }
      currentMaxLift = 0;
    }

    function applyClosedSnapshot(snap) {
      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const st = snap[i];
        c.group.position.set(0, 0, 0);
        c.group.quaternion.copy(st.quat);
        for (let m = 0; m < c.capMeshes.length; m++) {
          c.capMeshes[m].material.emissiveIntensity = 0;
        }
      }
      currentMaxLift = 0;
    }

    function getFaceCameraDir(faceId, angled) {
      const n = faceNormals[faceId];
      if (!angled) return n.clone();
      const { u, v } = faceFrames[faceId];
      return n
        .clone()
        .addScaledVector(u, Math.tan(THREE.MathUtils.degToRad(14)))
        .addScaledVector(v, Math.tan(THREE.MathUtils.degToRad(10)))
        .normalize();
    }

    // Camera distance that makes a sphere of radius r fill `fill` of the
    // narrower viewport axis (works for wide desktops and tall phones alike).
    function fitDist(r, fill, surface) {
      const halfV = THREE.MathUtils.degToRad(camera.fov / 2);
      const halfH = Math.atan(Math.tan(halfV) * (camera.aspect || 1));
      const half = Math.min(halfV, halfH);
      return (surface || 0) + r / Math.sin(half) / fill;
    }

    function evaluateChoreography(prog) {
      if (!snapshots.length) return;
      const p = clamp(prog, 0, MAX_PROGRESS);
      const isDesktop = global.innerWidth >= 860;
      const introDist = fitDist(1.62, isDesktop ? 0.7 : 0.86);
      const macroDist = fitDist(1.3, isDesktop ? 0.66 : 0.84);
      const turnDist = fitDist(1.3, isDesktop ? 0.8 : 0.9);
      // Reading: zoom onto the center piece (radius ~0.31, top surface at
      // 1.24 when open) so the text sits on its color. On phones the piece
      // overflows the sides so the text keeps a readable width.
      const closeDist = fitDist(0.31, isDesktop ? 0.9 : 1.6, 1.24);
      const solvedDist = fitDist(1.3, isDesktop ? 0.62 : 0.6);

      currentReadT = -1;
      currentFinaleU = 0;
      currentSideT = 0;

      // Stage 0: Intro - Scrambled + ALL 62 pieces open outward
      if (p <= 0.001) {
        currentBeat = 'intro-open';
        currentOverlayOpacity = 0;
        currentActiveFaceId = solvingPath[0];
        applyGlobalOpen(snapshots[0], 1.0);
        targetCamDir.copy(getFaceCameraDir(solvingPath[0], true));
        targetCamDist = introDist;
        return;
      }

      // Finale: p in (12, 13] - close the last face, then the solved cube
      // slides to one side to make room for the summary.
      if (p > 12.0) {
        const u = clamp(p - 12.0, 0, 1);
        const lastFace = solvingPath[11];
        currentOverlayOpacity = 0;
        currentFinaleU = u;

        if (u <= 0.3) {
          currentBeat = 'closing';
          currentActiveFaceId = lastFace;
          const closeT = 1 - smoothstep(0.0, 0.3, u);
          applyFaceOpen(snapshots[TOTAL_MOVES], lastFace, closeT);
          targetCamDir.copy(getFaceCameraDir(lastFace, false));
          targetCamDist = THREE.MathUtils.lerp(closeDist, macroDist, smoothstep(0.0, 0.3, u));
        } else {
          currentBeat = 'solved';
          currentActiveFaceId = 0;
          applyClosedSnapshot(snapshots[TOTAL_MOVES]);
          const orbitT = smoothstep(0.3, 0.8, u);
          const fromDir = getFaceCameraDir(lastFace, false);
          const toDir = getFaceCameraDir(0, true);
          targetCamDir.copy(fromDir).lerp(toDir, orbitT).normalize();
          targetCamDist = THREE.MathUtils.lerp(macroDist, solvedDist, smoothstep(0.35, 0.75, u));
          currentSideT = smoothstep(0.35, 0.75, u);
        }
        return;
      }

      // Steps k = 1..12: p in (k - 1, k], u in (0, 1]
      const k = clamp(Math.ceil(p), 1, 12);
      const u = clamp(p - (k - 1), 0, 1);
      const targetFace = solvingPath[k - 1];
      const prevFace = k === 1 ? solvingPath[0] : solvingPath[k - 2];
      const m0 = (k - 1) * 2;
      const m1 = m0 + 1;
      currentActiveFaceId = targetFace;

      // BEAT 1: close the open pieces flush (no rotation)
      if (u <= B_CLOSE) {
        currentBeat = 'closing';
        currentOverlayOpacity = 0;
        const closeT = 1 - smoothstep(0.0, B_CLOSE, u);
        if (k === 1) {
          applyGlobalOpen(snapshots[0], closeT);
          targetCamDir.copy(getFaceCameraDir(solvingPath[0], true));
          targetCamDist = THREE.MathUtils.lerp(introDist, turnDist, smoothstep(0.0, B_CLOSE, u));
        } else {
          applyFaceOpen(snapshots[m0], prevFace, closeT);
          targetCamDir.copy(getFaceCameraDir(prevFace, false));
          targetCamDist = THREE.MathUtils.lerp(closeDist, turnDist, smoothstep(0.0, B_CLOSE, u));
        }
        return;
      }

      // BEAT 2: mechanical turns with the camera following (pieces stay closed)
      if (u <= B_TURN) {
        currentBeat = 'turning';
        currentOverlayOpacity = 0;
        const turnT = clamp((u - B_CLOSE) / (B_TURN - B_CLOSE), 0, 1);

        if (turnT < 0.5) {
          const localT = turnT * 2;
          const mv = moves[m0];
          applyClosedMechanicalTurn(
            snapshots[m0],
            faceNormals[mv.faceId],
            mv.angle * easeInOutCubic(localT),
            0.09 * Math.sin(localT * Math.PI)
          );
          const fromDir = getFaceCameraDir(prevFace, k === 1);
          const midDir = getFaceCameraDir(mv.faceId, true);
          targetCamDir.copy(fromDir).lerp(midDir, smoothstep(0, 1, localT)).normalize();
        } else {
          const localT = (turnT - 0.5) * 2;
          const mv = moves[m1];
          applyClosedMechanicalTurn(
            snapshots[m0 + 1],
            faceNormals[mv.faceId],
            mv.angle * easeInOutCubic(localT),
            0.09 * Math.sin(localT * Math.PI)
          );
          const midDir = getFaceCameraDir(moves[m0].faceId, true);
          const endDir = getFaceCameraDir(targetFace, false);
          targetCamDir.copy(midDir).lerp(endDir, smoothstep(0, 1, localT)).normalize();
        }
        targetCamDist = turnDist;
        return;
      }

      // BEAT 3: zoom in and open the target face
      if (u <= B_OPEN) {
        currentBeat = 'opening';
        currentOverlayOpacity = 0;
        const openT = smoothstep(B_TURN, B_OPEN, u);
        applyFaceOpen(snapshots[m1 + 1], targetFace, openT);
        targetCamDir.copy(getFaceCameraDir(targetFace, false));
        targetCamDist = THREE.MathUtils.lerp(turnDist, closeDist, openT);
        return;
      }

      // BEAT 4: the project is written on the open face
      currentBeat = 'reading';
      applyFaceOpen(snapshots[m1 + 1], targetFace, 1.0);
      targetCamDir.copy(getFaceCameraDir(targetFace, false));
      targetCamDist = closeDist;
      currentReadT = clamp((u - B_OPEN) / (1 - B_OPEN), 0, 1);
      currentOverlayOpacity = smoothstep(0, 0.06, currentReadT) * (1 - smoothstep(0.94, 1, currentReadT));
    }

    function computePhysicalSolvedFaces(snap) {
      const flags = new Array(12).fill(false);
      let count = 0;
      const tmp = new THREE.Vector3();
      for (let f = 0; f < 12; f++) {
        const n = faceNormals[f];
        const slice = homeSliceIds[f];
        let ok = true;
        for (let k = 0; k < slice.length; k++) {
          const item = snap[slice[k]];
          if (item.anchor.dot(n) < DOT_SLICE) {
            ok = false;
            break;
          }
          tmp.copy(n).applyQuaternion(item.quat);
          if (tmp.dot(n) < 0.985) {
            ok = false;
            break;
          }
        }
        flags[f] = ok;
        if (ok) count++;
      }
      return { flags, count };
    }

    function deriveStageInfo(prog) {
      const p = clamp(prog, 0, MAX_PROGRESS);
      if (p <= 0.04) {
        return { stage: 0, phase: 0, faceId: solvingPath[0], stepIndex: 0 };
      }
      if (p > 12.35) {
        return { stage: 13, phase: 2, faceId: 0, stepIndex: 13 };
      }
      const k = clamp(Math.ceil(p), 1, 12);
      const u = clamp(p - (k - 1), 0, 1);
      const phase = u < 0.655 ? 0 : u < 0.82 ? 1 : 2;
      return { stage: k, phase, faceId: solvingPath[k - 1], stepIndex: k };
    }

    function getStateSnapshot() {
      const p = clamp(currentProgress, 0, MAX_PROGRESS);
      const snapIdx = p >= 12.0 ? TOTAL_MOVES : clamp(Math.floor(p) * 2 + (p - Math.floor(p) > B_TURN ? 2 : 0), 0, TOTAL_MOVES);
      const snap = snapshots[snapIdx] || snapshots[0];
      const physical = snap ? computePhysicalSolvedFaces(snap) : { flags: new Array(12).fill(false), count: 0 };

      const info = deriveStageInfo(p);
      const isSolved = p >= 12.95 && !isScramblingAnim;
      const percent = isSolved ? 100 : Math.round((p / MAX_PROGRESS) * 100);

      const solvedSteps = new Array(12).fill(false);
      for (let i = 0; i < 12; i++) {
        solvedSteps[i] = isSolved || p >= i + B_TURN;
      }

      return {
        cubieCount: cubies.length,
        progress: Number(p.toFixed(3)),
        targetProgress: Number(targetProgress.toFixed(3)),
        stage: info.stage,           // 0 = intro, 1..12 = step in solvingPath, 13 = solved
        activeFaceId: info.faceId,   // actual project ID 0..11 at this step
        phase: info.phase,           // 0=Problem, 1=Build, 2=Result
        beat: currentBeat,           // 'intro-open'|'closing'|'turning'|'opening'|'reading'|'solved'
        maxLift: Number(currentMaxLift.toFixed(4)),
        overlayOpacity: Number(currentOverlayOpacity.toFixed(3)),
        finaleSide,
        isFinale: currentFinaleU > 0.45,
        solvingPath: solvingPath.slice(),
        solvedSteps,
        physicalSolvedCount: physical.count,
        solvedCount: isSolved ? 12 : solvedSteps.filter(Boolean).length,
        percent,
        isSolved,
        isSolving: isAutoSolving,
        isScrambling: isScramblingAnim,
        scrambleId,
        scrambleSignature: solvingPath.join('-') + '|' + moves.map((m) => m.faceId + ':' + m.mult).join(',')
      };
    }

    function emitStateIfChanged(force) {
      const st = getStateSnapshot();
      const key = [
        st.stage,
        st.activeFaceId,
        st.phase,
        st.beat,
        Math.round(st.overlayOpacity * 20),
        st.percent,
        st.isSolved ? 1 : 0,
        st.isSolving ? 1 : 0,
        st.isScrambling ? 1 : 0,
        st.scrambleId,
        st.isFinale ? 1 : 0
      ].join('|');
      if (force || key !== lastUiEmitKey) {
        lastUiEmitKey = key;
        onStateChange(st);
      }
    }

    // -----------------------------------------------------------------------
    // 4. Public Navigation, Phase Scrubbing & Scramble API
    // -----------------------------------------------------------------------
    function setProgress(nextProg, opts) {
      const o = opts || {};
      if (isScramblingAnim) return;
      if (!o.keepAuto) isAutoSolving = false;
      targetProgress = clamp(nextProg, 0, MAX_PROGRESS);
      if (o.resetInspect !== false) {
        inspectYaw = 0;
        inspectPitch = 0;
      }
      if (prefersReduced || o.immediate) {
        currentProgress = targetProgress;
        evaluateChoreography(currentProgress);
      }
      emitStateIfChanged(true);
    }

    function scrubProgress(delta) {
      if (isScramblingAnim) return;
      isAutoSolving = false;
      targetProgress = clamp(targetProgress + delta, 0, MAX_PROGRESS);
      if (prefersReduced) {
        currentProgress = targetProgress;
        evaluateChoreography(currentProgress);
      }
      emitStateIfChanged(false);
    }

    // Jump directly to a step (0 = intro, 1..12 = start of its reading beat, 13 = finale)
    function goToStep(stepNum) {
      if (isScramblingAnim) return;
      isAutoSolving = false;
      inspectYaw = 0;
      inspectPitch = 0;
      const s = clamp(Math.round(stepNum), 0, MAX_PROGRESS);
      const dest = s === 0 ? 0 : s >= 13 ? MAX_PROGRESS : s - 1 + PHASE_U[0];

      // If jumping across more than 1 step, position right at step boundary so the user still
      // experiences the crisp 4-beat Close -> Turn -> Zoom+Open arrival cleanly!
      if (!prefersReduced && s >= 1 && s <= 12 && Math.abs(dest - currentProgress) > 1.35) {
        currentProgress = clamp(s - 1 + 0.04, 0, MAX_PROGRESS);
        evaluateChoreography(currentProgress);
      } else if (!prefersReduced && s >= 13 && dest - currentProgress > 1.35) {
        currentProgress = 12.0;
        evaluateChoreography(currentProgress);
      }
      targetProgress = dest;
      if (prefersReduced) {
        currentProgress = dest;
        evaluateChoreography(currentProgress);
      }
      emitStateIfChanged(true);
    }

    function goToFace(faceId) {
      const idx = solvingPath.indexOf(faceId);
      if (idx !== -1) goToStep(idx + 1);
    }

    function goToPhase(phaseIdx) {
      const info = deriveStageInfo(targetProgress);
      if (info.stage < 1 || info.stage > 12) return;
      const uVal = PHASE_U[clamp(phaseIdx, 0, PHASE_U.length - 1)];
      setProgress(info.stage - 1 + uVal, { resetInspect: false });
    }

    // Step to the previous/next reading stop (Problem, Build, Result of each
    // face, then the finale). Used by arrow keys and touch swipes.
    function stepMilestone(dir) {
      if (isScramblingAnim) return;
      const stops = [0];
      for (let k = 1; k <= 12; k++) {
        for (let i = 0; i < PHASE_U.length; i++) stops.push(k - 1 + PHASE_U[i]);
      }
      stops.push(MAX_PROGRESS);
      let dest = targetProgress;
      if (dir > 0) {
        dest = stops.find((v) => v > targetProgress + 0.01);
        if (dest === undefined) dest = MAX_PROGRESS;
      } else {
        for (let i = stops.length - 1; i >= 0; i--) {
          if (stops[i] < targetProgress - 0.01) {
            dest = stops[i];
            break;
          }
        }
      }
      setProgress(dest, { resetInspect: true });
    }

    function jumpRelativeFace(dir) {
      if (isScramblingAnim) return;
      const info = deriveStageInfo(targetProgress);
      const next = clamp(info.stage + (dir > 0 ? 1 : -1), 0, MAX_PROGRESS);
      goToStep(next);
    }

    function toggleSolve() {
      if (isScramblingAnim) {
        solveAfterScramble = true;
        emitStateIfChanged(true);
        return;
      }
      if (isAutoSolving) {
        isAutoSolving = false;
        targetProgress = currentProgress;
        emitStateIfChanged(true);
        return;
      }
      if (currentProgress >= 12.95) {
        solveAfterScramble = true;
        triggerScramble(true);
        return;
      }
      inspectYaw = 0;
      inspectPitch = 0;
      isAutoSolving = true;
      emitStateIfChanged(true);
    }

    function triggerScramble(animated) {
      isAutoSolving = false;
      scrambleAnim = null;
      const fresh = buildRandomRouteAndScramble();
      scrambleId++;

      if (!animated || prefersReduced) {
        solvingPath = fresh.route;
        moves = fresh.moveList;
        snapshots = fresh.snaps;
        finaleSide = randomInt(2) === 0 ? -1 : 1;
        currentProgress = 0;
        targetProgress = 0;
        inspectYaw = 0;
        inspectPitch = 0;
        isScramblingAnim = false;
        evaluateChoreography(0);
        camPos.copy(targetCamDir).multiplyScalar(targetCamDist);
        currentCamDist = targetCamDist;
        emitStateIfChanged(true);
        if (solveAfterScramble) {
          solveAfterScramble = false;
          toggleSolve();
        }
        return;
      }

      // Continuous, exact "scramble again":
      //   1. return: fade the finale, slide the cube back to center, close pieces
      //   2. finish any solve still pending (fast, real moves)
      //   3. play the inverse of the NEW scramble from the solved cube, so the
      //      last frame is exactly the state the next solve starts from
      //   4. open every piece outward into the intro state
      isScramblingAnim = true;
      pendingTargetRoute = fresh.route;
      pendingTargetMoves = fresh.moveList;
      pendingTargetSnapshots = fresh.snaps;
      pendingFinaleSide = randomInt(2) === 0 ? -1 : 1;

      const p = clamp(currentProgress, 0, MAX_PROGRESS);
      let startIdx;
      if (p <= 0.001) startIdx = 0;
      else if (p >= 12) startIdx = TOTAL_MOVES;
      else startIdx = clamp(Math.floor(p) * 2 + (p - Math.floor(p) > B_TURN ? 2 : 0), 0, TOTAL_MOVES);

      const steps = [];
      steps.push({
        type: 'return',
        dur: 0.9,
        snap: snapshots[startIdx],
        openFace: currentBeat === 'reading' || currentBeat === 'opening' || (currentBeat === 'closing' && p > 1) ? currentActiveFaceId : -1,
        globalOpen: p < 1 && (currentBeat === 'intro-open' || currentBeat === 'closing'),
        lift: currentMaxLift,
        sideFrom: currentSideT,
        finaleFrom: currentFinaleU,
        dirFrom: targetCamDir.clone()
      });
      for (let i = startIdx; i < TOTAL_MOVES; i++) {
        steps.push({ type: 'twist', dur: 0.11, from: snapshots[i], faceId: moves[i].faceId, angle: moves[i].angle });
      }
      const n = TOTAL_MOVES;
      for (let i = TOTAL_MOVES - 1, j = 0; i >= 0; i--, j++) {
        // slow - fast - slow pacing across the scramble (0.24 s -> 0.09 s -> 0.24 s)
        const edge = Math.abs(j / (n - 1) - 0.5) * 2;
        const dur = 0.09 + 0.15 * edge * edge;
        steps.push({ type: 'twist', dur, from: fresh.snaps[i + 1], faceId: fresh.moveList[i].faceId, angle: -fresh.moveList[i].angle });
      }
      steps.push({ type: 'open', dur: 1.0, snap: fresh.snaps[0], dirFrom: null });

      scrambleSteps = steps;
      scrambleStepIdx = 0;
      scrambleStepT = 0;
      scrambleAnim = steps[0];
      currentOverlayOpacity = 0;
      currentReadT = -1;
      currentBeat = 'scrambling';
      inspectYaw = 0;
      inspectPitch = 0;
      emitStateIfChanged(true);
    }

    function finishScramble() {
      solvingPath = pendingTargetRoute;
      finaleSide = pendingFinaleSide;
      moves = pendingTargetMoves;
      snapshots = pendingTargetSnapshots;
      currentProgress = 0;
      targetProgress = 0;
      isScramblingAnim = false;
      scrambleAnim = null;
      scrambleSteps = [];
      evaluateChoreography(0);
      emitStateIfChanged(true);
      if (solveAfterScramble) {
        solveAfterScramble = false;
        toggleSolve();
      }
    }

    // One frame of the scramble sequence
    function stepScramble(rawDt) {
      // On slow devices slow the sequence down rather than skipping twists:
      // every twist gets several frames even when frames are long.
      const dt = Math.min(rawDt, 1 / 30);
      const st = scrambleAnim;
      scrambleStepT = Math.min(st.dur, scrambleStepT + dt);
      const t = scrambleStepT / st.dur;
      const isDesktop = global.innerWidth >= 860;
      const macroDist = fitDist(1.3, isDesktop ? 0.66 : 0.84);
      // keep the camera alive with a slow orbit while the layers turn
      const orbit = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dt * 0.32);

      if (st.type === 'return') {
        const e = smoothstep(0, 1, t);
        if (st.globalOpen) applyGlobalOpen(st.snap, (1 - e) * Math.min(1, st.lift / 0.34));
        else if (st.openFace >= 0) applyFaceOpen(st.snap, st.openFace, 1 - e);
        else applyClosedSnapshot(st.snap);
        currentSideT = st.sideFrom * (1 - e);
        currentFinaleU = st.finaleFrom * (1 - e);
        targetCamDist = THREE.MathUtils.lerp(currentCamDist, macroDist, e);
        targetCamDir.applyQuaternion(orbit);
      } else if (st.type === 'twist') {
        applyClosedMechanicalTurn(st.from, faceNormals[st.faceId], st.angle * easeInOutCubic(t), 0.06 * Math.sin(t * Math.PI));
        currentSideT = 0;
        currentFinaleU = 0;
        targetCamDist = macroDist;
        targetCamDir.applyQuaternion(orbit);
      } else if (st.type === 'open') {
        if (!st.dirFrom) st.dirFrom = targetCamDir.clone();
        const e = smoothstep(0, 1, t);
        applyGlobalOpen(st.snap, e);
        const introDist = fitDist(1.62, isDesktop ? 0.7 : 0.86);
        targetCamDist = THREE.MathUtils.lerp(macroDist, introDist, e);
        targetCamDir.copy(st.dirFrom).lerp(getFaceCameraDir(pendingTargetRoute[0], true), e).normalize();
      }

      if (scrambleStepT >= st.dur) {
        scrambleStepIdx++;
        scrambleStepT = 0;
        if (scrambleStepIdx >= scrambleSteps.length) {
          finishScramble();
          return;
        }
        scrambleAnim = scrambleSteps[scrambleStepIdx];
        // state for the UI (finale fade, nav swap) only changes at step edges
        if (scrambleStepIdx === 1) emitStateIfChanged(true);
      }
    }

    // -----------------------------------------------------------------------
    // 5. Animation Loop
    // -----------------------------------------------------------------------
    function animate(now) {
      rafId = global.requestAnimationFrame(animate);
      if (renderPaused) {
        lastTime = now;
        return;
      }
      const dt = Math.min(Math.max(0, (now - lastTime) / 1000), 0.2);
      lastTime = now;
      idleTime += dt;

      if (isScramblingAnim && scrambleAnim) {
        stepScramble(dt);
      } else {
        if (isAutoSolving) {
          // Autoplay drives the progress directly so every beat keeps its own
          // pace: slow while reading, steady while turning.
          const speed =
            currentProgress > 12
              ? 0.3
              : currentBeat === 'reading'
                ? 0.075
                : currentBeat === 'turning'
                  ? 0.16
                  : 0.1;
          currentProgress = clamp(currentProgress + dt * speed, 0, MAX_PROGRESS);
          targetProgress = currentProgress;
          evaluateChoreography(currentProgress);
          emitStateIfChanged(false);
          if (currentProgress >= MAX_PROGRESS) {
            targetProgress = MAX_PROGRESS;
            currentProgress = MAX_PROGRESS;
            isAutoSolving = false;
            evaluateChoreography(currentProgress);
            emitStateIfChanged(true);
          }
        }

        const diff = targetProgress - currentProgress;
        if (Math.abs(diff) > 0.0005) {
          const factor = 1 - Math.exp(-7.5 * dt);
          // Cap the speed per beat so a fast scroll or a jump still shows
          // each turn clearly instead of snapping through it.
          // turning: ~0.7 s per move; close/open (incl. zoom): ~1 s;
          // finale close + slide: ~1 s + ~1.2 s
          const maxSpeed =
            currentProgress > 12 || targetProgress > 12
              ? 0.32
              : currentBeat === 'turning'
                ? 0.18
                : currentBeat === 'closing' || currentBeat === 'opening' || currentBeat === 'intro-open'
                  ? 0.1
                  : 1.6;
          let delta = diff * factor;
          const cap = maxSpeed * dt;
          if (Math.abs(delta) > cap) delta = Math.sign(delta) * cap;
          currentProgress += delta;
          if (Math.abs(targetProgress - currentProgress) < 0.002) {
            currentProgress = targetProgress;
          }
          evaluateChoreography(currentProgress);
          emitStateIfChanged(false);
        }
      }

      // Gentle float & idle turn in Stage 0 (Intro) and Stage 13 (Solved)
      if (megaminxGroup && !prefersReduced) {
        if (currentProgress < 0.05) {
          megaminxGroup.rotation.y = Math.sin(idleTime * 0.35) * 0.22;
          megaminxGroup.position.y = Math.sin(idleTime * 1.1) * 0.03;
        } else if (currentProgress > 12.6) {
          megaminxGroup.rotation.y = Math.sin(idleTime * 0.4) * 0.28;
          megaminxGroup.position.y = Math.sin(idleTime * 1.1) * 0.03;
        } else {
          megaminxGroup.rotation.y *= Math.exp(-8 * dt);
          megaminxGroup.position.y *= Math.exp(-8 * dt);
        }
      }

      // Apply temporary manual drag inspection yaw/pitch
      const camDir = targetCamDir.clone();
      if (Math.abs(inspectYaw) > 0.0001 || Math.abs(inspectPitch) > 0.0001) {
        camDir.applyAxisAngle(new THREE.Vector3(0, 1, 0), inspectYaw);
        const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), camDir);
        if (right.lengthSq() > 0.0001) {
          right.normalize();
          const pitched = camDir.clone().applyAxisAngle(right, inspectPitch).normalize();
          if (Math.abs(pitched.y) < 0.94) camDir.copy(pitched);
        }
        if (!isDragging) {
          inspectYaw *= Math.exp(-2.8 * dt);
          inspectPitch *= Math.exp(-2.8 * dt);
        }
      }

      const camLerp = 1 - Math.exp(-3.8 * dt);
      currentCamDist += (targetCamDist - currentCamDist) * camLerp;
      const desiredPos = camDir.multiplyScalar(currentCamDist);
      camPos.lerp(desiredPos, camLerp);

      camera.position.copy(camPos);
      camera.lookAt(0, 0, 0);

      // Finale: slide the solved cube to one side (desktop) or up (phones)
      if (currentSideT > 0.001) {
        if (global.innerWidth >= 860) {
          camera.setViewOffset(viewW, viewH, -finaleSide * currentSideT * viewW * 0.24, 0, viewW, viewH);
        } else {
          camera.setViewOffset(viewW, viewH, 0, currentSideT * viewH * 0.25, viewW, viewH);
        }
      } else if (camera.view && camera.view.enabled) {
        camera.clearViewOffset();
      }

      renderer.render(scene, camera);
      onFrame({
        beat: currentBeat,
        faceId: currentActiveFaceId,
        readT: currentReadT,
        finaleU: currentFinaleU,
        finaleSide
      });
    }

    // Screen corners (TL, TR, BR, BL in canvas CSS px) of a w x h rectangle
    // lying on the active face plane at `height` from the center, kept upright
    // relative to the camera. Used to write the project text on the face.
    const _v = new THREE.Vector3();
    const _n = new THREE.Vector3();
    const _c = new THREE.Vector3();
    const _r = new THREE.Vector3();
    const _u = new THREE.Vector3();
    function projectFaceRect(w, h, height) {
      const faceId = currentActiveFaceId;
      if (!faceNormals[faceId]) return null;
      megaminxGroup.updateMatrixWorld();
      _n.copy(faceNormals[faceId]).transformDirection(megaminxGroup.matrixWorld);
      _c.copy(faceNormals[faceId]).multiplyScalar(height);
      megaminxGroup.localToWorld(_c);
      _r.set(1, 0, 0).applyQuaternion(camera.quaternion);
      _r.addScaledVector(_n, -_r.dot(_n));
      if (_r.lengthSq() < 1e-6) return null;
      _r.normalize();
      _u.crossVectors(_n, _r).normalize();
      const pts = [
        [-w / 2, h / 2],
        [w / 2, h / 2],
        [w / 2, -h / 2],
        [-w / 2, -h / 2]
      ];
      const out = [];
      for (let i = 0; i < 4; i++) {
        _v.copy(_c).addScaledVector(_r, pts[i][0]).addScaledVector(_u, pts[i][1]);
        _v.project(camera);
        if (_v.z > 1 || _v.z < -1) return null;
        out.push({ x: ((_v.x + 1) / 2) * viewW, y: ((1 - _v.y) / 2) * viewH });
      }
      return out;
    }

    // -----------------------------------------------------------------------
    // 6. Raycasting Physical Face Centers, Drag-to-Orbit, Resize, Theme
    // -----------------------------------------------------------------------
    function handleResize() {
      const box = canvas.parentElement;
      if (!box || !renderer || !camera) return;
      const w = Math.max(240, box.clientWidth);
      const h = Math.max(240, box.clientHeight);
      viewW = w;
      viewH = h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (snapshots.length && !isScramblingAnim) evaluateChoreography(currentProgress);
    }

    function setTheme(theme) {
      if (!hemiLight || !shadowPlane) return;
      if (theme === 'dark') {
        hemiLight.color.setHex(0xf8f6f0);
        hemiLight.groundColor.setHex(0x2a2926);
        hemiLight.intensity = 0.6;
        keyLight.intensity = 0.55;
        shadowPlane.material.opacity = 0.45;
      } else {
        hemiLight.color.setHex(0xffffff);
        hemiLight.groundColor.setHex(0xe4dfd5);
        hemiLight.intensity = 0.72;
        keyLight.intensity = 0.4;
        shadowPlane.material.opacity = 0.85;
      }
    }

    function pickPhysicalFaceCenterAt(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return -1;
      const x = ((clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera({ x, y }, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (!hits.length) return -1;

      const localPt = megaminxGroup.worldToLocal(hits[0].point.clone()).normalize();
      let bestFace = -1;
      let bestDot = -2;
      for (let f = 0; f < 12; f++) {
        const d = localPt.dot(faceNormals[f]);
        if (d > bestDot) {
          bestDot = d;
          bestFace = f;
        }
      }
      return bestFace;
    }

    function bindPointerEvents() {
      canvas.addEventListener('pointerdown', (e) => {
        isDragging = true;
        dragMoved = false;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        if (canvas.setPointerCapture) {
          try {
            canvas.setPointerCapture(e.pointerId);
          } catch (err) {}
        }
      });

      canvas.addEventListener('pointermove', (e) => {
        if (isDragging) {
          const dx = e.clientX - dragStartX;
          const dy = e.clientY - dragStartY;
          if (Math.hypot(dx, dy) > 4) dragMoved = true;
          inspectYaw -= dx * 0.0065;
          inspectPitch = clamp(inspectPitch + dy * 0.0065, -0.75, 0.75);
          dragStartX = e.clientX;
          dragStartY = e.clientY;
          return;
        }

        const face = pickPhysicalFaceCenterAt(e.clientX, e.clientY);
        if (face !== hoveredFace) {
          hoveredFace = face;
          canvas.style.cursor = face !== -1 ? 'pointer' : 'grab';
          onFaceHover(face);
        }
      });

      const endDrag = (e) => {
        if (isDragging && !dragMoved && e.type === 'pointerup') {
          const clickedFace = pickPhysicalFaceCenterAt(e.clientX, e.clientY);
          if (clickedFace !== -1) {
            goToFace(clickedFace);
            onFaceClick(clickedFace);
          }
        }
        isDragging = false;
      };

      canvas.addEventListener('pointerup', endDrag);
      canvas.addEventListener('pointercancel', endDrag);
      canvas.addEventListener('pointerleave', () => {
        hoveredFace = -1;
        canvas.style.cursor = 'grab';
        onFaceHover(-1);
      });

      global.addEventListener('resize', handleResize);
    }

    // -----------------------------------------------------------------------
    // 7. Initialize WebGL Scene
    // -----------------------------------------------------------------------
    try {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputEncoding = THREE.sRGBEncoding;
      // No tone mapping and modest lights, so the stickers keep the exact
      // banner colors instead of washing out to pastel.
      renderer.toneMapping = THREE.NoToneMapping;

      raycaster = new THREE.Raycaster();

      hemiLight = new THREE.HemisphereLight(0xffffff, 0xe4dfd5, 0.72);
      scene.add(hemiLight);

      keyLight = new THREE.DirectionalLight(0xfffaf2, 0.4);
      keyLight.position.set(5.5, 8.5, 6.5);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0004;
      scene.add(keyLight);

      fillLight = new THREE.DirectionalLight(0xf4f7ff, 0.22);
      fillLight.position.set(-6.5, 3, 4);
      scene.add(fillLight);

      rimLight = new THREE.DirectionalLight(0xffffff, 0.12);
      rimLight.position.set(0, -4.5, -6);
      scene.add(rimLight);

      shadowPlane = createContactShadow();
      scene.add(shadowPlane);

      const { qAlign, vertices, edges } = computeDodecahedronGeometry();
      buildMegaminxCubies(qAlign, vertices, edges);

      handleResize();
      triggerScramble(false);
      bindPointerEvents();
      setTheme(document.documentElement.getAttribute('data-theme') || 'light');
      emitStateIfChanged(true);
      rafId = global.requestAnimationFrame(animate);
    } catch (err) {
      if (console && console.warn) {
        console.warn('WebGL Megaminx init failed:', err);
      }
      return null;
    }

    return {
      getState: getStateSnapshot,
      setProgress,
      scrubProgress,
      goToStep,
      goToFace,
      goToPhase,
      stepMilestone,
      projectFaceRect,
      jumpRelativeFace,
      next: () => jumpRelativeFace(1),
      prev: () => jumpRelativeFace(-1),
      solve: toggleSolve,
      scramble: () => triggerScramble(true),
      resetView: () => goToStep(0),
      // read-only pose of every piece (used by automated checks)
      debugPose: () =>
        cubies.map((c) => [c.group.quaternion.x, c.group.quaternion.y, c.group.quaternion.z, c.group.quaternion.w, c.group.position.length()]),
      setPaused: (v) => {
        renderPaused = !!v;
      },
      setTheme
    };
  }

  global.createMegaminxEngine = createMegaminxEngine;
})(window);

'use strict';

(function (global) {
  // =========================================================================
  // 62-Cubie Three.js 3D Megaminx Engine
  // - Exact regular dodecahedron: 12 centers, 30 edges, 20 corners (ZERO monograms)
  // - Cryptographically random yet 100% congruent scramble on every reload
  // - Crisp sequential mechanical face-layer rotations (zero exploding drift)
  // =========================================================================

  function randomInt(max) {
    if (global.crypto && global.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      global.crypto.getRandomValues(buf);
      return buf[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function createMegaminxEngine(options) {
    const canvas = options.canvas;
    const facesMeta = options.faces; // 12 items with { color, ... }
    const onStateChange = options.onStateChange || function () {};
    const onFaceClick = options.onFaceClick || function () {};
    const onFaceHover = options.onFaceHover || function () {};

    if (!canvas || typeof global.THREE === 'undefined') {
      return null;
    }

    const THREE = global.THREE;
    const R_IN = 1.0;
    const DOT_ADJ = 0.4;
    const DOT_SLICE = 0.68;
    const STEP_ANGLE = (Math.PI * 2) / 5; // exact 72 deg
    const SCRAMBLE_LEN = 20;
    const prefersReduced =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let scene, camera, renderer, raycaster;
    let megaminxGroup, shadowPlane, hemiLight, keyLight, fillLight, rimLight;
    let faceNormals = [];
    let faceFrames = [];
    let cubies = [];
    let hitMeshes = [];
    let homeSliceIds = []; // for each face 0..11, indices of its 11 home cubies

    // Scramble & mechanical move state
    let moves = [];        // 20 forward solve moves { faceId, angle }
    let snapshots = [];    // 21 exact congruent 62-cubie states [0..20]
    let moveIndex = 0;     // 0 = scrambled, SCRAMBLE_LEN = 100% solved
    let activeFaceId = 0;
    let scrambleId = 0;

    // Animation queue state (mechanical turns only; zero exploding drift)
    let anim = null;       // { mode: 'solve'|'step'|'scramble', fromSnap, move, duration, elapsed, pauseAfter, pauseElapsed }
    let isAutoSolving = false;
    let isScramblingAnim = false;
    let pendingScrambleQueue = []; // visual quick-twist steps during re-scramble
    let pendingTargetSnapshots = null;
    let pendingTargetMoves = null;
    let solveAfterScramble = false;

    // Camera orbit & manual drag state
    const CAM_DIST = 5.45;
    let camPos = new THREE.Vector3(1.15, 1.35, 4.3).normalize().multiplyScalar(CAM_DIST);
    let targetCamDir = camPos.clone().normalize();
    let userHasManualOrbit = false;
    let isDragging = false;
    let dragMoved = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let idleTime = 0;
    let hoveredFace = -1;
    let lastTime = performance.now();
    let rafId = null;

    // -----------------------------------------------------------------------
    // 1. Exact Dodecahedron Geometry (12 faces, 20 vertices, 30 edges)
    // -----------------------------------------------------------------------
    function computeDodecahedronGeometry() {
      const phi = (1 + Math.sqrt(5)) / 2;
      const raw = [
        [0, 1, phi], [0, -1, phi], [0, 1, -phi], [0, -1, -phi],
        [1, phi, 0], [-1, phi, 0], [1, -phi, 0], [-1, -phi, 0],
        [phi, 0, 1], [-phi, 0, 1], [phi, 0, -1], [-phi, 0, -1]
      ].map((v) => new THREE.Vector3(v[0], v[1], v[2]).normalize());

      const tilt = -Math.atan2(phi, 1);
      const qAlign = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), tilt);
      const aligned = raw.map((v) => v.clone().applyQuaternion(qAlign).normalize());

      const north = aligned.filter((v) => v.y > 0.9);
      const upper = aligned.filter((v) => v.y > 0.1 && v.y <= 0.9);
      const lower = aligned.filter((v) => v.y < -0.1 && v.y >= -0.9);
      const south = aligned.filter((v) => v.y < -0.9);

      const sortAz = (arr) =>
        arr.sort((a, b) => {
          const angA = (Math.atan2(a.x, a.z) + Math.PI * 2) % (Math.PI * 2);
          const angB = (Math.atan2(b.x, b.z) + Math.PI * 2) % (Math.PI * 2);
          return angA - angB;
        });

      // Face 0 (Bentho Cloudflare Orange) sits prominently on the front-upper ring
      const upperSorted = sortAz(upper);
      const lowerSorted = sortAz(lower);
      faceNormals = [upperSorted[0], ...north, ...upperSorted.slice(1), ...lowerSorted, ...south];

      faceFrames = faceNormals.map((n) => {
        const refUp =
          Math.abs(n.y) > 0.9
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

    // Builds one solid beveled tile (graphite base + matte ceramic cap, ZERO monogram)
    function createTile(pts2D, faceId, baseMat, capColorHex) {
      const tileGroup = new THREE.Group();
      const { u, v, n } = faceFrames[faceId];
      const basis = new THREE.Matrix4().makeBasis(u, v, n);
      tileGroup.position.copy(n).multiplyScalar(R_IN);
      tileGroup.quaternion.setFromRotationMatrix(basis);

      const backingPts = ensureCCW(insetPoly2D(pts2D, 0.015));
      const backingGeo = new THREE.ExtrudeGeometry(new THREE.Shape(backingPts), {
        depth: 0.15,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.006,
        bevelSegments: 2
      });
      backingGeo.translate(0, 0, -0.15);
      const backingMesh = new THREE.Mesh(backingGeo, baseMat);
      backingMesh.castShadow = true;
      backingMesh.receiveShadow = true;
      tileGroup.add(backingMesh);

      const capColor = new THREE.Color(capColorHex).convertSRGBToLinear();
      const capMat = new THREE.MeshStandardMaterial({
        color: capColor,
        roughness: 0.42,
        metalness: 0.05,
        emissive: capColor.clone(),
        emissiveIntensity: 0
      });

      const capPts = ensureCCW(insetPoly2D(pts2D, 0.034));
      const capGeo = new THREE.ExtrudeGeometry(new THREE.Shape(capPts), {
        depth: 0.032,
        bevelEnabled: true,
        bevelThickness: 0.011,
        bevelSize: 0.010,
        bevelSegments: 3
      });
      capGeo.translate(0, 0, 0.002);
      const capMesh = new THREE.Mesh(capGeo, capMat);
      capMesh.castShadow = true;
      capMesh.receiveShadow = true;
      capMesh.userData = { homeFaceId: faceId };
      tileGroup.add(capMesh);

      return { tileGroup, capMesh };
    }

    function buildCubies(qAlign, vertices, edges) {
      megaminxGroup = new THREE.Group();
      scene.add(megaminxGroup);

      const coreGeo = new THREE.DodecahedronGeometry(0.96, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x161614).convertSRGBToLinear(),
        roughness: 0.82,
        metalness: 0.12
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.quaternion.copy(qAlign);
      coreMesh.receiveShadow = true;
      megaminxGroup.add(coreMesh);

      const graphiteMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x1b1a18).convertSRGBToLinear(),
        roughness: 0.78,
        metalness: 0.10
      });

      cubies = [];
      hitMeshes = [];

      // 12 Centers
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
        const key = `${e.faces[0]}-${e.faces[1]}`;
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

      // Subdivide each pentagonal face into 11 exact stickers (1 center + 5 edges + 5 corners)
      const kInner = 0.46;
      const tSplit = 0.27;

      for (let f = 0; f < 12; f++) {
        const { u, v, n } = faceFrames[f];
        const colorHex = facesMeta[f].color;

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

        // Center piece (NO monogram mesh)
        const { tileGroup: centerTile, capMesh: centerCap } = createTile(Q, f, graphiteMat, colorHex);
        centerCap.userData.cubieId = centerCubies[f].id;
        centerCubies[f].group.add(centerTile);
        centerCubies[f].capMeshes.push(centerCap);
        hitMeshes.push(centerCap);

        // 5 Edges + 5 Corners
        for (let i = 0; i < 5; i++) {
          const next = (i + 1) % 5;
          const prev = (i + 4) % 5;

          const sharedFaces = faceVerts[i].vtx.faces.filter((fid) => faceVerts[next].vtx.faces.includes(fid));
          const otherFace = sharedFaces.find((fid) => fid !== f);
          const eKey = f < otherFace ? `${f}-${otherFace}` : `${otherFace}-${f}`;
          const edgeCubie = edgeMap.get(eKey);

          const eA = P[i].clone().lerp(P[next], tSplit);
          const eB = P[i].clone().lerp(P[next], 1 - tSplit);
          const edgePoly = [Q[i], eA, eB, Q[next]];
          const { tileGroup: edgeTile, capMesh: edgeCap } = createTile(edgePoly, f, graphiteMat, colorHex);
          edgeCap.userData.cubieId = edgeCubie.id;
          edgeCubie.group.add(edgeTile);
          edgeCubie.capMeshes.push(edgeCap);
          hitMeshes.push(edgeCap);

          const cKey = faceVerts[i].vtx.faces.join('-');
          const cornerCubie = cornerMap.get(cKey);

          const cPrev = P[prev].clone().lerp(P[i], 1 - tSplit);
          const cNext = P[i].clone().lerp(P[next], tSplit);
          const cornerPoly = [Q[i], cPrev, P[i], cNext];
          const { tileGroup: cornerTile, capMesh: cornerCap } = createTile(cornerPoly, f, graphiteMat, colorHex);
          cornerCap.userData.cubieId = cornerCubie.id;
          cornerCubie.group.add(cornerTile);
          cornerCubie.capMeshes.push(cornerCap);
          hitMeshes.push(cornerCap);
        }
      }

      // Precompute exact 11 home cubie IDs per face for physical solve verification
      homeSliceIds = faceNormals.map((n) => {
        const ids = [];
        for (let i = 0; i < cubies.length; i++) {
          if (cubies[i].homeAnchor.dot(n) > DOT_SLICE) ids.push(i);
        }
        return ids;
      });
    }

    function createContactShadow() {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(128, 128, 14, 128, 128, 118);
      g.addColorStop(0, 'rgba(20, 20, 19, 0.16)');
      g.addColorStop(0.55, 'rgba(20, 20, 19, 0.05)');
      g.addColorStop(1, 'rgba(20, 20, 19, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);

      const tex = new THREE.CanvasTexture(c);
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(3.0, 3.0),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      plane.rotation.x = -Math.PI / 2;
      plane.position.y = -1.52;
      return plane;
    }

    // -----------------------------------------------------------------------
    // 2. Random Mathematically Congruent Scramble Generator
    // -----------------------------------------------------------------------
    function buildCongruentScramble(numMoves) {
      const moveList = [];
      let prevFace = -1;
      let prev2Face = -1;
      const multChoices = [-1, 1, -1, 1, -2, 2]; // favor crisp +/-72 deg, mix +/-144 deg

      for (let m = 0; m < numMoves; m++) {
        let faceId = randomInt(12);
        let guard = 0;
        while (
          guard < 40 &&
          (faceId === prevFace ||
            (prev2Face !== -1 &&
              faceId === prev2Face &&
              faceNormals[prevFace].dot(faceNormals[faceId]) < -0.5))
        ) {
          faceId = randomInt(12);
          guard++;
        }
        const mult = multChoices[randomInt(multChoices.length)];
        moveList.push({
          faceId,
          angle: mult * STEP_ANGLE
        });
        prev2Face = prevFace;
        prevFace = faceId;
      }

      // Walk backward from the exact 100% solved state so every snapshot is 100% congruent
      const snaps = new Array(numMoves + 1);
      snaps[numMoves] = cubies.map((c) => ({
        quat: new THREE.Quaternion(),
        anchor: c.homeAnchor.clone()
      }));

      for (let m = numMoves - 1; m >= 0; m--) {
        const mv = moveList[m];
        const axis = faceNormals[mv.faceId];
        const invQ = new THREE.Quaternion().setFromAxisAngle(axis, -mv.angle);
        const nextSnap = snaps[m + 1];

        snaps[m] = nextSnap.map((item) => {
          if (item.anchor.dot(axis) > DOT_SLICE) {
            return {
              quat: invQ.clone().multiply(item.quat),
              anchor: item.anchor.clone().applyQuaternion(invQ).normalize()
            };
          }
          return {
            quat: item.quat.clone(),
            anchor: item.anchor.clone()
          };
        });
      }

      return { moveList, snaps };
    }

    function applySnapshot(snap, highlightAxis, highlightStrength) {
      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const s = snap[i];
        c.group.position.set(0, 0, 0);
        c.group.quaternion.copy(s.quat);
        const inSlice = highlightAxis && s.anchor.dot(highlightAxis) > DOT_SLICE;
        const em = inSlice ? highlightStrength : 0;
        for (let j = 0; j < c.capMeshes.length; j++) {
          c.capMeshes[j].material.emissiveIntensity = em;
        }
      }
    }

    function applyMoveInterpolation(snap, axis, angle, highlightStrength) {
      const deltaQ = new THREE.Quaternion().setFromAxisAngle(axis, angle);
      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const s = snap[i];
        c.group.position.set(0, 0, 0);
        const inSlice = s.anchor.dot(axis) > DOT_SLICE;
        if (inSlice) {
          c.group.quaternion.copy(s.quat).premultiply(deltaQ);
          for (let j = 0; j < c.capMeshes.length; j++) {
            c.capMeshes[j].material.emissiveIntensity = highlightStrength;
          }
        } else {
          c.group.quaternion.copy(s.quat);
          for (let j = 0; j < c.capMeshes.length; j++) {
            c.capMeshes[j].material.emissiveIntensity = 0;
          }
        }
      }
    }

    // Physical per-face solve verification (true iff all 11 cubies on face f match home slot + orientation)
    function computeSolvedFaces(snap) {
      const flags = new Array(12).fill(false);
      let count = 0;
      const tmp = new THREE.Vector3();
      for (let f = 0; f < 12; f++) {
        const n = faceNormals[f];
        const ids = homeSliceIds[f];
        let ok = true;
        for (let k = 0; k < ids.length; k++) {
          const item = snap[ids[k]];
          if (item.anchor.dot(n) <= DOT_SLICE) {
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

    function getStateSnapshot() {
      const snap = snapshots[moveIndex] || snapshots[0];
      const { flags, count } = snap ? computeSolvedFaces(snap) : { flags: new Array(12).fill(false), count: 0 };
      return {
        cubieCount: cubies.length,
        moveIndex,
        totalMoves: moves.length,
        solvedFaces: flags,
        solvedCount: count,
        percent: moves.length ? Math.round((moveIndex / moves.length) * 100) : 100,
        isSolved: moveIndex >= moves.length && !isScramblingAnim,
        isSolving: isAutoSolving,
        isScrambling: isScramblingAnim,
        activeFaceId,
        scrambleId,
        scrambleSignature: moves.map((m) => m.faceId + ':' + Math.round((m.angle / STEP_ANGLE))).join(',')
      };
    }

    function notifyState() {
      onStateChange(getStateSnapshot());
    }

    // -----------------------------------------------------------------------
    // 3. Camera Framing & Studio Lighting
    // -----------------------------------------------------------------------
    function getFaceCameraDir(faceId) {
      const n = faceNormals[faceId];
      const { u, v } = faceFrames[faceId];
      return n
        .clone()
        .addScaledVector(u, Math.tan(THREE.MathUtils.degToRad(18)))
        .addScaledVector(v, Math.tan(THREE.MathUtils.degToRad(14)))
        .normalize();
    }

    function focusFace(faceId, fromUserAction) {
      if (faceId < 0 || faceId >= 12) return;
      activeFaceId = faceId;
      targetCamDir.copy(getFaceCameraDir(faceId));
      if (fromUserAction) {
        userHasManualOrbit = false;
      }
      notifyState();
    }

    function startNextSolveMove(singleStep) {
      if (moveIndex >= moves.length) {
        isAutoSolving = false;
        anim = null;
        applySnapshot(snapshots[moves.length], null, 0);
        notifyState();
        return;
      }

      const mv = moves[moveIndex];
      activeFaceId = mv.faceId;
      if (!isDragging && !userHasManualOrbit) {
        targetCamDir.copy(getFaceCameraDir(mv.faceId));
      }

      const isDouble = Math.abs(mv.angle) > STEP_ANGLE * 1.4;
      anim = {
        mode: singleStep ? 'step' : 'solve',
        fromSnap: snapshots[moveIndex],
        move: mv,
        duration: prefersReduced ? 0.05 : isDouble ? 0.44 : 0.34,
        elapsed: 0,
        pauseAfter: singleStep || prefersReduced ? 0 : 0.06,
        pauseElapsed: 0
      };
      notifyState();
    }

    function startSolve() {
      if (isScramblingAnim) {
        solveAfterScramble = true;
        notifyState();
        return;
      }
      if (isAutoSolving) {
        isAutoSolving = false;
        notifyState();
        return;
      }
      if (moveIndex >= moves.length) {
        solveAfterScramble = true;
        triggerScramble(true);
        return;
      }
      userHasManualOrbit = false;
      isAutoSolving = true;
      if (!anim) {
        startNextSolveMove(false);
      } else {
        notifyState();
      }
    }

    function stepOnce() {
      if (isScramblingAnim) return;
      isAutoSolving = false;
      if (anim) return; // finish current turn cleanly first
      if (moveIndex >= moves.length) {
        triggerScramble(false);
        return;
      }
      userHasManualOrbit = false;
      startNextSolveMove(true);
    }

    function triggerScramble(animated) {
      isAutoSolving = false;
      anim = null;
      const fresh = buildCongruentScramble(SCRAMBLE_LEN);
      scrambleId++;

      if (!animated || prefersReduced) {
        moves = fresh.moveList;
        snapshots = fresh.snaps;
        moveIndex = 0;
        isScramblingAnim = false;
        activeFaceId = moves[0].faceId;
        applySnapshot(snapshots[0], null, 0);
        targetCamDir.copy(getFaceCameraDir(0));
        notifyState();
        if (solveAfterScramble) {
          solveAfterScramble = false;
          startSolve();
        }
        return;
      }

      // Play 8 brisk mechanical twists from current state, then land cleanly on fresh congruent snapshots[0]
      isScramblingAnim = true;
      pendingTargetMoves = fresh.moveList;
      pendingTargetSnapshots = fresh.snaps;

      // Build 8 quick forward twists from current snapshot for tactile scramble feedback
      const startSnap = snapshots[moveIndex] || fresh.snaps[SCRAMBLE_LEN];
      const visualTwists = [];
      let curSnap = startSnap;
      let prevF = -1;
      for (let i = 0; i < 8; i++) {
        let fid = randomInt(12);
        while (fid === prevF) fid = randomInt(12);
        prevF = fid;
        const ang = (randomInt(2) === 0 ? 1 : -1) * STEP_ANGLE;
        const axis = faceNormals[fid];
        const q = new THREE.Quaternion().setFromAxisAngle(axis, ang);
        const nextSnap = curSnap.map((item) => {
          if (item.anchor.dot(axis) > DOT_SLICE) {
            return {
              quat: q.clone().multiply(item.quat),
              anchor: item.anchor.clone().applyQuaternion(q).normalize()
            };
          }
          return { quat: item.quat.clone(), anchor: item.anchor.clone() };
        });
        visualTwists.push({ fromSnap: curSnap, move: { faceId: fid, angle: ang } });
        curSnap = nextSnap;
      }

      pendingScrambleQueue = visualTwists;
      const first = pendingScrambleQueue.shift();
      anim = {
        mode: 'scramble',
        fromSnap: first.fromSnap,
        move: first.move,
        duration: 0.085,
        elapsed: 0,
        pauseAfter: 0,
        pauseElapsed: 0
      };
      notifyState();
    }

    // -----------------------------------------------------------------------
    // 4. Main Animation Loop
    // -----------------------------------------------------------------------
    function animate(now) {
      rafId = global.requestAnimationFrame(animate);
      const dt = Math.min(Math.max(0, (now - lastTime) / 1000), 0.25);
      lastTime = now;
      idleTime += dt;

      // Advance active mechanical turn animation
      if (anim) {
        if (anim.elapsed < anim.duration) {
          anim.elapsed = Math.min(anim.duration, anim.elapsed + dt);
          const rawT = anim.elapsed / anim.duration;
          const eased = easeInOutCubic(rawT);
          const axis = faceNormals[anim.move.faceId];
          const hl = anim.mode === 'scramble' ? 0.08 : 0.16 * Math.sin(rawT * Math.PI);
          applyMoveInterpolation(anim.fromSnap, axis, anim.move.angle * eased, hl);
        }
        if (anim && anim.elapsed >= anim.duration) {
          if (anim.pauseElapsed < anim.pauseAfter) {
            if (anim.pauseElapsed === 0 && (anim.mode === 'solve' || anim.mode === 'step')) {
              applySnapshot(snapshots[moveIndex + 1], null, 0);
            }
            anim.pauseElapsed += dt;
          } else {
            // Turn completed
            if (anim.mode === 'scramble') {
              if (pendingScrambleQueue.length > 0) {
                const nxt = pendingScrambleQueue.shift();
                anim = {
                  mode: 'scramble',
                  fromSnap: nxt.fromSnap,
                  move: nxt.move,
                  duration: 0.085,
                  elapsed: 0,
                  pauseAfter: 0,
                  pauseElapsed: 0
                };
              } else {
                // Commit exact congruent new scramble state
                moves = pendingTargetMoves;
                snapshots = pendingTargetSnapshots;
                moveIndex = 0;
                isScramblingAnim = false;
                anim = null;
                activeFaceId = 0;
                applySnapshot(snapshots[0], null, 0);
                targetCamDir.copy(getFaceCameraDir(0));
                notifyState();
                if (solveAfterScramble) {
                  solveAfterScramble = false;
                  startSolve();
                }
              }
            } else {
              moveIndex = Math.min(moves.length, moveIndex + 1);
              applySnapshot(snapshots[moveIndex], null, 0);
              const wasSolve = anim.mode === 'solve';
              anim = null;
              if (moveIndex >= moves.length) {
                isAutoSolving = false;
                activeFaceId = 0;
                targetCamDir.copy(getFaceCameraDir(0));
                notifyState();
              } else if (wasSolve && isAutoSolving) {
                startNextSolveMove(false);
              } else {
                notifyState();
              }
            }
          }
        }
      }

      // Gentle ambient float when idle (never detaches cubies)
      if (!anim && !prefersReduced) {
        megaminxGroup.position.y = Math.sin(idleTime * 1.15) * 0.035;
      } else {
        megaminxGroup.position.y *= Math.exp(-8 * dt);
      }

      // Camera orbit: drag inertia, gentle idle turn, or smooth frame toward targetCamDir
      if (isDragging) {
        // Orbit handled in pointermove
      } else if (Math.abs(dragVelX) > 0.0001 || Math.abs(dragVelY) > 0.0001) {
        orbitCameraBy(dragVelX, dragVelY);
        dragVelX *= Math.exp(-6.5 * dt);
        dragVelY *= Math.exp(-6.5 * dt);
      } else if (!anim && !prefersReduced && hoveredFace === -1) {
        // Slow serene studio rotation around Y when idle
        const qIdle = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0.14 * dt);
        camPos.applyQuaternion(qIdle);
        targetCamDir.copy(camPos).normalize();
      } else {
        const curDir = camPos.clone().normalize();
        const damp = 1 - Math.exp(-6.2 * dt);
        curDir.lerp(targetCamDir, damp).normalize();
        camPos.copy(curDir).multiplyScalar(CAM_DIST);
      }

      camera.position.copy(camPos);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }

    function orbitCameraBy(deltaYaw, deltaPitch) {
      const dir = camPos.clone().normalize();
      dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), deltaYaw);
      const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), dir);
      if (right.lengthSq() > 0.0001) {
        right.normalize();
        const nextDir = dir.clone().applyAxisAngle(right, deltaPitch).normalize();
        if (Math.abs(nextDir.y) < 0.94) {
          dir.copy(nextDir);
        }
      }
      camPos.copy(dir).multiplyScalar(CAM_DIST);
      targetCamDir.copy(dir);
    }

    // -----------------------------------------------------------------------
    // 5. Resize, Theme Lighting & Pointer Raycasting
    // -----------------------------------------------------------------------
    function handleResize() {
      const box = canvas.parentElement;
      if (!box || !renderer || !camera) return;
      const w = Math.max(240, box.clientWidth);
      const h = Math.max(220, box.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    function setTheme(theme) {
      if (!hemiLight || !shadowPlane) return;
      if (theme === 'dark') {
        hemiLight.color.setHex(0xf8f6f0);
        hemiLight.groundColor.setHex(0x22211e);
        hemiLight.intensity = 0.68;
        keyLight.intensity = 1.15;
        shadowPlane.material.opacity = 0.55;
      } else {
        hemiLight.color.setHex(0xffffff);
        hemiLight.groundColor.setHex(0xd4cec2);
        hemiLight.intensity = 0.74;
        keyLight.intensity = 1.08;
        shadowPlane.material.opacity = 0.92;
      }
    }

    function pickFaceAt(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return -1;
      const x = ((clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera({ x, y }, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0 && typeof hits[0].object.userData.homeFaceId === 'number') {
        return hits[0].object.userData.homeFaceId;
      }
      return -1;
    }

    function bindPointerEvents() {
      canvas.addEventListener('pointerdown', (e) => {
        isDragging = true;
        dragMoved = false;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragVelX = 0;
        dragVelY = 0;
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
          if (Math.hypot(dx, dy) > 4) {
            dragMoved = true;
            userHasManualOrbit = true;
          }
          dragVelX = -dx * 0.0075;
          dragVelY = -dy * 0.0065;
          orbitCameraBy(dragVelX, dragVelY);
          dragStartX = e.clientX;
          dragStartY = e.clientY;
          return;
        }

        const face = pickFaceAt(e.clientX, e.clientY);
        if (face !== hoveredFace) {
          hoveredFace = face;
          canvas.style.cursor = face !== -1 ? 'pointer' : 'grab';
          if (face !== -1 && !anim) {
            activeFaceId = face;
            onFaceHover(face);
            notifyState();
          }
        }
      });

      const endDrag = (e) => {
        if (isDragging && !dragMoved && e.type === 'pointerup') {
          const clickedFace = pickFaceAt(e.clientX, e.clientY);
          if (clickedFace !== -1) {
            focusFace(clickedFace, true);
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
      });

      global.addEventListener('resize', handleResize);
    }

    // -----------------------------------------------------------------------
    // 6. Initialize WebGL Scene + Initial Fresh Random Scramble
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
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;

      raycaster = new THREE.Raycaster();

      hemiLight = new THREE.HemisphereLight(0xffffff, 0xd4cec2, 0.74);
      scene.add(hemiLight);

      keyLight = new THREE.DirectionalLight(0xfffaf2, 1.08);
      keyLight.position.set(5.5, 8.5, 6.5);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0004;
      scene.add(keyLight);

      fillLight = new THREE.DirectionalLight(0xf0f5ff, 0.36);
      fillLight.position.set(-6.5, 3, 4);
      scene.add(fillLight);

      rimLight = new THREE.DirectionalLight(0xffffff, 0.28);
      rimLight.position.set(0, -4.5, -6);
      scene.add(rimLight);

      shadowPlane = createContactShadow();
      scene.add(shadowPlane);

      const { qAlign, vertices, edges } = computeDodecahedronGeometry();
      buildCubies(qAlign, vertices, edges);

      // Start every page reload in a fresh, mathematically congruent random scramble
      triggerScramble(false);
      activeFaceId = 0;
      targetCamDir.copy(getFaceCameraDir(0));
      camPos.copy(targetCamDir).multiplyScalar(CAM_DIST);

      handleResize();
      bindPointerEvents();
      setTheme(document.documentElement.getAttribute('data-theme') || 'light');
      notifyState();
      rafId = global.requestAnimationFrame(animate);
    } catch (err) {
      if (console && console.warn) {
        console.warn('WebGL Megaminx init failed:', err);
      }
      return null;
    }

    return {
      getState: getStateSnapshot,
      scramble: () => triggerScramble(true),
      solve: startSolve,
      step: stepOnce,
      focusFace: (id) => focusFace(id, true),
      resetView: () => {
        userHasManualOrbit = false;
        focusFace(0, true);
      },
      setTheme
    };
  }

  global.createMegaminxEngine = createMegaminxEngine;
})(window);

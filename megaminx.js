'use strict';

(function (global) {
  // =========================================================================
  // Traditional 62-Cubie Three.js 3D Megaminx Engine
  // - Exact upright speedcube dodecahedron (kInner=0.46, tSplit=0.27, 4-sided
  //   trapezoid edges & kite corners, beveled graphite base + ceramic caps)
  // - ZERO face monograms or text stamped on tiles
  // - 12 fixed center pieces permanently mapped 1-to-1 to 12 portfolio items
  // - Cryptographically random congruent 24-move scramble on every reload
  // - Continuous dual-axis scrub (0..13) with pure mechanical slice turns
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
    const MAX_PROGRESS = 13;     // 0 = intro, 1..12 = 12 face centers, 13 = 100% solved
    const TOTAL_MOVES = 24;      // 24 non-canceling congruent moves (2 per face step)

    const prefersReduced =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let scene, camera, renderer, raycaster;
    let megaminxGroup, shadowPlane, hemiLight, keyLight, fillLight, rimLight;
    let faceNormals = [];
    let faceFrames = [];
    let cubies = [];
    let hitMeshes = [];
    let homeSliceIds = [];

    // Scramble & continuous progress state
    let moves = [];            // 24 forward solve moves { faceId, mult, angle }
    let snapshots = [];        // 25 exact congruent 62-cubie states [0..24]
    let currentProgress = 0;   // smoothly damped [0..13]
    let targetProgress = 0;    // target [0..13] driven by vertical/horizontal scroll & autoplay
    let activeFaceId = 0;
    let scrambleId = 0;

    // Autoplay & brisk visual scramble state
    let isAutoSolving = false;
    let isScramblingAnim = false;
    let scrambleQueue = [];
    let pendingTargetMoves = null;
    let pendingTargetSnapshots = null;
    let solveAfterScramble = false;
    let scrambleAnim = null;

    // Camera orbit & manual drag state
    const CAM_DIST = 5.35;
    let camPos = new THREE.Vector3(0.4, 1.35, 5.1).normalize().multiplyScalar(CAM_DIST);
    let targetCamDir = camPos.clone().normalize();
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

    // -----------------------------------------------------------------------
    // 1. Exact Traditional Upright Megaminx Dodecahedron Geometry
    // -----------------------------------------------------------------------
    function computeDodecahedronGeometry() {
      const raw = [
        [0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI],
        [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0],
        [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1]
      ].map((v) => new THREE.Vector3(v[0], v[1], v[2]).normalize());

      // Align upright: flat North crown (0, 1, 0), flat South base (0, -1, 0)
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

      // Order faces so Face 0 (Bentho, Cloudflare Orange) is the primary front-upper face
      // followed smoothly around the upper ring (0..4), crown (5), lower ring (6..10), base (11)
      faceNormals = [...sortAz(upper), ...north, ...sortAz(lower), ...south];

      faceFrames = faceNormals.map((n) => {
        const refUp = Math.abs(n.y) > 0.9
          ? new THREE.Vector3(0, 0, n.y > 0 ? -1 : 1)
          : new THREE.Vector3(0, 1, 0);
        const u = new THREE.Vector3().crossVectors(refUp, n).normalize();
        const v = new THREE.Vector3().crossVectors(n, u).normalize();
        return { u, v, n: n.clone() };
      });

      // 20 exact corner vertices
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

      // 30 exact edges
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

    // Exact traditional speedcube sculpted tile: beveled graphite base (0.15) + raised beveled cap (0.032)
    function createSculptedTile(pts2D, faceId, baseMat, capColorHex) {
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
        roughness: 0.38,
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

    function buildMegaminxCubies(qAlign, vertices, edges) {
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

      // 12 Fixed Centers (each permanently owns 1 portfolio project 0..11)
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

      // Exact traditional Megaminx proportions: kInner = 0.46, tSplit = 0.27
      const kInner = 0.46;
      const tSplit = 0.27;

      for (let f = 0; f < 12; f++) {
        const { u, v, n } = faceFrames[f];
        const colorHex = (facesMeta[f] && facesMeta[f].color) || '#F38020';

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

        // 1) Center pentagon tile (ZERO monogram/text)
        const { tileGroup: centerTile, capMesh: centerCap } = createSculptedTile(Q, f, graphiteMat, colorHex);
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
          const { tileGroup: edgeTile, capMesh: edgeCap } = createSculptedTile(edgePoly, f, graphiteMat, colorHex);
          edgeCap.userData.cubieId = edgeCubie.id;
          edgeCubie.group.add(edgeTile);
          edgeCubie.capMeshes.push(edgeCap);
          hitMeshes.push(edgeCap);

          const cKey = faceVerts[i].vtx.faces.join('-');
          const cornerCubie = cornerMap.get(cKey);

          const cPrev = P[prev].clone().lerp(P[i], 1 - tSplit);
          const cNext = P[i].clone().lerp(P[next], tSplit);
          const cornerPoly = [Q[i], cPrev, P[i], cNext];
          const { tileGroup: cornerTile, capMesh: cornerCap } = createSculptedTile(cornerPoly, f, graphiteMat, colorHex);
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
      const g = ctx.createRadialGradient(128, 128, 14, 128, 128, 120);
      g.addColorStop(0, 'rgba(21, 21, 19, 0.16)');
      g.addColorStop(0.55, 'rgba(21, 21, 19, 0.06)');
      g.addColorStop(1, 'rgba(21, 21, 19, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);

      const tex = new THREE.CanvasTexture(c);
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 3.2),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      plane.rotation.x = -Math.PI / 2;
      plane.position.y = -1.62;
      return plane;
    }

    // -----------------------------------------------------------------------
    // 2. Cryptographically Random Congruent 24-Move Scramble (2 Turns / Face)
    // -----------------------------------------------------------------------
    function buildCongruentScramble() {
      const multChoices = [-2, -1, 1, 2];
      const moveList = new Array(TOTAL_MOVES);
      let nextFace = -1;

      for (let i = TOTAL_MOVES - 1; i >= 0; i--) {
        const faceSlot = Math.floor(i / 2); // 0..11
        const isSecondInPair = i % 2 === 1;
        let fid;

        if (isSecondInPair && faceSlot !== nextFace) {
          fid = faceSlot;
        } else {
          fid = randomInt(12);
          while (fid === nextFace) fid = randomInt(12);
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

      return { moveList, snaps };
    }

    function applyMoveInterpolation(fromSnap, axis, currentAngle, highlightAmount) {
      const q = new THREE.Quaternion().setFromAxisAngle(axis, currentAngle);
      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const st = fromSnap[i];
        c.group.position.set(0, 0, 0);
        if (st.anchor.dot(axis) > DOT_SLICE) {
          c.group.quaternion.copy(q).multiply(st.quat);
          for (let m = 0; m < c.capMeshes.length; m++) {
            c.capMeshes[m].material.emissiveIntensity = highlightAmount;
          }
        } else {
          c.group.quaternion.copy(st.quat);
          for (let m = 0; m < c.capMeshes.length; m++) {
            c.capMeshes[m].material.emissiveIntensity = 0;
          }
        }
      }
    }

    function applySnapshot(snap) {
      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const st = snap[i];
        c.group.position.set(0, 0, 0);
        c.group.quaternion.copy(st.quat);
        for (let m = 0; m < c.capMeshes.length; m++) {
          c.capMeshes[m].material.emissiveIntensity = 0;
        }
      }
    }

    // Applies continuous progress [0..13] purely as congruent mechanical slice rotations
    function applyContinuousProgress(prog) {
      if (!snapshots.length) return;
      const p = clamp(prog, 0, MAX_PROGRESS);
      if (p >= MAX_PROGRESS - 0.001) {
        applySnapshot(snapshots[TOTAL_MOVES]);
        return;
      }
      if (p <= 0.001) {
        applySnapshot(snapshots[0]);
        return;
      }

      const moveFloat = (p / MAX_PROGRESS) * TOTAL_MOVES;
      const idx = clamp(Math.floor(moveFloat), 0, TOTAL_MOVES - 1);
      const frac = clamp(moveFloat - idx, 0, 1);
      const mv = moves[idx];
      const eased = easeInOutCubic(frac);
      const hl = 0.14 * Math.sin(frac * Math.PI);
      applyMoveInterpolation(snapshots[idx], faceNormals[mv.faceId], mv.angle * eased, hl);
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

    function deriveLogicalState(prog) {
      const p = clamp(prog, 0, MAX_PROGRESS);
      let stage = 0;
      let phase = 0; // 0 = Problem, 1 = Build, 2 = Result

      if (p < 0.45) {
        stage = 0;
        phase = 0;
      } else if (p >= 12.55) {
        stage = 13;
        phase = 2;
      } else {
        // Maps [0.45 .. 12.55) cleanly across 12 face centers:
        // Face k (stage k+1) spans [k + 0.5, k + 1.5), centered at k + 1.0
        const idx = clamp(Math.floor(p - 0.5), 0, 11);
        stage = idx + 1;
        const local = clamp(p - (idx + 0.5), 0, 0.9999);
        phase = local < 0.34 ? 0 : local < 0.67 ? 1 : 2;
      }
      return { stage, phase };
    }

    function getStateSnapshot() {
      const moveFloat = (clamp(currentProgress, 0, MAX_PROGRESS) / MAX_PROGRESS) * TOTAL_MOVES;
      const snapIdx = currentProgress >= MAX_PROGRESS - 0.005 ? TOTAL_MOVES : clamp(Math.round(moveFloat), 0, TOTAL_MOVES);
      const snap = snapshots[snapIdx] || snapshots[0];
      const physical = snap ? computePhysicalSolvedFaces(snap) : { flags: new Array(12).fill(false), count: 0 };

      const { stage, phase } = deriveLogicalState(currentProgress);
      const targetDerived = deriveLogicalState(targetProgress);
      const isSolved = currentProgress >= MAX_PROGRESS - 0.02 && !isScramblingAnim;
      const percent = isSolved ? 100 : Math.round((clamp(currentProgress, 0, MAX_PROGRESS) / MAX_PROGRESS) * 100);

      const solvedFaces = new Array(12).fill(false);
      for (let f = 0; f < 12; f++) {
        solvedFaces[f] = isSolved || (stage >= 1 && f < stage) || physical.flags[f];
      }

      return {
        cubieCount: cubies.length,
        progress: Number(currentProgress.toFixed(3)),
        targetProgress: Number(targetProgress.toFixed(3)),
        stage,
        targetStage: targetDerived.stage,
        phase,
        maxStage: MAX_PROGRESS,
        moveIndex: snapIdx,
        totalMoves: TOTAL_MOVES,
        solvedFaces,
        physicalSolvedCount: physical.count,
        solvedCount: isSolved ? 12 : Math.min(12, Math.max(0, stage)),
        percent,
        isSolved,
        isSolving: isAutoSolving,
        isScrambling: isScramblingAnim,
        activeFaceId: stage >= 1 && stage <= 12 ? stage - 1 : 0,
        scrambleId,
        scrambleSignature: moves.map((m) => m.faceId + ':' + m.mult).join(',')
      };
    }

    function emitStateIfChanged(force) {
      const st = getStateSnapshot();
      const key = [
        st.stage,
        st.phase,
        st.percent,
        st.isSolved ? 1 : 0,
        st.isSolving ? 1 : 0,
        st.isScrambling ? 1 : 0,
        st.scrambleId
      ].join('|');
      if (force || key !== lastUiEmitKey) {
        lastUiEmitKey = key;
        onStateChange(st);
      }
    }

    // -----------------------------------------------------------------------
    // 3. Camera Framing Directly Onto Each Project's Fixed Center Piece
    // -----------------------------------------------------------------------
    function getFaceCameraDir(faceId) {
      const n = faceNormals[faceId];
      const { u, v } = faceFrames[faceId];
      return n
        .clone()
        .addScaledVector(u, Math.tan(THREE.MathUtils.degToRad(14)))
        .addScaledVector(v, Math.tan(THREE.MathUtils.degToRad(11)))
        .normalize();
    }

    function updateCameraDirection(prog) {
      const { stage } = deriveLogicalState(prog);
      activeFaceId = stage >= 1 && stage <= 12 ? stage - 1 : 0;

      const baseDir = getFaceCameraDir(activeFaceId);
      if (Math.abs(inspectYaw) > 0.0001 || Math.abs(inspectPitch) > 0.0001) {
        baseDir.applyAxisAngle(new THREE.Vector3(0, 1, 0), inspectYaw);
        const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), baseDir);
        if (right.lengthSq() > 0.0001) {
          right.normalize();
          const pitched = baseDir.clone().applyAxisAngle(right, inspectPitch).normalize();
          if (Math.abs(pitched.y) < 0.94) baseDir.copy(pitched);
        }
      }
      targetCamDir.copy(baseDir);
    }

    // -----------------------------------------------------------------------
    // 4. Public Navigation & Scramble API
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
        applyContinuousProgress(currentProgress);
      }
      emitStateIfChanged(true);
    }

    function scrubProgress(delta) {
      if (isScramblingAnim) return;
      isAutoSolving = false;
      targetProgress = clamp(targetProgress + delta, 0, MAX_PROGRESS);
      if (prefersReduced) {
        currentProgress = targetProgress;
        applyContinuousProgress(currentProgress);
      }
      emitStateIfChanged(false);
    }

    function goToStage(nextStage) {
      const s = clamp(Math.round(nextStage), 0, MAX_PROGRESS);
      // Stage 0 -> 0.0, Stages 1..12 -> face center entry (s - 0.35 so Phase I shows cleanly!), Stage 13 -> 13.0
      const p = s === 0 ? 0 : s >= 13 ? MAX_PROGRESS : s - 0.36;
      setProgress(p, { resetInspect: true });
    }

    function goToPhase(phaseIdx) {
      const { stage } = deriveLogicalState(targetProgress);
      if (stage < 1 || stage > 12) return;
      const offsets = [-0.36, -0.02, 0.32];
      const off = offsets[clamp(phaseIdx, 0, 2)];
      setProgress(stage + off, { resetInspect: false });
    }

    function jumpRelativeFace(dir) {
      if (isScramblingAnim) return;
      const { stage } = deriveLogicalState(targetProgress);
      const next = clamp(stage + (dir > 0 ? 1 : -1), 0, MAX_PROGRESS);
      goToStage(next);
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
      if (currentProgress >= MAX_PROGRESS - 0.02) {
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
      const fresh = buildCongruentScramble();
      scrambleId++;

      if (!animated || prefersReduced) {
        moves = fresh.moveList;
        snapshots = fresh.snaps;
        currentProgress = 0;
        targetProgress = 0;
        activeFaceId = 0;
        inspectYaw = 0;
        inspectPitch = 0;
        isScramblingAnim = false;
        applySnapshot(snapshots[0]);
        targetCamDir.copy(getFaceCameraDir(0));
        emitStateIfChanged(true);
        if (solveAfterScramble) {
          solveAfterScramble = false;
          toggleSolve();
        }
        return;
      }

      isScramblingAnim = true;
      pendingTargetMoves = fresh.moveList;
      pendingTargetSnapshots = fresh.snaps;

      const curIdx = clamp(Math.round((currentProgress / MAX_PROGRESS) * TOTAL_MOVES), 0, TOTAL_MOVES);
      let curSnap = snapshots[curIdx] || fresh.snaps[TOTAL_MOVES];
      const twists = [];
      let prevF = -1;
      for (let i = 0; i < 6; i++) {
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
        twists.push({ fromSnap: curSnap, move: { faceId: fid, angle: ang } });
        curSnap = nextSnap;
      }

      scrambleQueue = twists;
      const first = scrambleQueue.shift();
      scrambleAnim = { fromSnap: first.fromSnap, move: first.move, duration: 0.08, elapsed: 0 };
      emitStateIfChanged(true);
    }

    // -----------------------------------------------------------------------
    // 5. Animation Loop (Pure Mechanical Rotation + Smooth Studio Camera)
    // -----------------------------------------------------------------------
    function animate(now) {
      rafId = global.requestAnimationFrame(animate);
      const dt = Math.min(Math.max(0, (now - lastTime) / 1000), 0.2);
      lastTime = now;
      idleTime += dt;

      if (isScramblingAnim && scrambleAnim) {
        scrambleAnim.elapsed = Math.min(scrambleAnim.duration, scrambleAnim.elapsed + dt);
        const rawT = scrambleAnim.elapsed / scrambleAnim.duration;
        const axis = faceNormals[scrambleAnim.move.faceId];
        applyMoveInterpolation(scrambleAnim.fromSnap, axis, scrambleAnim.move.angle * easeInOutCubic(rawT), 0.08);

        if (scrambleAnim.elapsed >= scrambleAnim.duration) {
          if (scrambleQueue.length > 0) {
            const nxt = scrambleQueue.shift();
            scrambleAnim = { fromSnap: nxt.fromSnap, move: nxt.move, duration: 0.08, elapsed: 0 };
          } else {
            moves = pendingTargetMoves;
            snapshots = pendingTargetSnapshots;
            currentProgress = 0;
            targetProgress = 0;
            activeFaceId = 0;
            inspectYaw = 0;
            inspectPitch = 0;
            isScramblingAnim = false;
            scrambleAnim = null;
            applySnapshot(snapshots[0]);
            targetCamDir.copy(getFaceCameraDir(0));
            emitStateIfChanged(true);
            if (solveAfterScramble) {
              solveAfterScramble = false;
              toggleSolve();
            }
          }
        }
      } else {
        if (isAutoSolving) {
          // Smooth, legible autoplay through remaining faces
          targetProgress = clamp(targetProgress + dt * 1.35, 0, MAX_PROGRESS);
          if (targetProgress >= MAX_PROGRESS && currentProgress >= MAX_PROGRESS - 0.025) {
            targetProgress = MAX_PROGRESS;
            currentProgress = MAX_PROGRESS;
            isAutoSolving = false;
            applyContinuousProgress(currentProgress);
            emitStateIfChanged(true);
          }
        }

        const diff = targetProgress - currentProgress;
        if (Math.abs(diff) > 0.0005) {
          const factor = 1 - Math.exp(-8.5 * dt);
          currentProgress += diff * factor;
          if (Math.abs(targetProgress - currentProgress) < 0.002) {
            currentProgress = targetProgress;
          }
          applyContinuousProgress(currentProgress);
          emitStateIfChanged(false);
        } else if (isAutoSolving && currentProgress >= MAX_PROGRESS - 0.01) {
          currentProgress = MAX_PROGRESS;
          isAutoSolving = false;
          applyContinuousProgress(currentProgress);
          emitStateIfChanged(true);
        }

        updateCameraDirection(currentProgress);
      }

      if (megaminxGroup && !prefersReduced) {
        megaminxGroup.position.y = Math.sin(idleTime * 1.1) * 0.024;
      }

      const desired = targetCamDir.clone().multiplyScalar(CAM_DIST);
      camPos.lerp(desired, 1 - Math.exp(-6.2 * dt));
      camPos.normalize().multiplyScalar(CAM_DIST);

      camera.position.copy(camPos);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }

    // -----------------------------------------------------------------------
    // 6. Raycasting Physical Face Centers + Drag-to-Orbit + Resize + Theme
    // -----------------------------------------------------------------------
    function handleResize() {
      const box = canvas.parentElement;
      if (!box || !renderer || !camera) return;
      const w = Math.max(220, box.clientWidth);
      const h = Math.max(200, box.clientHeight);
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

    // Identifies the exact physical face whose FIXED CENTER sits under pointer (even when scrambled)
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
          inspectYaw -= dx * 0.007;
          inspectPitch = clamp(inspectPitch + dy * 0.007, -0.85, 0.85);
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
            goToStage(clickedFace + 1);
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
    // 7. Boot WebGL Scene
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
      buildMegaminxCubies(qAlign, vertices, edges);

      triggerScramble(false);
      targetCamDir.copy(getFaceCameraDir(0));
      camPos.copy(targetCamDir).multiplyScalar(CAM_DIST);

      handleResize();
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
      goToStage,
      goToPhase,
      jumpRelativeFace,
      next: () => jumpRelativeFace(1),
      prev: () => jumpRelativeFace(-1),
      solve: toggleSolve,
      scramble: () => triggerScramble(true),
      resetView: () => goToStage(0),
      setTheme
    };
  }

  global.createMegaminxEngine = createMegaminxEngine;
})(window);

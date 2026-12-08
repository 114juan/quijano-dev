'use strict';

(function (global) {
  // =========================================================================
  // 62-Cubie Three.js 3D Megaminx Engine (Stage-Driven Studio Gallery)
  // - Exact regular dodecahedron: 12 centers, 30 edges, 20 corners
  // - ZERO face monograms or letters stamped on tiles
  // - Cryptographically random, 100% congruent 26-move scramble on every reload
  // - 14 stages: 0 (Intro/Scrambled) -> 1..12 (12 Projects) -> 13 (100% Solved)
  // - Pure mechanical +-72 deg / +-144 deg slice rotations (zero drift)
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
    const facesMeta = options.faces; // 12 items with { id, color }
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
    const MAX_STAGE = 13;        // 0 = intro, 1..12 = faces 0..11, 13 = solved
    const MOVES_PER_STAGE = 2;
    const TOTAL_MOVES = MAX_STAGE * MOVES_PER_STAGE; // 26 congruent turns

    const prefersReduced =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let scene, camera, renderer, raycaster;
    let megaminxGroup, shadowPlane, hemiLight, keyLight, fillLight, rimLight;
    let faceNormals = [];
    let faceFrames = [];
    let cubies = [];
    let hitMeshes = [];
    let homeSliceIds = [];

    // Scramble & stage state
    let moves = [];        // 26 forward solve moves { faceId, angle }
    let snapshots = [];    // 27 exact congruent 62-cubie states [0..26]
    let currentMove = 0;   // current completed move index [0..26]
    let targetMove = 0;    // move index we are animating toward [0..26]
    let stage = 0;         // current logical stage [0..13]
    let activeFaceId = 0;  // face highlighted / framed
    let scrambleId = 0;

    // Mechanical turn animation state
    let anim = null;       // { mode: 'move'|'scramble', fromSnap, toSnap, move, nextMoveIdx, duration, elapsed, pauseAfter, pauseElapsed }
    let isAutoSolving = false;
    let isScramblingAnim = false;
    let pendingScrambleQueue = [];
    let pendingTargetMoves = null;
    let pendingTargetSnapshots = null;
    let solveAfterScramble = false;

    // Camera orbit & manual drag state
    const CAM_DIST = 5.35;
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
      const rawNormals = [
        [0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI],
        [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0],
        [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1]
      ].map((v) => new THREE.Vector3(v[0], v[1], v[2]).normalize());

      // Align Face 0 (Cloudflare Orange = Bentho) toward front-upper studio angle
      const desiredF0 = new THREE.Vector3(0.08, 0.34, 0.94).normalize();
      const qAlign = new THREE.Quaternion().setFromUnitVectors(rawNormals[0], desiredF0);
      faceNormals = rawNormals.map((n) => n.clone().applyQuaternion(qAlign).normalize());

      faceFrames = faceNormals.map((n) => {
        const ref = Math.abs(n.y) < 0.85 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
        const u = new THREE.Vector3().crossVectors(ref, n).normalize();
        const v = new THREE.Vector3().crossVectors(n, u).normalize();
        return { u, v, n };
      });

      const vertices = [];
      for (let i = 0; i < 12; i++) {
        for (let j = i + 1; j < 12; j++) {
          if (faceNormals[i].dot(faceNormals[j]) < DOT_ADJ) continue;
          for (let k = j + 1; k < 12; k++) {
            if (faceNormals[i].dot(faceNormals[k]) < DOT_ADJ) continue;
            if (faceNormals[j].dot(faceNormals[k]) < DOT_ADJ) continue;
            const m = new THREE.Matrix3().set(
              faceNormals[i].x, faceNormals[i].y, faceNormals[i].z,
              faceNormals[j].x, faceNormals[j].y, faceNormals[j].z,
              faceNormals[k].x, faceNormals[k].y, faceNormals[k].z
            );
            const pos = new THREE.Vector3(R_IN, R_IN, R_IN).applyMatrix3(m.clone().invert());
            vertices.push({ id: vertices.length, faces: [i, j, k], pos });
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

    // Builds one solid beveled tile (matte graphite base + ceramic cap, zero text/letters)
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

      const centerCubies = [];
      for (let f = 0; f < 12; f++) {
        const g = new THREE.Group();
        megaminxGroup.add(g);
        const c = {
          id: cubies.length,
          type: 'center',
          homeAnchor: faceNormals[f].clone(),
          group: g,
          capMeshes: []
        };
        cubies.push(c);
        centerCubies.push(c);
      }

      const edgeCubieMap = new Map();
      for (const e of edges) {
        const g = new THREE.Group();
        megaminxGroup.add(g);
        const anchor = faceNormals[e.faces[0]].clone().add(faceNormals[e.faces[1]]).normalize();
        const c = {
          id: cubies.length,
          type: 'edge',
          homeAnchor: anchor,
          group: g,
          capMeshes: []
        };
        cubies.push(c);
        edgeCubieMap.set(e.faces[0] + '-' + e.faces[1], c);
      }

      const cornerCubieMap = new Map();
      for (const v of vertices) {
        const g = new THREE.Group();
        megaminxGroup.add(g);
        const anchor = v.pos.clone().normalize();
        const c = {
          id: cubies.length,
          type: 'corner',
          homeAnchor: anchor,
          group: g,
          capMeshes: []
        };
        cubies.push(c);
        cornerCubieMap.set(v.faces.join('-'), c);
      }

      const T_RING = 0.56;
      const T_EDGE = 0.34;

      for (let f = 0; f < 12; f++) {
        const { u, v, n } = faceFrames[f];
        const colorHex = (facesMeta[f] && facesMeta[f].color) || '#F38020';

        const fVerts = vertices.filter((vt) => vt.faces.includes(f));
        const proj = fVerts.map((vt) => {
          const d = vt.pos.clone().sub(n.clone().multiplyScalar(R_IN));
          const x = d.dot(u);
          const y = d.dot(v);
          return { vt, pt: new THREE.Vector2(x, y), angle: Math.atan2(y, x) };
        });
        proj.sort((a, b) => a.angle - b.angle);

        const V = proj.map((p) => p.pt);
        const I = V.map((p) => p.clone().multiplyScalar(T_RING));

        // 1 Center pentagon tile
        const centerTile = createTile(I, f, graphiteMat, colorHex);
        centerCubies[f].group.add(centerTile.tileGroup);
        centerCubies[f].capMeshes.push(centerTile.capMesh);
        hitMeshes.push(centerTile.capMesh);

        // 5 Corners + 5 Edges
        for (let i = 0; i < 5; i++) {
          const prev = (i + 4) % 5;
          const next = (i + 1) % 5;
          const Vi = V[i];
          const Vprev = V[prev];
          const Vnext = V[next];
          const Ii = I[i];
          const Iprev = I[prev];
          const Inext = I[next];

          const P_prev = Vi.clone().lerp(Vprev, T_EDGE);
          const P_next = Vi.clone().lerp(Vnext, T_EDGE);
          const Q_prev = Ii.clone().lerp(Iprev, T_EDGE);
          const Q_next = Ii.clone().lerp(Inext, T_EDGE);

          const cornerKey = proj[i].vt.faces.join('-');
          const cornerCubie = cornerCubieMap.get(cornerKey);
          const cornerTile = createTile([Vi, P_next, Q_next, Ii, Q_prev, P_prev], f, graphiteMat, colorHex);
          cornerCubie.group.add(cornerTile.tileGroup);
          cornerCubie.capMeshes.push(cornerTile.capMesh);
          hitMeshes.push(cornerTile.capMesh);

          const shared = proj[i].vt.faces.filter((x) => x !== f && proj[next].vt.faces.includes(x));
          const adjFace = shared[0];
          const edgeKey = Math.min(f, adjFace) + '-' + Math.max(f, adjFace);
          const edgeCubie = edgeCubieMap.get(edgeKey);

          const P_n_prev = Vnext.clone().lerp(Vi, T_EDGE);
          const Q_n_prev = Inext.clone().lerp(Ii, T_EDGE);
          const edgeTile = createTile([P_next, P_n_prev, Q_n_prev, Q_next], f, graphiteMat, colorHex);
          edgeCubie.group.add(edgeTile.tileGroup);
          edgeCubie.capMeshes.push(edgeTile.capMesh);
          hitMeshes.push(edgeTile.capMesh);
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
      const size = 256;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
      g.addColorStop(0, 'rgba(20, 20, 19, 0.16)');
      g.addColorStop(0.55, 'rgba(20, 20, 19, 0.06)');
      g.addColorStop(1, 'rgba(20, 20, 19, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
      const tex = new THREE.CanvasTexture(c);
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(3.3, 3.3),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      plane.rotation.x = -Math.PI / 2;
      plane.position.y = -1.62;
      return plane;
    }

    // -----------------------------------------------------------------------
    // 2. Cryptographically Random Congruent 26-Move Scramble (13 Stages x 2)
    // -----------------------------------------------------------------------
    function buildCongruentScramble() {
      const multChoices = [-2, -1, 1, 2];
      const moveList = new Array(TOTAL_MOVES);

      // Walk backward from exact solved state so every snapshot [0..26] is 100% congruent
      // Stage 13 (moves 24, 25): 2 random non-canceling final locking moves
      // Stage s=12..1 (project face f = s - 1): move 2*s-1 turns face f, move 2*s-2 turns a random non-canceling face
      let nextFace = -1;

      for (let i = TOTAL_MOVES - 1; i >= 0; i--) {
        const stageNum = Math.floor(i / MOVES_PER_STAGE) + 1; // 1..13
        const isStageEndMove = i % MOVES_PER_STAGE === 1;
        let fid;

        if (stageNum <= 12 && isStageEndMove) {
          const preferred = stageNum - 1;
          if (preferred !== nextFace) {
            fid = preferred;
          } else {
            fid = randomInt(12);
            while (fid === nextFace) fid = randomInt(12);
          }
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
          return {
            quat: item.quat.clone(),
            anchor: item.anchor.clone()
          };
        });
      }

      return { moveList, snaps };
    }

    function applySnapshot(snap, highlightAxis, highlightAmount) {
      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const st = snap[i];
        c.group.position.set(0, 0, 0);
        c.group.quaternion.copy(st.quat);
        const hl = highlightAxis && st.anchor.dot(highlightAxis) > DOT_SLICE ? highlightAmount : 0;
        for (let m = 0; m < c.capMeshes.length; m++) {
          c.capMeshes[m].material.emissiveIntensity = hl;
        }
      }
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

    function getStateSnapshot() {
      const snap = snapshots[currentMove] || snapshots[0];
      const physical = snap ? computePhysicalSolvedFaces(snap) : { flags: new Array(12).fill(false), count: 0 };
      // Revealed faces tracks logical gallery progress (1..12); physicalSolved tracks exact 3D face alignment
      const revealedFaces = new Array(12).fill(false);
      for (let f = 0; f < 12; f++) {
        revealedFaces[f] = stage >= 13 || (stage >= 1 && f < stage) || physical.flags[f];
      }
      const isSolved = currentMove >= TOTAL_MOVES && stage >= MAX_STAGE && !isScramblingAnim;
      const percent = isSolved ? 100 : Math.round((currentMove / TOTAL_MOVES) * 100);

      return {
        cubieCount: cubies.length,
        stage,
        maxStage: MAX_STAGE,
        moveIndex: currentMove,
        totalMoves: TOTAL_MOVES,
        solvedFaces: revealedFaces,
        physicalSolvedCount: physical.count,
        solvedCount: isSolved ? 12 : Math.min(12, Math.max(0, stage)),
        percent,
        isSolved,
        isSolving: isAutoSolving,
        isScrambling: isScramblingAnim,
        activeFaceId,
        scrambleId,
        scrambleSignature: moves.map((m) => m.faceId + ':' + m.mult).join(',')
      };
    }

    function notifyState() {
      onStateChange(getStateSnapshot());
    }

    // -----------------------------------------------------------------------
    // 3. Camera Framing, Stage Transitions & Studio Lighting
    // -----------------------------------------------------------------------
    function getFaceCameraDir(faceId) {
      const n = faceNormals[faceId];
      const { u, v } = faceFrames[faceId];
      return n
        .clone()
        .addScaledVector(u, Math.tan(THREE.MathUtils.degToRad(16)))
        .addScaledVector(v, Math.tan(THREE.MathUtils.degToRad(12)))
        .normalize();
    }

    function frameStageCamera(targetStage) {
      if (targetStage >= 1 && targetStage <= 12) {
        activeFaceId = targetStage - 1;
      } else {
        activeFaceId = 0;
      }
      if (!isDragging && !userHasManualOrbit) {
        targetCamDir.copy(getFaceCameraDir(activeFaceId));
      }
    }

    function queueNextMoveTowardTarget() {
      if (currentMove === targetMove) {
        anim = null;
        applySnapshot(snapshots[currentMove], null, 0);
        if (isAutoSolving && stage < MAX_STAGE) {
          stage = Math.min(MAX_STAGE, stage + 1);
          targetMove = stage * MOVES_PER_STAGE;
          frameStageCamera(stage);
          notifyState();
          queueNextMoveTowardTarget();
          return;
        }
        if (stage >= MAX_STAGE) {
          isAutoSolving = false;
        }
        notifyState();
        return;
      }

      const dir = targetMove > currentMove ? 1 : -1;
      const mvIdx = dir === 1 ? currentMove : currentMove - 1;
      const baseMv = moves[mvIdx];
      const angle = dir === 1 ? baseMv.angle : -baseMv.angle;
      const distance = Math.abs(targetMove - currentMove);
      const isJump = distance > MOVES_PER_STAGE;
      const isDouble = Math.abs(angle) > STEP_ANGLE * 1.4;

      let dur = prefersReduced ? 0.04 : isJump ? 0.11 : isDouble ? 0.34 : 0.26;
      if (isAutoSolving && !isJump) {
        dur = prefersReduced ? 0.04 : isDouble ? 0.30 : 0.24;
      }

      anim = {
        mode: 'move',
        fromSnap: snapshots[currentMove],
        nextMoveIdx: currentMove + dir,
        move: { faceId: baseMv.faceId, angle },
        duration: dur,
        elapsed: 0,
        pauseAfter:
          isAutoSolving &&
          currentMove + dir < TOTAL_MOVES &&
          (currentMove + dir) % MOVES_PER_STAGE === 0 &&
          !isJump &&
          !prefersReduced
            ? 0.55
            : 0,
        pauseElapsed: 0
      };
    }

    function goToStage(nextStage, opts) {
      const optionsObj = opts || {};
      if (isScramblingAnim) return;
      const clamped = clamp(Math.round(nextStage), 0, MAX_STAGE);

      if (!optionsObj.keepAuto) {
        isAutoSolving = false;
      }
      userHasManualOrbit = false;

      // If jumping more than 4 moves away, snap cleanly near destination then play final 2 mechanical turns
      const desiredMove = clamped * MOVES_PER_STAGE;
      stage = clamped;
      targetMove = desiredMove;
      frameStageCamera(clamped);

      if (prefersReduced) {
        anim = null;
        currentMove = desiredMove;
        applySnapshot(snapshots[currentMove], null, 0);
        notifyState();
        return;
      }

      const diff = desiredMove - currentMove;
      if (Math.abs(diff) > 4) {
        const jumpStart = diff > 0 ? Math.max(0, desiredMove - 2) : Math.min(TOTAL_MOVES, desiredMove + 2);
        currentMove = jumpStart;
        applySnapshot(snapshots[currentMove], null, 0);
        anim = null;
      }

      notifyState();
      if (!anim && currentMove !== targetMove) {
        queueNextMoveTowardTarget();
      }
    }

    function nextStage() {
      if (isScramblingAnim) return;
      if (stage >= MAX_STAGE) return;
      goToStage(stage + 1);
    }

    function prevStage() {
      if (isScramblingAnim) return;
      if (stage <= 0) return;
      goToStage(stage - 1);
    }

    function toggleSolve() {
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
      if (stage >= MAX_STAGE && currentMove >= TOTAL_MOVES) {
        solveAfterScramble = true;
        triggerScramble(true);
        return;
      }
      userHasManualOrbit = false;
      isAutoSolving = true;
      if (stage < MAX_STAGE && currentMove === targetMove) {
        stage = Math.min(MAX_STAGE, stage + 1);
        targetMove = stage * MOVES_PER_STAGE;
        frameStageCamera(stage);
      }
      notifyState();
      if (!anim) {
        queueNextMoveTowardTarget();
      }
    }

    function triggerScramble(animated) {
      isAutoSolving = false;
      anim = null;
      const fresh = buildCongruentScramble();
      scrambleId++;

      if (!animated || prefersReduced) {
        moves = fresh.moveList;
        snapshots = fresh.snaps;
        currentMove = 0;
        targetMove = 0;
        stage = 0;
        isScramblingAnim = false;
        activeFaceId = 0;
        userHasManualOrbit = false;
        applySnapshot(snapshots[0], null, 0);
        targetCamDir.copy(getFaceCameraDir(0));
        notifyState();
        if (solveAfterScramble) {
          solveAfterScramble = false;
          toggleSolve();
        }
        return;
      }

      // Play 6 brisk mechanical visual twists, then land cleanly on fresh congruent snapshots[0]
      isScramblingAnim = true;
      pendingTargetMoves = fresh.moveList;
      pendingTargetSnapshots = fresh.snaps;

      const startSnap = snapshots[currentMove] || fresh.snaps[TOTAL_MOVES];
      const visualTwists = [];
      let curSnap = startSnap;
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
        visualTwists.push({ fromSnap: curSnap, move: { faceId: fid, angle: ang } });
        curSnap = nextSnap;
      }

      pendingScrambleQueue = visualTwists;
      const first = pendingScrambleQueue.shift();
      anim = {
        mode: 'scramble',
        fromSnap: first.fromSnap,
        move: first.move,
        duration: 0.08,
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
            if (anim.pauseElapsed === 0 && anim.mode === 'move') {
              currentMove = anim.nextMoveIdx;
              applySnapshot(snapshots[currentMove], null, 0);
              notifyState();
            }
            anim.pauseElapsed += dt;
          } else {
            if (anim.mode === 'scramble') {
              if (pendingScrambleQueue.length > 0) {
                const nxt = pendingScrambleQueue.shift();
                anim = {
                  mode: 'scramble',
                  fromSnap: nxt.fromSnap,
                  move: nxt.move,
                  duration: 0.08,
                  elapsed: 0,
                  pauseAfter: 0,
                  pauseElapsed: 0
                };
              } else {
                moves = pendingTargetMoves;
                snapshots = pendingTargetSnapshots;
                currentMove = 0;
                targetMove = 0;
                stage = 0;
                isScramblingAnim = false;
                anim = null;
                activeFaceId = 0;
                userHasManualOrbit = false;
                applySnapshot(snapshots[0], null, 0);
                targetCamDir.copy(getFaceCameraDir(0));
                notifyState();
                if (solveAfterScramble) {
                  solveAfterScramble = false;
                  toggleSolve();
                }
              }
            } else {
              currentMove = anim.nextMoveIdx;
              applySnapshot(snapshots[currentMove], null, 0);
              anim = null;
              queueNextMoveTowardTarget();
            }
          }
        }
      }

      // Gentle float
      if (megaminxGroup && !prefersReduced) {
        megaminxGroup.position.y = Math.sin(idleTime * 1.1) * 0.025;
      }

      // Camera inertia or smooth studio tracking
      if (!isDragging) {
        if (Math.abs(dragVelX) > 0.0001 || Math.abs(dragVelY) > 0.0001) {
          orbitCameraBy(dragVelX, dragVelY);
          dragVelX *= 0.90;
          dragVelY *= 0.90;
        } else if (!userHasManualOrbit) {
          const desired = targetCamDir.clone().multiplyScalar(CAM_DIST);
          camPos.lerp(desired, 1 - Math.exp(-5.4 * dt));
          camPos.normalize().multiplyScalar(CAM_DIST);
        }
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
          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
            dragMoved = true;
            userHasManualOrbit = true;
          }
          dragStartX = e.clientX;
          dragStartY = e.clientY;
          const yaw = -dx * 0.0085;
          const pitch = dy * 0.0085;
          orbitCameraBy(yaw, pitch);
          dragVelX = yaw * 0.55;
          dragVelY = pitch * 0.55;
          return;
        }

        const face = pickFaceAt(e.clientX, e.clientY);
        if (face !== hoveredFace) {
          hoveredFace = face;
          canvas.style.cursor = face !== -1 ? 'pointer' : 'grab';
          onFaceHover(face);
        }
      });

      const endDrag = (e) => {
        if (isDragging && !dragMoved && e.type === 'pointerup') {
          const clickedFace = pickFaceAt(e.clientX, e.clientY);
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
    // 6. Initialize WebGL Scene + Fresh Random Congruent Scramble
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

      triggerScramble(false);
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
      goToStage,
      next: nextStage,
      prev: prevStage,
      solve: toggleSolve,
      scramble: () => triggerScramble(true),
      resetView: () => goToStage(0),
      setTheme
    };
  }

  global.createMegaminxEngine = createMegaminxEngine;
})(window);

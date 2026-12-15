// ===== Blender 3D GLB Loader & Model Registry (Three.js r149 compatible) =====
const Models3D = (() => {
  const CHAR_MAP = {
    me: "me",
    wadan: "wadan",
    deng: "deng",
    ji: "ji",
    yan: "yan",
    li: "li",
    grandma: "grandma",
    farmer: "farmer",
    oldfarmer: "farmer",
    pastor: "pastor",
    soup: "soup",
    bunun: "bunun",
    tao: "tao",
    keeper: "keeper",
    librarian: "librarian",
  };
  const MON_MAP = {
    statue: "statue",
    giant: "giant",
    beast: "beast",
    shadow: "shadow",
    ji: "ji",
  };
  const BLDG_MAP = {
    clock: "b_clock_tower",
    atayal: "b_atayal_house",
    temple: "b_earth_temple",
    church: "b_tribal_church",
    qilou: "b_qilou_shophouse",
    hall: "b_calendar_hall",
  };

  const CACHE = {};
  let loadPromise = null;

  const COMP_CNT = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
  const COMP_ARR = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array,
  };
  const COMP_NORM_DIV = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 };

  function readAccessor(gltf, bin, accIdx) {
    const acc = gltf.accessors[accIdx];
    const bv = gltf.bufferViews[acc.bufferView || 0];
    const itemSize = COMP_CNT[acc.type] || 1;
    const Typed = COMP_ARR[acc.componentType];
    const bpe = Typed.BYTES_PER_ELEMENT;
    const stride = bv.byteStride || itemSize * bpe;
    const start = (bv.byteOffset || 0) + (acc.byteOffset || 0);
    const out = acc.componentType === 5125 || acc.componentType === 5123 ? new Uint32Array(acc.count * itemSize) : new Float32Array(acc.count * itemSize);
    const dv = new DataView(bin);
    const normDiv = acc.normalized ? COMP_NORM_DIV[acc.componentType] || 1 : 0;

    for (let i = 0; i < acc.count; i++) {
      const base = start + i * stride;
      for (let j = 0; j < itemSize; j++) {
        const off = base + j * bpe;
        let v = 0;
        switch (acc.componentType) {
          case 5120: v = dv.getInt8(off); break;
          case 5121: v = dv.getUint8(off); break;
          case 5122: v = dv.getInt16(off, true); break;
          case 5123: v = dv.getUint16(off, true); break;
          case 5125: v = dv.getUint32(off, true); break;
          case 5126: v = dv.getFloat32(off, true); break;
        }
        if (normDiv && out instanceof Float32Array) {
          v = Math.max(-1, v / normDiv);
        }
        out[i * itemSize + j] = v;
      }
    }
    return { array: out, itemSize, count: acc.count };
  }

  function mapWrap(w) {
    if (w === 33071) return THREE.ClampToEdgeWrapping;
    if (w === 33648) return THREE.MirroredRepeatWrapping;
    return THREE.RepeatWrapping;
  }

  function decodeTexture(gltf, bin, texIdx) {
    const texDef = gltf.textures && gltf.textures[texIdx];
    if (!texDef || texDef.source == null) return Promise.resolve(null);
    const imgDef = gltf.images[texDef.source];
    if (!imgDef || imgDef.bufferView == null) return Promise.resolve(null);
    const bv = gltf.bufferViews[imgDef.bufferView];
    const bytes = new Uint8Array(bin, bv.byteOffset || 0, bv.byteLength);
    const blob = new Blob([bytes], { type: imgDef.mimeType || "image/png" });
    const url = URL.createObjectURL(blob);
    const sampler = (gltf.samplers && texDef.sampler != null && gltf.samplers[texDef.sampler]) || {};
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const tex = new THREE.Texture(img);
        tex.flipY = false;
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 4;
        tex.wrapS = mapWrap(sampler.wrapS);
        tex.wrapT = mapWrap(sampler.wrapT);
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        tex.userData.keep = 1;
        resolve(tex);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  }

  async function parseGLB(buf) {
    const dv = new DataView(buf);
    if (dv.getUint32(0, true) !== 0x46546c67 || dv.getUint32(4, true) !== 2) {
      throw new Error("Invalid GLB header");
    }
    let off = 12;
    let gltf = null;
    let bin = null;
    while (off + 8 <= buf.byteLength) {
      const len = dv.getUint32(off, true);
      const type = dv.getUint32(off + 4, true);
      const start = off + 8;
      if (type === 0x4e4f534a) {
        const txt = new TextDecoder("utf-8").decode(new Uint8Array(buf, start, len));
        gltf = JSON.parse(txt);
      } else if (type === 0x004e4942) {
        bin = buf.slice(start, start + len);
      }
      off = start + len;
    }
    if (!gltf) throw new Error("Missing glTF JSON chunk");

    // Decode all embedded textures first
    const textures = await Promise.all(
      (gltf.textures || []).map((_, idx) => decodeTexture(gltf, bin, idx))
    );

    // Build materials (MeshLambertMaterial matched to game HD-2D lighting)
    const materials = (gltf.materials || []).map((m) => {
      const pbr = m.pbrMetallicRoughness || {};
      const bcf = pbr.baseColorFactor || [1, 1, 1, 1];
      const ef = m.emissiveFactor || [0, 0, 0];
      const map = pbr.baseColorTexture ? textures[pbr.baseColorTexture.index] : null;
      const emap = m.emissiveTexture ? textures[m.emissiveTexture.index] : null;
      const alphaMode = m.alphaMode || "OPAQUE";
      const opts = {
        color: new THREE.Color().setRGB(bcf[0], bcf[1], bcf[2]),
        emissive: new THREE.Color().setRGB(ef[0], ef[1], ef[2]),
        side: m.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
      };
      if (map) opts.map = map;
      if (emap) opts.emissiveMap = emap;
      if (alphaMode === "MASK") {
        opts.alphaTest = m.alphaCutoff != null ? m.alphaCutoff : 0.45;
      } else if (alphaMode === "BLEND" || bcf[3] < 0.999) {
        opts.transparent = true;
        opts.opacity = bcf[3];
      }
      const mat = new THREE.MeshLambertMaterial(opts);
      mat.userData.keep = 1;
      return mat;
    });
    const fallbackMat = new THREE.MeshLambertMaterial({ color: 0xd8d0c4 });
    fallbackMat.userData.keep = 1;

    // Build meshes (array of THREE.Object3D groups/meshes)
    const meshBuilders = (gltf.meshes || []).map((meshDef) => {
      const prims = (meshDef.primitives || []).map((prim) => {
        const geo = new THREE.BufferGeometry();
        const attrs = prim.attributes || {};
        if (attrs.POSITION != null) {
          const d = readAccessor(gltf, bin, attrs.POSITION);
          geo.setAttribute("position", new THREE.BufferAttribute(d.array, 3));
        }
        if (attrs.NORMAL != null) {
          const d = readAccessor(gltf, bin, attrs.NORMAL);
          geo.setAttribute("normal", new THREE.BufferAttribute(d.array, 3));
        }
        if (attrs.TEXCOORD_0 != null) {
          const d = readAccessor(gltf, bin, attrs.TEXCOORD_0);
          geo.setAttribute("uv", new THREE.BufferAttribute(d.array, 2));
        }
        let hasColor = false;
        if (attrs.COLOR_0 != null) {
          const d = readAccessor(gltf, bin, attrs.COLOR_0);
          geo.setAttribute("color", new THREE.BufferAttribute(d.array, d.itemSize));
          hasColor = true;
        }
        if (prim.indices != null) {
          const idx = readAccessor(gltf, bin, prim.indices);
          geo.setIndex(new THREE.BufferAttribute(idx.array, 1));
        }
        if (attrs.NORMAL == null) geo.computeVertexNormals();
        geo.userData.keep = 1;

        let mat = prim.material != null ? materials[prim.material] : fallbackMat;
        if (hasColor && !mat.vertexColors) {
          mat = mat.clone();
          mat.vertexColors = true;
          mat.userData.keep = 1;
        }
        return { geo, mat };
      });
      return prims;
    });

    function buildNode(nodeIdx) {
      const nd = gltf.nodes[nodeIdx];
      let obj;
      if (nd.mesh != null) {
        const prims = meshBuilders[nd.mesh];
        if (prims.length === 1) {
          obj = new THREE.Mesh(prims[0].geo, prims[0].mat);
          obj.castShadow = true;
          obj.receiveShadow = true;
        } else {
          obj = new THREE.Group();
          prims.forEach((p) => {
            const m = new THREE.Mesh(p.geo, p.mat);
            m.castShadow = true;
            m.receiveShadow = true;
            obj.add(m);
          });
        }
      } else {
        obj = new THREE.Group();
      }
      obj.name = nd.name || "";
      if (nd.matrix) {
        const m4 = new THREE.Matrix4().fromArray(nd.matrix);
        m4.decompose(obj.position, obj.quaternion, obj.scale);
      } else {
        if (nd.translation) obj.position.fromArray(nd.translation);
        if (nd.rotation) obj.quaternion.fromArray(nd.rotation);
        if (nd.scale) obj.scale.fromArray(nd.scale);
      }
      if (nd.children) {
        nd.children.forEach((cIdx) => obj.add(buildNode(cIdx)));
      }
      return obj;
    }

    const root = new THREE.Group();
    const sc = (gltf.scenes && gltf.scenes[gltf.scene || 0]) || { nodes: [] };
    (sc.nodes || []).forEach((nIdx) => root.add(buildNode(nIdx)));
    return root;
  }

  function cloneTemplate(id, cloneMats) {
    const tpl = CACHE[id];
    if (!tpl) return null;
    const copy = tpl.clone(true);
    if (cloneMats) {
      copy.traverse((o) => {
        if (o.isMesh && o.material) {
          o.material = o.material.clone();
          o.material.userData.keep = 0;
        }
      });
    }
    return copy;
  }

  return {
    preload: function (base) {
      if (loadPromise) return loadPromise;
      const b = base || "";
      const ids = Array.from(
        new Set([].concat(Object.values(CHAR_MAP), Object.values(MON_MAP), Object.values(BLDG_MAP)))
      );
      loadPromise = Promise.all(
        ids.map((id) =>
          fetch(b + "assets/models/" + id + ".glb")
            .then((r) => {
              if (!r.ok) throw new Error(r.status);
              return r.arrayBuffer();
            })
            .then((buf) => parseGLB(buf))
            .then((grp) => {
              CACHE[id] = grp;
            })
            .catch((e) => {
              console.warn("3D model skip:", id, e);
            })
        )
      );
      return loadPromise;
    },
    hasChar: (id) => !!(CHAR_MAP[id] && CACHE[CHAR_MAP[id]]),
    hasMon: (id) => !!(MON_MAP[id] && CACHE[MON_MAP[id]]),
    hasBldg: (key) => !!(BLDG_MAP[key] && CACHE[BLDG_MAP[key]]),
    buildChar: function (id, targetH) {
      const root = cloneTemplate(CHAR_MAP[id], true);
      const box = new THREE.Box3().setFromObject(root);
      const bh = Math.max(0.25, box.max.y - box.min.y);
      const sc = (targetH || 1.2) / bh;
      const cx = (box.min.x + box.max.x) / 2;
      const cz = (box.min.z + box.max.z) / 2;
      root.scale.setScalar(sc);
      root.position.set(-cx * sc, -box.min.y * sc, -cz * sc);

      const wrap = new THREE.Group();
      wrap.add(root);

      const found = {};
      root.traverse((o) => {
        if (o.name) found[o.name.toLowerCase()] = o;
      });
      const legs = [found.legl, found.legr].filter(Boolean);
      const arms = [found.arml, found.armr].filter(Boolean);
      return {
        wrap,
        parts: {
          body: found.body || root,
          head: found.head || null,
          legs,
          arms,
          cape: found.cape || null,
          wings: null,
        },
        h: bh * sc,
      };
    },
    attachMon: function (parent, id) {
      const root = cloneTemplate(MON_MAP[id], false);
      if (root) parent.add(root);
      return root;
    },
    buildBldg: function (key, targetW) {
      const root = cloneTemplate(BLDG_MAP[key], false);
      if (!root) return null;
      const box = new THREE.Box3().setFromObject(root);
      const bw = Math.max(0.3, box.max.x - box.min.x);
      const sc = (targetW || 2.5) / bw;
      const cx = (box.min.x + box.max.x) / 2;
      const cz = (box.min.z + box.max.z) / 2;
      root.scale.setScalar(sc);
      root.position.set(-cx * sc, -box.min.y * sc, -cz * sc);
      const wrap = new THREE.Group();
      wrap.add(root);
      return wrap;
    },
  };
})();
window.Models3D = Models3D;

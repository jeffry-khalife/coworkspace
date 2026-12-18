import {
  Material
} from "./chunk-T3V5AU56.js";
import {
  ShaderStore
} from "./chunk-SEACPUNZ.js";
import {
  Matrix
} from "./chunk-LJXXSPUJ.js";

// node_modules/@babylonjs/core/Materials/effectFallbacks.js
var DefineDirectiveRegex = /^\s*#define\s+([A-Za-z_]\w*)/;
function ScanComments(line, start, inBlockComment) {
  const comments = [];
  let index = start;
  let blockCommentStart = inBlockComment ? start : -1;
  for (; ; ) {
    if (blockCommentStart === -1) {
      const lineComment = line.indexOf("//", index);
      const blockComment = line.indexOf("/*", index);
      if (blockComment === -1 || lineComment !== -1 && lineComment < blockComment) {
        if (lineComment !== -1) {
          comments.push(line.substring(lineComment));
        }
        return { comments, inBlockComment: false };
      }
      blockCommentStart = blockComment;
      index = blockComment + 2;
    }
    const end = line.indexOf("*/", index);
    if (end === -1) {
      comments.push(line.substring(blockCommentStart));
      return { comments, inBlockComment: true };
    }
    index = end + 2;
    comments.push(line.substring(blockCommentStart, index));
    blockCommentStart = -1;
  }
}
function RemoveDefineDirectives(defines, names) {
  const result = [];
  let inBlockComment = false;
  for (const line of defines.split("\n")) {
    const directive = DefineDirectiveRegex.exec(line);
    if (directive && names.indexOf(directive[1]) !== -1) {
      const { comments, inBlockComment: endsInBlockComment } = ScanComments(line, directive[0].length, inBlockComment);
      const kept = [];
      if (inBlockComment && (comments.length > 1 || !endsInBlockComment)) {
        kept.push("*/");
      }
      if (endsInBlockComment && (comments.length > 1 || !inBlockComment)) {
        kept.push(comments[comments.length - 1]);
      }
      inBlockComment = endsInBlockComment;
      const keptText = kept.join(" ");
      if (keptText.trim()) {
        result.push(keptText);
      }
    } else {
      inBlockComment = ScanComments(line, 0, inBlockComment).inBlockComment;
      result.push(line);
    }
  }
  return result.join("\n");
}
var EffectFallbacks = class {
  constructor() {
    this._defines = {};
    this._currentRank = 32;
    this._maxRank = -1;
    this._mesh = null;
  }
  /**
   * Removes the fallback from the bound mesh.
   */
  unBindMesh() {
    this._mesh = null;
  }
  /**
   * Adds a fallback on the specified property.
   * @param rank The rank of the fallback (Lower ranks will be fallbacked to first)
   * @param define The name of the define in the shader
   */
  addFallback(rank, define) {
    if (!this._defines[rank]) {
      if (rank < this._currentRank) {
        this._currentRank = rank;
      }
      if (rank > this._maxRank) {
        this._maxRank = rank;
      }
      this._defines[rank] = new Array();
    }
    this._defines[rank].push(define);
  }
  /**
   * Sets the mesh to use CPU skinning when needing to fallback.
   * @param rank The rank of the fallback (Lower ranks will be fallbacked to first)
   * @param mesh The mesh to use the fallbacks.
   */
  addCPUSkinningFallback(rank, mesh) {
    this._mesh = mesh;
    if (rank < this._currentRank) {
      this._currentRank = rank;
    }
    if (rank > this._maxRank) {
      this._maxRank = rank;
    }
  }
  /**
   * Checks to see if more fallbacks are still available.
   */
  get hasMoreFallbacks() {
    return this._currentRank <= this._maxRank;
  }
  /**
   * Removes the defines that should be removed when falling back.
   * @param currentDefines defines the current define statements for the shader.
   * @param effect defines the current effect we try to compile
   * @returns The resulting defines with defines of the current rank removed.
   */
  reduce(currentDefines, effect) {
    if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
      this._mesh.computeBonesUsingShaders = false;
      currentDefines = currentDefines.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0");
      effect._bonesComputationForcedToCPU = true;
      const scene = this._mesh.getScene();
      for (let index = 0; index < scene.meshes.length; index++) {
        const otherMesh = scene.meshes[index];
        if (!otherMesh.material) {
          if (!this._mesh.material && otherMesh.computeBonesUsingShaders && otherMesh.numBoneInfluencers > 0) {
            otherMesh.computeBonesUsingShaders = false;
          }
          continue;
        }
        if (!otherMesh.computeBonesUsingShaders || otherMesh.numBoneInfluencers === 0) {
          continue;
        }
        if (otherMesh.material.getEffect() === effect) {
          otherMesh.computeBonesUsingShaders = false;
        } else if (otherMesh.subMeshes) {
          for (const subMesh of otherMesh.subMeshes) {
            const subMeshEffect = subMesh.effect;
            if (subMeshEffect === effect) {
              otherMesh.computeBonesUsingShaders = false;
              break;
            }
          }
        }
      }
    } else {
      const currentFallbacks = this._defines[this._currentRank];
      if (currentFallbacks) {
        currentDefines = RemoveDefineDirectives(currentDefines, currentFallbacks);
      }
      this._currentRank++;
    }
    return currentDefines;
  }
  /**
   * The prepared sources of an effect have the preprocessor resolved with the defines they were prepared with, so a define
   * fallback only takes effect once the sources are prepared again. This prepares the sources and includes the effect
   * already loaded, with its current defines and the integer vertex inputs and index parameters it was prepared for. It
   * loads none of them again, and fails on an include it no longer has, so the preparation completes, or fails, before this returns.
   * @param effect defines the effect whose defines a fallback reduced
   * @returns false if the prepared sources already have these defines, or leave their conditionals to the driver, or the effect
   * was restored from a cached pipeline and has no sources to prepare again
   * @internal
   */
  _prepareSourcesAgain(effect) {
    const prepared = effect._preparedSources;
    if (!prepared || effect.defines === prepared.defines || !effect._rawVertexSourceCode || !effect._rawFragmentSourceCode) {
      return false;
    }
    const name = typeof effect.name === "string" ? { spectorName: effect.name } : effect.name;
    const loadedSources = { ...name, vertexSource: effect._rawVertexSourceCode, fragmentSource: effect._rawFragmentSourceCode };
    const processingContext = effect.getEngine()._getShaderProcessingContext(effect.shaderLanguage, false);
    if (processingContext && prepared.integerVertexInputs) {
      processingContext.vertexBufferKindToNumberOfComponents = { ...prepared.integerVertexInputs };
    }
    const options = {
      includesShadersStore: { ...ShaderStore.GetIncludesShadersStore(effect.shaderLanguage), ...prepared.includes },
      failOnMissingInclude: true,
      // Likewise for the index parameters each stage expanded its indexed includes with, which the caller may have changed since.
      // Any other is read from the caller's index parameters, and an effect created without any expands no copies of a range it did not record.
      recordedIndexParameters: prepared.indexParameters,
      indexParameters: effect.getIndexParameters() ?? {}
    };
    effect._isReady = false;
    effect._isShaderCodeProcessingPending = true;
    void effect._processShaderCodeAsync(null, false, processingContext, void 0, loadedSources, options).catch((error) => {
      effect._isShaderCodeProcessingPending = false;
      if (effect.isDisposed) {
        return;
      }
      effect._processCompilationErrors(error, null, true, effect.defines);
    });
    return true;
  }
};

// node_modules/@babylonjs/core/Materials/pushMaterial.js
var PushMaterial = class extends Material {
  constructor(name, scene, storeEffectOnSubMeshes = true, forceGLSL = false) {
    super(name, scene, void 0, forceGLSL);
    this._normalMatrix = new Matrix();
    this._storeEffectOnSubMeshes = storeEffectOnSubMeshes;
  }
  getEffect() {
    return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect();
  }
  isReady(mesh, useInstances) {
    if (!mesh) {
      return false;
    }
    if (!this._storeEffectOnSubMeshes) {
      return true;
    }
    if (!mesh.subMeshes || mesh.subMeshes.length === 0) {
      return true;
    }
    return this.isReadyForSubMesh(mesh, mesh.subMeshes[0], useInstances);
  }
  _isReadyForSubMesh(subMesh) {
    const defines = subMesh.materialDefines;
    if (!this.checkReadyOnEveryCall && subMesh.effect && defines) {
      if (defines._renderId === this.getScene().getRenderId()) {
        return true;
      }
    }
    return false;
  }
  /**
   * Binds the given world matrix to the active effect
   *
   * @param world the matrix to bind
   */
  bindOnlyWorldMatrix(world) {
    this._activeEffect.setMatrix("world", world);
  }
  /**
   * Binds the given normal matrix to the active effect
   *
   * @param normalMatrix the matrix to bind
   */
  bindOnlyNormalMatrix(normalMatrix) {
    this._activeEffect.setMatrix("normalMatrix", normalMatrix);
  }
  bind(world, mesh) {
    if (!mesh) {
      return;
    }
    this.bindForSubMesh(world, mesh, mesh.subMeshes[0]);
  }
  _afterBind(mesh, effect = null, subMesh) {
    super._afterBind(mesh, effect, subMesh);
    this.getScene()._cachedEffect = effect;
    if (subMesh) {
      subMesh._drawWrapper._forceRebindOnNextCall = false;
    } else {
      this._drawWrapper._forceRebindOnNextCall = false;
    }
  }
  _mustRebind(scene, effect, subMesh, visibility = 1) {
    return subMesh._drawWrapper._forceRebindOnNextCall || scene.isCachedMaterialInvalid(this, effect, visibility);
  }
  /**
   * Disposes the push material resources.
   * @param forceDisposeEffect defines whether to dispose the effect
   * @param forceDisposeTextures defines whether to dispose the textures
   * @param notBoundToMesh defines whether the material is not bound to a mesh
   */
  dispose(forceDisposeEffect, forceDisposeTextures, notBoundToMesh) {
    this._activeEffect = void 0;
    super.dispose(forceDisposeEffect, forceDisposeTextures, notBoundToMesh);
  }
};

// node_modules/@babylonjs/core/Materials/vertexPullingHelper.functions.js
var _VertexPullingMetadataCache = /* @__PURE__ */ new WeakMap();
function PrepareVertexPullingUniforms(geometry) {
  const vertexBuffers = geometry.getVertexBuffers();
  if (!vertexBuffers) {
    return null;
  }
  let metadata = _VertexPullingMetadataCache.get(geometry);
  if (!metadata) {
    metadata = /* @__PURE__ */ new Map();
    _VertexPullingMetadataCache.set(geometry, metadata);
  } else {
    let needsUpdate = false;
    for (const vb in vertexBuffers) {
      if (!metadata.has(vb)) {
        needsUpdate = true;
        break;
      }
    }
    if (!needsUpdate) {
      return metadata;
    }
  }
  for (const vb in vertexBuffers) {
    const vertexBuffer = vertexBuffers[vb];
    if (vertexBuffer) {
      const offset = vertexBuffer.byteOffset;
      const stride = vertexBuffer.byteStride;
      const type = vertexBuffer.type;
      const normalized = vertexBuffer.normalized;
      metadata.set(vb, {
        offset,
        stride,
        type,
        normalized
      });
    }
  }
  return metadata;
}
function BindVertexPullingUniforms(effect, metadata) {
  metadata.forEach((data, attribute) => {
    const uniformName = `vp_${attribute}_info`;
    effect.setFloat4(uniformName, data.offset, data.stride, data.type, data.normalized ? 1 : 0);
  });
}

export {
  EffectFallbacks,
  PushMaterial,
  PrepareVertexPullingUniforms,
  BindVertexPullingUniforms
};
//# sourceMappingURL=chunk-34NUPPAV.js.map

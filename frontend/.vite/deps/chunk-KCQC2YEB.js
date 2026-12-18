import {
  SmartArray,
  SmartArrayNoDuplicate
} from "./chunk-TYU74FDJ.js";
import {
  VertexBuffer
} from "./chunk-UMKDY5ZP.js";
import {
  Vector3
} from "./chunk-LJXXSPUJ.js";
import {
  Observable
} from "./chunk-26X2H3EY.js";

// node_modules/@babylonjs/core/PostProcesses/postProcessManager.js
var PostProcessManager = class {
  /**
   * Creates a new instance PostProcess
   * @param scene The scene that the post process is associated with.
   */
  constructor(scene) {
    this._vertexBuffers = {};
    this._activePostProcesses = [];
    this.onBeforeRenderObservable = new Observable();
    this._scene = scene;
  }
  _prepareBuffers() {
    if (this._vertexBuffers[VertexBuffer.PositionKind]) {
      return;
    }
    const vertices = [];
    vertices.push(1, 1);
    vertices.push(-1, 1);
    vertices.push(-1, -1);
    vertices.push(1, -1);
    this._vertexBuffers[VertexBuffer.PositionKind] = new VertexBuffer(this._scene.getEngine(), vertices, VertexBuffer.PositionKind, false, false, 2);
    this._buildIndexBuffer();
  }
  _buildIndexBuffer() {
    const indices = [];
    indices.push(0);
    indices.push(1);
    indices.push(2);
    indices.push(0);
    indices.push(2);
    indices.push(3);
    this._indexBuffer = this._scene.getEngine().createIndexBuffer(indices);
  }
  _getActivePostProcesses(source) {
    const activePostProcesses = this._activePostProcesses;
    activePostProcesses.length = 0;
    for (let index = 0; index < source.length; index++) {
      const postProcess = source[index];
      if (postProcess) {
        activePostProcesses.push(postProcess);
      }
    }
    return activePostProcesses;
  }
  /**
   * Rebuilds the vertex buffers of the manager.
   * @internal
   */
  _rebuild() {
    const vb = this._vertexBuffers[VertexBuffer.PositionKind];
    if (!vb) {
      return;
    }
    vb._rebuild();
    this._buildIndexBuffer();
  }
  // Methods
  /**
   * Prepares a frame to be run through a post process.
   * @param sourceTexture The input texture to the post processes. (default: null)
   * @param postProcesses An array of post processes to be run. (default: null)
   * @returns True if the post processes were able to be run.
   * @internal
   */
  _prepareFrame(sourceTexture = null, postProcesses = null) {
    const camera = this._scene.activeCamera;
    if (!camera) {
      return false;
    }
    postProcesses = postProcesses || this._getActivePostProcesses(camera._postProcesses);
    if (!postProcesses || postProcesses.length === 0 || !this._scene.postProcessesEnabled) {
      return false;
    }
    postProcesses[0].activate(camera, sourceTexture, postProcesses !== null && postProcesses !== void 0);
    return true;
  }
  /**
   * Manually render a set of post processes to a texture.
   * Please note, the frame buffer won't be unbound after the call in case you have more render to do.
   * @param postProcesses An array of post processes to be run.
   * @param targetTexture The render target wrapper to render to.
   * @param forceFullscreenViewport force gl.viewport to be full screen eg. 0,0,textureWidth,textureHeight
   * @param faceIndex defines the face to render to if a cubemap is defined as the target
   * @param lodLevel defines which lod of the texture to render to
   * @param doNotBindFrambuffer If set to true, assumes that the framebuffer has been bound previously
   * @param numPostsProcesses The number of post processes to render. Defaults to the length of the postProcesses array.
   */
  directRender(postProcesses, targetTexture = null, forceFullscreenViewport = false, faceIndex = 0, lodLevel = 0, doNotBindFrambuffer = false, numPostsProcesses = postProcesses.length) {
    this._directRender(postProcesses, targetTexture, null, false, faceIndex, void 0, forceFullscreenViewport, lodLevel, doNotBindFrambuffer, numPostsProcesses);
  }
  /** @internal */
  _directRender(postProcesses, targetTexture, output, presentToCamera, faceIndex = 0, layer, forceFullscreenViewport = false, lodLevel = 0, doNotBindFrambuffer = false, numPostsProcesses = postProcesses.length) {
    var _a;
    const engine = this._scene.getEngine();
    for (let index = 0; index < numPostsProcesses; index++) {
      if (index < postProcesses.length - 1) {
        postProcesses[index + 1].activate(this._scene.activeCamera || this._scene, targetTexture == null ? void 0 : targetTexture.texture);
      } else {
        if (presentToCamera) {
          this._scene._bindFrameBuffer(this._scene.activeCamera, postProcesses[index].isReady());
        } else if (output) {
          output._bindFrameBuffer(faceIndex, layer, forceFullscreenViewport);
        } else if (targetTexture) {
          engine.bindFramebuffer(targetTexture, faceIndex, void 0, void 0, forceFullscreenViewport, lodLevel);
        } else if (!doNotBindFrambuffer) {
          engine.restoreDefaultFramebuffer();
        }
        (_a = engine._debugInsertMarker) == null ? void 0 : _a.call(engine, `post process ${postProcesses[index].name} output`);
      }
      const pp = postProcesses[index];
      const effect = pp.apply();
      if (effect) {
        pp.onBeforeRenderObservable.notifyObservers(effect);
        this._prepareBuffers();
        engine.bindBuffers(this._vertexBuffers, this._indexBuffer, effect);
        engine.drawElementsType(0, 0, 6);
        pp.onAfterRenderObservable.notifyObservers(effect);
      }
    }
    engine.setDepthBuffer(true);
    engine.setDepthWrite(true);
  }
  /**
   * Finalize the result of the output of the postprocesses.
   * @param doNotPresent If true the result will not be displayed to the screen.
   * @param targetTexture The render target wrapper to render to.
   * @param faceIndex The index of the face to bind the target texture to.
   * @param postProcesses The array of post processes to render.
   * @param forceFullscreenViewport force gl.viewport to be full screen eg. 0,0,textureWidth,textureHeight (default: false)
   * @param layer Explicit output slice when rendering an array or volume texture.
   * @param presentToCamera Use the scene's camera bind-and-clear when pre-pass deferred it to presentation.
   * @internal
   */
  _finalizeFrame(doNotPresent, targetTexture, faceIndex, postProcesses, forceFullscreenViewport = false, layer, presentToCamera = false) {
    var _a;
    const camera = this._scene.activeCamera;
    if (!camera) {
      return;
    }
    this.onBeforeRenderObservable.notifyObservers(this);
    postProcesses = postProcesses || this._getActivePostProcesses(camera._postProcesses);
    if (postProcesses.length === 0 || !this._scene.postProcessesEnabled) {
      return;
    }
    const engine = this._scene.getEngine();
    for (let index = 0, len = postProcesses.length; index < len; index++) {
      const pp = postProcesses[index];
      if (index < len - 1) {
        pp._outputTexture = postProcesses[index + 1].activate(camera, targetTexture == null ? void 0 : targetTexture.texture);
      } else {
        if (targetTexture) {
          const output = camera.outputRenderTarget;
          if ((output == null ? void 0 : output.renderTarget) === targetTexture && faceIndex === void 0 && layer === void 0) {
            if (presentToCamera && !doNotPresent && output.getViewCount() === 1) {
              this._scene._bindFrameBuffer(camera, pp.isReady());
            } else {
              output._bindFrameBuffer(void 0, void 0, forceFullscreenViewport);
            }
          } else {
            engine.bindFramebuffer(targetTexture, faceIndex, void 0, void 0, forceFullscreenViewport, 0, layer);
          }
          pp._outputTexture = targetTexture;
        } else {
          engine.restoreDefaultFramebuffer();
          pp._outputTexture = null;
        }
        (_a = engine._debugInsertMarker) == null ? void 0 : _a.call(engine, `post process ${postProcesses[index].name} output`);
      }
      if (doNotPresent) {
        break;
      }
      const effect = pp.apply();
      if (effect) {
        pp.onBeforeRenderObservable.notifyObservers(effect);
        this._prepareBuffers();
        engine.bindBuffers(this._vertexBuffers, this._indexBuffer, effect);
        engine.drawElementsType(0, 0, 6);
        pp.onAfterRenderObservable.notifyObservers(effect);
      }
    }
    engine.setDepthBuffer(true);
    engine.setDepthWrite(true);
    engine.setAlphaMode(0);
  }
  /**
   * Disposes of the post process manager.
   */
  dispose() {
    const buffer = this._vertexBuffers[VertexBuffer.PositionKind];
    if (buffer) {
      buffer.dispose();
      this._vertexBuffers[VertexBuffer.PositionKind] = null;
    }
    if (this._indexBuffer) {
      this._scene.getEngine()._releaseBuffer(this._indexBuffer);
      this._indexBuffer = null;
    }
  }
};

// node_modules/@babylonjs/core/Rendering/renderingGroup.js
var RenderingGroup = class _RenderingGroup {
  /**
   * Set the opaque sort comparison function.
   * If null the sub meshes will be render in the order they were created
   */
  set opaqueSortCompareFn(value) {
    if (value) {
      this._opaqueSortCompareFn = value;
    } else {
      this._opaqueSortCompareFn = _RenderingGroup.PainterSortCompare;
    }
    this._renderOpaque = this._renderOpaqueSorted;
  }
  /**
   * Set the alpha test sort comparison function.
   * If null the sub meshes will be render in the order they were created
   */
  set alphaTestSortCompareFn(value) {
    if (value) {
      this._alphaTestSortCompareFn = value;
    } else {
      this._alphaTestSortCompareFn = _RenderingGroup.PainterSortCompare;
    }
    this._renderAlphaTest = this._renderAlphaTestSorted;
  }
  /**
   * Set the transparent sort comparison function.
   * If null the sub meshes will be render in the order they were created
   */
  set transparentSortCompareFn(value) {
    if (value) {
      this._transparentSortCompareFn = value;
    } else {
      this._transparentSortCompareFn = _RenderingGroup.defaultTransparentSortCompare;
    }
    this._renderTransparent = this._renderTransparentSorted;
  }
  /**
   * Creates a new rendering group.
   * @param index The rendering group index
   * @param scene
   * @param opaqueSortCompareFn The opaque sort comparison function. If null no order is applied
   * @param alphaTestSortCompareFn The alpha test sort comparison function. If null no order is applied
   * @param transparentSortCompareFn The transparent sort comparison function. If null back to front + alpha index sort is applied
   */
  constructor(index, scene, opaqueSortCompareFn = null, alphaTestSortCompareFn = null, transparentSortCompareFn = null) {
    this.index = index;
    this._opaqueSubMeshes = new SmartArray(256);
    this._transparentSubMeshes = new SmartArray(256);
    this._alphaTestSubMeshes = new SmartArray(256);
    this._depthOnlySubMeshes = new SmartArray(256);
    this._particleSystems = new SmartArray(256);
    this._spriteManagers = new SmartArray(256);
    this._releaseBit = 0;
    this._manager = null;
    this._empty = true;
    this._edgesRenderers = new SmartArrayNoDuplicate(16);
    this.disableDepthPrePass = false;
    this._scene = scene;
    const released = scene._releasedSubMeshCounts[0];
    this._releasedSubMeshCounts = [released, released, released, released, released];
    this._queues = [this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes];
    this.opaqueSortCompareFn = opaqueSortCompareFn;
    this.alphaTestSortCompareFn = alphaTestSortCompareFn;
    this.transparentSortCompareFn = transparentSortCompareFn;
  }
  /**
   * Render all the sub meshes contained in the group.
   * @param customRenderFunction Used to override the default render behaviour of the group.
   * @param renderSprites
   * @param renderParticles
   * @param activeMeshes
   * @param renderDepthOnlyMeshes
   * @param renderOpaqueMeshes
   * @param renderAlphaTestMeshes
   * @param renderTransparentMeshes
   * @param customRenderTransparentSubMeshes
   */
  render(customRenderFunction, renderSprites, renderParticles, activeMeshes, renderDepthOnlyMeshes = true, renderOpaqueMeshes = true, renderAlphaTestMeshes = true, renderTransparentMeshes = true, customRenderTransparentSubMeshes) {
    if (customRenderFunction) {
      const released = this._scene._releasedSubMeshCounts[this._releaseBit];
      const counts = this._releasedSubMeshCounts;
      if (counts[4] !== released) {
        counts[0] = counts[1] = counts[2] = counts[3] = counts[4] = released;
        _RenderingGroup._RemoveRetired(this._opaqueSubMeshes, this);
        _RenderingGroup._RemoveRetired(this._alphaTestSubMeshes, this);
        _RenderingGroup._RemoveRetired(this._transparentSubMeshes, this);
        _RenderingGroup._RemoveRetired(this._depthOnlySubMeshes, this);
      }
      customRenderFunction(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
      return;
    }
    const engine = this._scene.getEngine();
    if (renderDepthOnlyMeshes && this._depthOnlySubMeshes.length !== 0) {
      engine.setColorWrite(false);
      this._renderAlphaTest(this._depthOnlySubMeshes);
      engine.setColorWrite(true);
    }
    if (renderOpaqueMeshes && this._opaqueSubMeshes.length !== 0) {
      this._renderOpaque(this._opaqueSubMeshes);
    }
    if (renderAlphaTestMeshes && this._alphaTestSubMeshes.length !== 0) {
      this._renderAlphaTest(this._alphaTestSubMeshes);
    }
    const stencilState = engine.getStencilBuffer();
    engine.setStencilBuffer(false);
    if (renderSprites) {
      this._renderSprites();
    }
    if (renderParticles) {
      this._renderParticles(activeMeshes);
    }
    if (this.onBeforeTransparentRendering) {
      this.onBeforeTransparentRendering();
      engine._recordedDrawReferencesEpoch++;
    }
    if (renderTransparentMeshes && (customRenderTransparentSubMeshes || this._transparentSubMeshes.length !== 0 || this._scene.useOrderIndependentTransparency)) {
      engine.setStencilBuffer(stencilState);
      if (customRenderTransparentSubMeshes) {
        this._removeReleased(this._transparentSubMeshes);
        customRenderTransparentSubMeshes(this._transparentSubMeshes, this);
      } else {
        if (this._scene.useOrderIndependentTransparency) {
          this._removeReleased(this._transparentSubMeshes);
          const excludedMeshes = this._scene.depthPeelingRenderer.render(this._transparentSubMeshes);
          if (excludedMeshes.length) {
            this._renderTransparent(excludedMeshes);
          }
        } else {
          this._renderTransparent(this._transparentSubMeshes);
        }
      }
      engine.setAlphaMode(0);
    }
    engine.setStencilBuffer(false);
    if (renderOpaqueMeshes && this._edgesRenderers.length) {
      for (let edgesRendererIndex = 0; edgesRendererIndex < this._edgesRenderers.length; edgesRendererIndex++) {
        this._edgesRenderers.data[edgesRendererIndex].render();
      }
      engine.setAlphaMode(0);
    }
    engine.setStencilBuffer(stencilState);
  }
  /**
   * Renders the opaque submeshes in the order from the opaqueSortCompareFn.
   * @param subMeshes The submeshes to render
   */
  _renderOpaqueSorted(subMeshes) {
    _RenderingGroup._RenderSorted(subMeshes, this._opaqueSortCompareFn, this._scene.activeCamera, false, this.disableDepthPrePass, this);
  }
  /**
   * Renders the opaque submeshes in the order from the alphatestSortCompareFn.
   * @param subMeshes The submeshes to render
   */
  _renderAlphaTestSorted(subMeshes) {
    _RenderingGroup._RenderSorted(subMeshes, this._alphaTestSortCompareFn, this._scene.activeCamera, false, this.disableDepthPrePass, this);
  }
  /**
   * Renders the opaque submeshes in the order from the transparentSortCompareFn.
   * @param subMeshes The submeshes to render
   */
  _renderTransparentSorted(subMeshes) {
    _RenderingGroup._RenderSorted(subMeshes, this._transparentSortCompareFn, this._scene.activeCamera, true, this.disableDepthPrePass, this);
  }
  /**
   * Renders the submeshes in a specified order.
   * @param subMeshes The submeshes to sort before render
   * @param sortCompareFn The comparison function use to sort
   * @param camera The camera position use to preprocess the submeshes to help sorting
   * @param transparent Specifies to activate blending if true
   * @param disableDepthPrePass Specifies to disable depth pre-pass if true (default: false)
   * @param group The rendering group of the queue
   */
  static _RenderSorted(subMeshes, sortCompareFn, camera, transparent, disableDepthPrePass, group) {
    let subIndex = 0;
    let subMesh;
    const useAlphaIndex = transparent || sortCompareFn === _RenderingGroup.defaultTransparentSortCompare;
    if (useAlphaIndex || sortCompareFn === _RenderingGroup.frontToBackSortCompare || sortCompareFn === _RenderingGroup.backToFrontSortCompare) {
      const cameraPosition = camera ? camera.globalPosition : _RenderingGroup._ZeroVector;
      for (; subIndex < subMeshes.length; subIndex++) {
        subMesh = subMeshes.data[subIndex];
        if (useAlphaIndex) {
          subMesh._alphaIndex = subMesh.getMesh().alphaIndex;
        }
        const boundingInfo = subMesh.getBoundingInfo();
        if (boundingInfo) {
          subMesh._distanceToCamera = Vector3.Distance(boundingInfo.boundingSphere.centerWorld, cameraPosition);
        } else if (!subMesh._isDisposed || !subMesh._isRetired()) {
          const world = subMesh.getMesh().getWorldMatrix().m;
          const x = world[12] - cameraPosition.x;
          const y = world[13] - cameraPosition.y;
          const z = world[14] - cameraPosition.z;
          subMesh._distanceToCamera = Math.sqrt(x * x + y * y + z * z);
        }
      }
      if (subMeshes.length === 0) {
        return;
      }
    }
    if (sortCompareFn !== _RenderingGroup.PainterSortCompare && sortCompareFn !== _RenderingGroup.defaultTransparentSortCompare && sortCompareFn !== _RenderingGroup.frontToBackSortCompare && sortCompareFn !== _RenderingGroup.backToFrontSortCompare && sortCompareFn && group) {
      group._removeReleased(subMeshes);
      if (subMeshes.length === 0) {
        return;
      }
    }
    const sortedArray = subMeshes.length === subMeshes.data.length ? subMeshes.data : subMeshes.data.slice(0, subMeshes.length);
    if (sortCompareFn) {
      sortedArray.sort(sortCompareFn);
    }
    const scene = sortedArray[0].getMesh().getScene();
    let hasRetired = false;
    for (subIndex = 0; subIndex < sortedArray.length; subIndex++) {
      subMesh = sortedArray[subIndex];
      if (subMesh._isDisposed && subMesh._isRetired()) {
        hasRetired = true;
        continue;
      }
      if (scene._activeMeshesFrozenButKeepClipping && !subMesh.isInFrustum(scene._frustumPlanes)) {
        continue;
      }
      if (transparent) {
        const material = subMesh.getMaterial();
        if (material && material.needDepthPrePass && !disableDepthPrePass) {
          const engine = material.getScene().getEngine();
          engine.setColorWrite(false);
          engine.setAlphaMode(0);
          subMesh.render(false);
          engine.setColorWrite(true);
        }
      }
      subMesh.render(transparent);
    }
    if (hasRetired) {
      _RenderingGroup._RemoveRetired(subMeshes, group);
    }
  }
  // Before a comparer of the application sorts a queue: the entries released by their mesh since the queue was last checked leave it, so
  // the comparer is given live submeshes only. Each queue of the group has its own count and is read at its own turn, and only if a
  // dispatched submesh of the scene was released since. A list that is not a queue of the group (the one depth peeling excludes, built
  // again for each render) has no count: it is read each time.
  _removeReleased(subMeshes) {
    const queue = subMeshes === this._opaqueSubMeshes ? 0 : subMeshes === this._alphaTestSubMeshes ? 1 : subMeshes === this._transparentSubMeshes ? 2 : subMeshes === this._depthOnlySubMeshes ? 3 : -1;
    const released = this._scene._releasedSubMeshCounts[this._releaseBit];
    if (queue === -1) {
      _RenderingGroup._RemoveRetired(subMeshes);
    } else if (this._releasedSubMeshCounts[queue] !== released) {
      this._releasedSubMeshCounts[queue] = released;
      _RenderingGroup._RemoveRetired(subMeshes, this);
    }
  }
  /**
   * @internal
   * Sets the rendering manager of the group, and its bit (RenderingManager._releaseBit)
   * @param manager the manager
   */
  _setManager(manager) {
    this._manager = manager;
    this._releaseBit = manager._releaseBit;
    this._releasedEntriesRemoved();
  }
  /**
   * @internal
   * The queues hold no released entry now (see RenderingManager._endReplacement and _claimQueues)
   */
  _releasedEntriesRemoved() {
    const counts = this._releasedSubMeshCounts;
    counts[0] = counts[1] = counts[2] = counts[3] = counts[4] = this._scene._releasedSubMeshCounts[this._releaseBit];
  }
  /**
   * @internal
   * Retired entries leave the queue in one stable pass. The manager of a group whose queues are refreshed after releases (frozen) is told
   * of each one (see RenderingManager._recordReleased).
   * @param subMeshes the queue
   * @param group the group of the queue
   */
  static _RemoveRetired(subMeshes, group) {
    var _a;
    const data = subMeshes.data;
    const length = subMeshes.length;
    const manager = ((_a = group == null ? void 0 : group._manager) == null ? void 0 : _a._refreshesReleases) ? group._manager : null;
    let write = 0;
    for (let read = 0; read < length; read++) {
      const subMesh = data[read];
      if (subMesh._isDisposed && subMesh._isRetired()) {
        manager == null ? void 0 : manager._recordReleased(subMesh);
      } else {
        data[write++] = subMesh;
      }
    }
    subMeshes.length = write;
  }
  /**
   * Build in function which can be applied to ensure meshes of a special queue (opaque, alpha test, transparent)
   * are rendered back to front if in the same alpha index.
   *
   * @param a The first submesh
   * @param b The second submesh
   * @returns The result of the comparison
   */
  // eslint-disable-next-line @typescript-eslint/naming-convention
  static defaultTransparentSortCompare(a, b) {
    if (a._alphaIndex > b._alphaIndex) {
      return 1;
    }
    if (a._alphaIndex < b._alphaIndex) {
      return -1;
    }
    return _RenderingGroup.backToFrontSortCompare(a, b);
  }
  /**
   * Build in function which can be applied to ensure meshes of a special queue (opaque, alpha test, transparent)
   * are rendered back to front.
   *
   * @param a The first submesh
   * @param b The second submesh
   * @returns The result of the comparison
   */
  // eslint-disable-next-line @typescript-eslint/naming-convention
  static backToFrontSortCompare(a, b) {
    if (a._distanceToCamera < b._distanceToCamera) {
      return 1;
    }
    if (a._distanceToCamera > b._distanceToCamera) {
      return -1;
    }
    return 0;
  }
  /**
   * Build in function which can be applied to ensure meshes of a special queue (opaque, alpha test, transparent)
   * are rendered front to back (prevent overdraw).
   *
   * @param a The first submesh
   * @param b The second submesh
   * @returns The result of the comparison
   */
  // eslint-disable-next-line @typescript-eslint/naming-convention
  static frontToBackSortCompare(a, b) {
    if (a._distanceToCamera < b._distanceToCamera) {
      return -1;
    }
    if (a._distanceToCamera > b._distanceToCamera) {
      return 1;
    }
    return 0;
  }
  /**
   * Build in function which can be applied to ensure meshes of a special queue (opaque, alpha test, transparent)
   * are grouped by material then geometry.
   *
   * @param a The first submesh
   * @param b The second submesh
   * @returns The result of the comparison
   */
  static PainterSortCompare(a, b) {
    const meshA = a.getMesh();
    const meshB = b.getMesh();
    if (meshA.material && meshB.material) {
      return meshA.material.uniqueId - meshB.material.uniqueId;
    }
    return meshA.uniqueId - meshB.uniqueId;
  }
  /**
   * Resets the different lists of submeshes to prepare a new frame.
   */
  prepare() {
    this._opaqueSubMeshes.reset();
    this._transparentSubMeshes.reset();
    this._alphaTestSubMeshes.reset();
    this._depthOnlySubMeshes.reset();
    this._particleSystems.reset();
    this.prepareSprites();
    this._edgesRenderers.reset();
    this._empty = true;
    const counts = this._releasedSubMeshCounts;
    counts[0] = counts[1] = counts[2] = counts[3] = counts[4] = this._scene._releasedSubMeshCounts[this._releaseBit];
  }
  /**
   * @internal
   * After a refresh of frozen queues: a group is empty, as after an evaluation, when it has nothing to draw (it does not clear then). Its
   * sprites count: with maintainStateBetweenFrames, they stay dispatched and are not dispatched again.
   */
  _updateEmpty() {
    this._empty = this._opaqueSubMeshes.length === 0 && this._alphaTestSubMeshes.length === 0 && this._transparentSubMeshes.length === 0 && this._depthOnlySubMeshes.length === 0 && this._particleSystems.length === 0 && this._spriteManagers.length === 0;
  }
  /**
   * Resets the different lists of sprites to prepare a new frame.
   */
  prepareSprites() {
    this._spriteManagers.reset();
    this._updateEmpty();
  }
  dispose() {
    this._opaqueSubMeshes.dispose();
    this._transparentSubMeshes.dispose();
    this._alphaTestSubMeshes.dispose();
    this._depthOnlySubMeshes.dispose();
    this._particleSystems.dispose();
    this._spriteManagers.dispose();
    this._edgesRenderers.dispose();
  }
  /**
   * Inserts the submesh in its correct queue depending on its material.
   * @param subMesh The submesh to dispatch
   * @param [mesh] Optional reference to the submeshes's mesh. Provide if you have an exiting reference to improve performance.
   * @param [material] Optional reference to the submeshes's material. Provide if you have an exiting reference to improve performance.
   */
  dispatch(subMesh, mesh, material) {
    if (mesh === void 0) {
      mesh = subMesh.getMesh();
    }
    if (material === void 0) {
      material = subMesh.getMaterial();
    }
    if (material === null || material === void 0) {
      return;
    }
    if (material.needAlphaBlendingForMesh(mesh)) {
      this._transparentSubMeshes.push(subMesh);
    } else if (material.needAlphaTestingForMesh(mesh)) {
      if (material.needDepthPrePass && !this.disableDepthPrePass) {
        this._depthOnlySubMeshes.push(subMesh);
      }
      this._alphaTestSubMeshes.push(subMesh);
    } else {
      if (material.needDepthPrePass && !this.disableDepthPrePass) {
        this._depthOnlySubMeshes.push(subMesh);
      }
      this._opaqueSubMeshes.push(subMesh);
    }
    mesh._renderingGroup = this;
    if (mesh._edgesRenderer && mesh.isEnabled() && mesh.isVisible && mesh._edgesRenderer.isEnabled) {
      this._edgesRenderers.pushNoDuplicate(mesh._edgesRenderer);
    }
    this._empty = false;
  }
  dispatchSprites(spriteManager) {
    this._spriteManagers.push(spriteManager);
    this._empty = false;
  }
  dispatchParticles(particleSystem) {
    this._particleSystems.push(particleSystem);
    this._empty = false;
  }
  _renderParticles(activeMeshes) {
    if (this._particleSystems.length === 0) {
      return;
    }
    const activeCamera = this._scene.activeCamera;
    this._notifySceneObservers(this._scene.onBeforeParticlesRenderingObservable);
    let rendered = false;
    for (let particleIndex = 0; particleIndex < this._particleSystems.length; particleIndex++) {
      const particleSystem = this._particleSystems.data[particleIndex];
      if ((activeCamera && activeCamera.layerMask & particleSystem.layerMask) === 0) {
        continue;
      }
      const emitter = particleSystem.emitter;
      if (!emitter.position || !activeMeshes || activeMeshes.indexOf(emitter) !== -1) {
        this._scene._activeParticles.addCount(particleSystem.render(), false);
        rendered = true;
      }
    }
    if (rendered) {
      this._scene.getEngine()._recordedDrawReferencesEpoch++;
    }
    this._notifySceneObservers(this._scene.onAfterParticlesRenderingObservable);
  }
  _renderSprites() {
    if (!this._scene.spritesEnabled || this._spriteManagers.length === 0) {
      return;
    }
    const activeCamera = this._scene.activeCamera;
    this._notifySceneObservers(this._scene.onBeforeSpritesRenderingObservable);
    let rendered = false;
    for (let id = 0; id < this._spriteManagers.length; id++) {
      const spriteManager = this._spriteManagers.data[id];
      if ((activeCamera && activeCamera.layerMask & spriteManager.layerMask) !== 0) {
        spriteManager.render();
        rendered = true;
      }
    }
    if (rendered) {
      this._scene.getEngine()._recordedDrawReferencesEpoch++;
    }
    this._notifySceneObservers(this._scene.onAfterSpritesRenderingObservable);
  }
  // the observers of the scene around the sprites and the particles of a group are code of the user between the draws of the frame:
  // they can change any material in place, so no reference kept before them stands for the draws after them (see
  // Material._getRecordedDrawReference)
  _notifySceneObservers(observable) {
    if (observable.hasObservers()) {
      observable.notifyObservers(this._scene);
      this._scene.getEngine()._recordedDrawReferencesEpoch++;
    }
  }
};
RenderingGroup._ZeroVector = Vector3.Zero();

// node_modules/@babylonjs/core/Rendering/renderingManager.js
var RenderingGroupInfo = class {
};
var RenderingManager = class _RenderingManager {
  /**
   * Specifies to disable depth pre-pass if true (default: false)
   */
  get disableDepthPrePass() {
    return this._disableDepthPrePass;
  }
  set disableDepthPrePass(value) {
    this._disableDepthPrePass = value;
    for (const group of this._renderingGroups) {
      group.disableDepthPrePass = value;
    }
  }
  /**
   * Gets or sets a boolean indicating that the manager will not reset between frames.
   * This means that if a mesh becomes invisible or transparent it will not be visible until this boolean is set to false again.
   * By default, the rendering manager will dispatch all active meshes per frame (moving them to the transparent, opaque or alpha testing lists).
   * By turning this property on, you will accelerate the rendering by keeping all these lists unchanged between frames.
   */
  get maintainStateBetweenFrames() {
    return this._maintainStateBetweenFrames;
  }
  set maintainStateBetweenFrames(value) {
    if (value === this._maintainStateBetweenFrames) {
      return;
    }
    this._maintainStateBetweenFrames = value;
    if (!this._maintainStateBetweenFrames) {
      this.restoreDispachedFlags();
    } else {
      this._claimQueues();
    }
  }
  /**
   * Restore wasDispatched flags on the lists of elements to render.
   */
  restoreDispachedFlags() {
    for (const mesh of this._scene.meshes) {
      if (mesh.subMeshes) {
        for (const subMesh of mesh.subMeshes) {
          subMesh._wasDispatched = false;
        }
      }
    }
    if (this._scene.spriteManagers) {
      for (const spriteManager of this._scene.spriteManagers) {
        spriteManager._wasDispatched = false;
      }
    }
    for (const particleSystem of this._scene.particleSystems) {
      particleSystem._wasDispatched = false;
    }
  }
  /**
   * Instantiates a new rendering group for a particular scene
   * @param scene Defines the scene the groups belongs to
   */
  constructor(scene) {
    this._useSceneAutoClearSetup = false;
    this._disableDepthPrePass = false;
    this._renderingGroups = new Array();
    this._autoClearDepthStencil = {};
    this._customOpaqueSortCompareFn = {};
    this._customAlphaTestSortCompareFn = {};
    this._customTransparentSortCompareFn = {};
    this._renderingGroupInfo = new RenderingGroupInfo();
    this._maintainStateBetweenFrames = false;
    this._frozen = null;
    this._recorded = [];
    this._recordedCount = 0;
    this._batchKey = -2 - _RenderingManager._BatchKeys++;
    this._dispatchRank = 0;
    this._dispatchRanks = null;
    this._recordsEvaluation = false;
    this._refreshing = false;
    this._replacedMeshes = [];
    this._dispatchOrder = [];
    this._dispatchSources = [];
    this._refreshesReleases = false;
    this._scene = scene;
    this._releaseBit = scene._nextReleaseBit;
    this._releaseMask = 1 << this._releaseBit;
    scene._nextReleaseBit = (scene._nextReleaseBit + 1) % 31;
    scene._releaseBitsShared || (scene._releaseBitsShared = scene._nextReleaseBit === 0);
    for (let i = _RenderingManager.MIN_RENDERINGGROUPS; i < _RenderingManager.MAX_RENDERINGGROUPS; i++) {
      this._autoClearDepthStencil[i] = { autoClear: true, depth: true, stencil: true };
    }
  }
  /**
   * @returns the list of rendering groups managed by the manager.
   */
  get renderingGroups() {
    return this._renderingGroups;
  }
  /**
   * @returns the rendering group with the specified id.
   * @param id the id of the rendering group (0 by default)
   */
  getRenderingGroup(id) {
    const renderingGroupId = id || 0;
    this._prepareRenderingGroup(renderingGroupId);
    return this._renderingGroups[renderingGroupId];
  }
  _clearDepthStencilBuffer(depth = true, stencil = true) {
    if (this._depthStencilBufferAlreadyCleaned) {
      return;
    }
    this._scene.getEngine()._clearBetweenRenderingGroups(depth, stencil);
    this._depthStencilBufferAlreadyCleaned = true;
  }
  // the observers of a rendering group are code of the user between the draws of the frame: they can change any material in place,
  // so no reference kept before them stands for the draws after them (see Material._getRecordedDrawReference)
  _notifyRenderingGroupObservers(observable, info, renderingGroupMask) {
    if (observable.hasObservers()) {
      observable.notifyObservers(info, renderingGroupMask);
      this._scene.getEngine()._recordedDrawReferencesEpoch++;
    }
  }
  /**
   * Renders the entire managed groups. This is used by the scene or the different render targets.
   * @internal
   */
  render(customRenderFunction, activeMeshes, renderParticles, renderSprites, renderDepthOnlyMeshes = true, renderOpaqueMeshes = true, renderAlphaTestMeshes = true, renderTransparentMeshes = true, customRenderTransparentSubMeshes, spriteManagers) {
    if (this._refreshing) {
      return;
    }
    const info = this._renderingGroupInfo;
    info.scene = this._scene;
    info.camera = this._scene.activeCamera;
    info.renderingManager = this;
    const spriteManagersToRender = spriteManagers ?? this._scene.spriteManagers;
    if (spriteManagersToRender && renderSprites) {
      for (let index = 0; index < spriteManagersToRender.length; index++) {
        const manager = spriteManagersToRender[index];
        this.dispatchSprites(manager);
      }
    }
    const engine = this._scene.getEngine();
    if (engine.snapshotRendering && engine.snapshotRenderingMode === 1) {
      engine._issueRenderingGroupClearsAgain();
    }
    engine._beginRenderingGroups();
    for (let index = _RenderingManager.MIN_RENDERINGGROUPS; index < _RenderingManager.MAX_RENDERINGGROUPS; index++) {
      this._depthStencilBufferAlreadyCleaned = index === _RenderingManager.MIN_RENDERINGGROUPS;
      const renderingGroup = this._renderingGroups[index];
      if (!renderingGroup || renderingGroup._empty) {
        continue;
      }
      const renderingGroupMask = 1 << index;
      info.renderingGroupId = index;
      this._notifyRenderingGroupObservers(this._scene.onBeforeRenderingGroupObservable, info, renderingGroupMask);
      if (_RenderingManager.AUTOCLEAR) {
        const autoClear = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(index) : this._autoClearDepthStencil[index];
        if (autoClear && autoClear.autoClear) {
          this._clearDepthStencilBuffer(autoClear.depth, autoClear.stencil);
        }
      }
      for (const step of this._scene._beforeRenderingGroupDrawStage) {
        step.action(index);
      }
      renderingGroup.render(customRenderFunction, renderSprites, renderParticles, activeMeshes, renderDepthOnlyMeshes, renderOpaqueMeshes, renderAlphaTestMeshes, renderTransparentMeshes, customRenderTransparentSubMeshes);
      for (const step of this._scene._afterRenderingGroupDrawStage) {
        step.action(index);
      }
      this._notifyRenderingGroupObservers(this._scene.onAfterRenderingGroupObservable, info, renderingGroupMask);
    }
    engine._endRenderingGroups();
  }
  /**
   * Resets the different information of the group to prepare a new frame
   * @internal
   */
  reset() {
    if (this.maintainStateBetweenFrames) {
      return;
    }
    for (let index = _RenderingManager.MIN_RENDERINGGROUPS; index < _RenderingManager.MAX_RENDERINGGROUPS; index++) {
      const renderingGroup = this._renderingGroups[index];
      if (renderingGroup) {
        renderingGroup.prepare();
      }
    }
  }
  /**
   * Resets the sprites information of the group to prepare a new frame
   * @internal
   */
  resetSprites() {
    if (this.maintainStateBetweenFrames) {
      return;
    }
    for (let index = _RenderingManager.MIN_RENDERINGGROUPS; index < _RenderingManager.MAX_RENDERINGGROUPS; index++) {
      const renderingGroup = this._renderingGroups[index];
      if (renderingGroup) {
        renderingGroup.prepareSprites();
      }
    }
  }
  /**
   * Dispose and release the group and its associated resources.
   * @internal
   */
  dispose() {
    this._releaseFrozenQueues();
    this.freeRenderingGroups();
    this._renderingGroups.length = 0;
    this._renderingGroupInfo = null;
  }
  /**
   * Clear the info related to rendering groups preventing retention points during dispose.
   */
  freeRenderingGroups() {
    for (let index = _RenderingManager.MIN_RENDERINGGROUPS; index < _RenderingManager.MAX_RENDERINGGROUPS; index++) {
      const renderingGroup = this._renderingGroups[index];
      if (renderingGroup) {
        renderingGroup.dispose();
      }
    }
  }
  _prepareRenderingGroup(renderingGroupId) {
    if (this._renderingGroups[renderingGroupId] === void 0) {
      this._renderingGroups[renderingGroupId] = new RenderingGroup(renderingGroupId, this._scene, this._customOpaqueSortCompareFn[renderingGroupId], this._customAlphaTestSortCompareFn[renderingGroupId], this._customTransparentSortCompareFn[renderingGroupId]);
      this._renderingGroups[renderingGroupId].disableDepthPrePass = this._disableDepthPrePass;
      this._renderingGroups[renderingGroupId]._setManager(this);
    }
  }
  /**
   * Add a sprite manager to the rendering manager in order to render it this frame.
   * @param spriteManager Define the sprite manager to render
   */
  dispatchSprites(spriteManager) {
    if (this.maintainStateBetweenFrames && spriteManager._wasDispatched) {
      return;
    }
    spriteManager._wasDispatched = true;
    this.getRenderingGroup(spriteManager.renderingGroupId).dispatchSprites(spriteManager);
  }
  /**
   * Add a particle system to the rendering manager in order to render it this frame.
   * @param particleSystem Define the particle system to render
   */
  dispatchParticles(particleSystem) {
    if (this.maintainStateBetweenFrames && particleSystem._wasDispatched) {
      return;
    }
    particleSystem._wasDispatched = true;
    this.getRenderingGroup(particleSystem.renderingGroupId).dispatchParticles(particleSystem);
  }
  /**
   * Add a submesh to the manager in order to render it this frame
   * @param subMesh The submesh to dispatch
   * @param mesh Optional reference to the submeshes's mesh. Provide if you have an exiting reference to improve performance.
   * @param material Optional reference to the submeshes's material. Provide if you have an exiting reference to improve performance.
   */
  dispatch(subMesh, mesh, material) {
    if (mesh === void 0) {
      mesh = subMesh.getMesh();
    }
    if (this._recordsEvaluation) {
      (this._dispatchRanks ?? (this._dispatchRanks = /* @__PURE__ */ new WeakMap())).set(subMesh, this._dispatchRank++);
    }
    if (this.maintainStateBetweenFrames && subMesh._wasDispatched) {
      return;
    }
    subMesh._wasDispatched = true;
    subMesh._queuedMask |= this._releaseMask;
    this.getRenderingGroup(mesh.renderingGroupId).dispatch(subMesh, mesh, material);
  }
  /**
   * @internal
   * The queues are kept from now on (frozen, maintainStateBetweenFrames): the bit of the manager stays only on the submeshes they hold, so the
   * release of a submesh they no longer hold moves no count of it (SubMesh._queuedMask). A bit two managers share is not cleared. An entry
   * released since it was queued leaves its queue first (its mesh waits for the next refresh of frozen queues): the queues hold no released
   * entry when their count is consumed. While a refresh merges into the queues (code of the application run by its readiness check), the
   * claim waits for the end of the refresh: no entry moves under the merge (see _endReplacement).
   */
  _claimQueues() {
    if (this._refreshing) {
      this._frozen.claimDeferred = true;
      return;
    }
    const mask = this._releaseMask;
    if (!this._scene._releaseBitsShared) {
      const meshes = this._scene.meshes;
      for (let index = 0; index < meshes.length; index++) {
        const subMeshes = meshes[index].subMeshes;
        for (let subIndex = 0; subMeshes && subIndex < subMeshes.length; subIndex++) {
          subMeshes[subIndex]._queuedMask &= ~mask;
        }
      }
    }
    for (let index = _RenderingManager.MIN_RENDERINGGROUPS; index < _RenderingManager.MAX_RENDERINGGROUPS; index++) {
      const group = this._renderingGroups[index];
      if (group) {
        for (const queue of group._queues) {
          const data = queue.data;
          let write = 0;
          for (let read = 0; read < queue.length; read++) {
            const subMesh = data[read];
            if (subMesh._isDisposed && subMesh._isRetired()) {
              if (this._refreshesReleases) {
                this._recordReleased(subMesh);
              }
              continue;
            }
            subMesh._queuedMask |= mask;
            data[write++] = subMesh;
          }
          queue.length = write;
        }
        group._releasedEntriesRemoved();
      }
    }
  }
  /**
   * @internal
   * The owner of the queues froze them (frozen active meshes): from now on it refreshes them after releases instead of filling them again.
   * Records the frozen evaluation: its sources (the active meshes, in their order) and the mesh each one dispatched the submeshes of (itself, a
   * level of detail, the mesh a custom selector chose, a mirrored instance itself). The entries of a mesh have the place of its first source in
   * the queues, as in an evaluation. Then claims the queues (see _claimQueues).
   * The mesh of a source is the one the evaluation recorded when it activated the source (see _recordRendered), whatever camera it selected
   * it with; the source itself if the evaluation recorded nothing.
   * @param activeMeshes the active meshes of the evaluation
   */
  _freezeQueues(activeMeshes) {
    const frozen = this._frozen ?? (this._frozen = {
      sources: [],
      rendered: [],
      next: [],
      first: /* @__PURE__ */ new Map(),
      replaced: /* @__PURE__ */ new Set(),
      evaluated: /* @__PURE__ */ new Set(),
      searched: 0,
      claimedSubMeshes: /* @__PURE__ */ new Map(),
      changed: false,
      claimDeferred: false,
      lengths: [],
      added: [],
      kept: [],
      edgeGroups: /* @__PURE__ */ new Map(),
      edgeMasks: [],
      ready: [],
      rejected: [],
      partial: /* @__PURE__ */ new Set(),
      incomplete: null,
      batchMeshes: [],
      batchStorages: [],
      batchInstances: [],
      batchSelf: [],
      batchCaches: [],
      batchIndex: /* @__PURE__ */ new Map(),
      sharedEdgeOwners: [],
      sharedEdgeRenderers: [],
      sharedEdgeSources: [],
      sharedEdgeIndex: /* @__PURE__ */ new Map(),
      stagedEdgeMatrixStacks: [],
      stagedEdgeDepth: 0,
      drawStateGeneration: 0,
      clearSavedOnUnwind: false,
      savedTokenDepth: 0,
      savedTokenBatchStarts: [],
      savedTokenEdgeStarts: [],
      savedTokenEdgeMatrixStarts: [],
      savedBatchCount: 0,
      savedBatchMeshes: [],
      savedBatchStorages: [],
      savedBatchOnlyForInstances: [],
      savedBatchDefaultRenderIds: [],
      savedBatchHadVisible: [],
      savedBatchCaches: [],
      savedBatchPrevious: [],
      savedEdgeCount: 0,
      savedEdgeMatrixCount: 0,
      savedEdgeRenderers: [],
      savedEdgeLengths: [],
      savedEdgeMatrices: []
    });
    const recorded = this._recordedCount === activeMeshes.length ? this._recorded : null;
    this._recordedCount = 0;
    this._clearFrozenState();
    this._refreshesReleases = true;
    this._recordsEvaluation = true;
    const { sources, rendered, next, first, ready, rejected } = frozen;
    const length = activeMeshes.length;
    sources.length = rendered.length = next.length = ready.length = rejected.length = length;
    for (let index = length - 1; index >= 0; index--) {
      const source = activeMeshes.data[index];
      const mesh = source.isAnInstance && source._internalAbstractMeshDataInfo._actAsRegularMesh ? source : (recorded == null ? void 0 : recorded[index]) ?? source;
      sources[index] = source;
      rendered[index] = mesh;
      ready[index] = rejected[index] = false;
      next[index] = first.get(mesh) ?? -1;
      first.set(mesh, index);
    }
    this._recorded.length = 0;
    this._claimQueues();
    frozen.searched = this._scene._releasedSubMeshCounts[this._releaseBit];
  }
  /**
   * @internal
   * The evaluation that records itself (_recordsEvaluation) activated the mesh at this index of its active meshes, and draws the given mesh
   * for it: itself, a level of detail, the mesh a custom selector chose (see _freezeQueues)
   * @param mesh the mesh drawn
   * @param index the index of the activated mesh in the active meshes
   */
  _recordRendered(mesh, index) {
    this._recorded[index] = mesh;
    this._recordedCount = index + 1;
  }
  /**
   * @internal
   * The owner of the queues fills them again from now on (also called when an initial freeze fails: drops any staged recording state)
   */
  _unfreezeQueues() {
    this._clearFrozenState();
    this._recorded.length = this._recordedCount = 0;
    this._dispatchRanks = null;
    this._dispatchRank = 0;
  }
  /**
   * @internal
   * Calls the callback once for each unique rendered mesh captured by the frozen evaluation.
   * @param callback receives each unique rendered mesh
   */
  _forEachFrozenRenderedMesh(callback) {
    const frozen = this._frozen;
    if (!frozen) {
      return;
    }
    for (const mesh of frozen.first.keys()) {
      callback(mesh);
    }
  }
  _clearFrozenState() {
    this._refreshesReleases = false;
    this._recordsEvaluation = false;
    this._refreshing = false;
    this._replacedMeshes.length = 0;
    this._dispatchOrder.length = this._dispatchSources.length = 0;
    const frozen = this._frozen;
    if (frozen) {
      frozen.drawStateGeneration++;
      frozen.sources.length = frozen.rendered.length = frozen.next.length = frozen.added.length = frozen.kept.length = 0;
      frozen.ready.length = frozen.rejected.length = frozen.edgeMasks.length = 0;
      frozen.first.clear();
      frozen.replaced.clear();
      frozen.evaluated.clear();
      frozen.claimedSubMeshes.clear();
      frozen.edgeGroups.clear();
      frozen.partial.clear();
      for (let i = 0; i < frozen.stagedEdgeMatrixStacks.length; i++) {
        frozen.stagedEdgeMatrixStacks[i].length = 0;
      }
      frozen.stagedEdgeDepth = 0;
      frozen.incomplete = null;
      this._releaseFrozenBatches();
      this._releaseFrozenSharedEdges();
      if (frozen.savedTokenDepth > 0) {
        frozen.clearSavedOnUnwind = true;
      } else {
        this._resetSavedDrawState();
      }
      frozen.changed = false;
      if (frozen.claimDeferred) {
        frozen.claimDeferred = false;
        this._claimQueues();
      }
    }
  }
  _resetSavedDrawState() {
    const frozen = this._frozen;
    frozen.clearSavedOnUnwind = false;
    frozen.savedTokenBatchStarts.length = frozen.savedTokenEdgeStarts.length = frozen.savedTokenEdgeMatrixStarts.length = 0;
    frozen.savedBatchMeshes.length = frozen.savedBatchStorages.length = frozen.savedBatchOnlyForInstances.length = frozen.savedBatchDefaultRenderIds.length = frozen.savedBatchHadVisible.length = frozen.savedBatchCaches.length = frozen.savedBatchPrevious.length = 0;
    frozen.savedEdgeRenderers.length = frozen.savedEdgeLengths.length = frozen.savedEdgeMatrices.length = 0;
  }
  /**
   * @internal
   * Releases the frozen evaluation when the owner of the queues is disposed, frozen or not: nothing of it stays referenced, and a refresh
   * in progress (disposed from a readiness check) stops (see _claimReplacement)
   */
  _releaseFrozenQueues() {
    if (this._frozen) {
      this._frozen.claimDeferred = false;
    }
    this._unfreezeQueues();
  }
  /**
   * @internal
   * A released entry left a queue of a manager whose owner refreshes them (see RenderingGroup._RemoveRetired): its mesh waits for the next
   * refresh, which puts its replacements at the place of its first source
   * @param entry the released entry
   */
  _recordReleased(entry) {
    const frozen = this._frozen;
    const mesh = entry.getMesh();
    frozen.partial.delete(mesh);
    if (!frozen.replaced.has(mesh)) {
      frozen.replaced.add(mesh);
      this._replacedMeshes.push(mesh);
    }
    frozen.changed = true;
  }
  /**
   * @internal
   * Starts a refresh of frozen queues: the owner calls it after a submesh this manager dispatched was released, or while replacements wait,
   * never on steady frames. Only after a release, the queues are searched for released entries, whose meshes join _replacedMeshes. The owner
   * then evaluates each of these meshes for its sources (_firstSourceOf, _nextSourceOf) as its evaluation does, and calls _endReplacement,
   * also if that evaluation throws. A refresh started from code of the application that a refresh runs (a readiness check that renders
   * the scene) does nothing: the refresh in progress ends first.
   * @returns false if no mesh lost entries, or if a refresh is in progress
   */
  _beginReplacement() {
    var _a;
    if (this._refreshing) {
      return false;
    }
    const frozen = this._frozen;
    const released = this._scene._releasedSubMeshCounts[this._releaseBit];
    if (frozen.searched !== released) {
      frozen.searched = released;
      for (let index = _RenderingManager.MIN_RENDERINGGROUPS; index < _RenderingManager.MAX_RENDERINGGROUPS; index++) {
        const group = this._renderingGroups[index];
        for (let queueIndex = 0; group && queueIndex < 4; queueIndex++) {
          const queue = group._queues[queueIndex];
          for (let subIndex = 0; subIndex < queue.length; subIndex++) {
            const subMesh = queue.data[subIndex];
            if (subMesh._isDisposed && subMesh._isRetired()) {
              this._recordReleased(subMesh);
            }
          }
        }
      }
    }
    if (this._replacedMeshes.length === 0) {
      return false;
    }
    this._refreshing = true;
    frozen.incomplete = null;
    frozen.claimedSubMeshes.clear();
    frozen.evaluated.clear();
    const lengths = frozen.lengths;
    let length = 0;
    for (let index = _RenderingManager.MIN_RENDERINGGROUPS; index < _RenderingManager.MAX_RENDERINGGROUPS; index++) {
      const queues = (_a = this._renderingGroups[index]) == null ? void 0 : _a._queues;
      for (let queueIndex = 0; queueIndex < 4; queueIndex++) {
        lengths[length++] = queues ? queues[queueIndex].length : 0;
      }
    }
    return true;
  }
  /**
   * @internal
   * @param mesh a mesh of _replacedMeshes
   * @returns the index of the first source of the frozen evaluation that dispatched the submeshes of the mesh, -1 if none did
   */
  _firstSourceOf(mesh) {
    return this._frozen.first.get(mesh) ?? -1;
  }
  /**
   * @internal
   * @param source the index of a source
   * @returns the index of the next source that dispatched the submeshes of the same mesh, -1 if none did
   */
  _nextSourceOf(source) {
    return this._frozen.next[source] ?? -1;
  }
  /**
   * @internal
   * @param source the index of a source
   * @returns the source, null once it is disposed
   */
  _sourceAt(source) {
    const sources = this._frozen.sources;
    const mesh = sources[source];
    if (mesh && mesh.isDisposed()) {
      sources[source] = null;
      return null;
    }
    return mesh;
  }
  /**
   * @internal
   * The owner evaluates a mesh of _replacedMeshes again, as its evaluation does: all its entries leave the queues at _endReplacement, and what
   * it dispatches for the mesh (see _claimReplacement) takes their place. Called by _beginMeshReplacement, or by the owner when no source
   * draws the mesh anymore. Nothing once the queues were unfrozen or released during the refresh.
   * @param mesh the mesh
   */
  _replaceMesh(mesh) {
    if (!this._refreshing) {
      return;
    }
    const frozen = this._frozen;
    frozen.evaluated.add(mesh);
    frozen.changed = true;
  }
  /**
   * @internal
   * Records the answer of the readiness check of a source of a mesh of _replacedMeshes in this refresh: the owner checks each source of the
   * mesh, then calls _beginMeshReplacement
   * @param source the index of the source
   * @param ready the answer, false for a disposed source
   */
  _setSourceReady(source, ready) {
    if (this._refreshing) {
      this._frozen.ready[source] = ready;
    }
  }
  /**
   * @internal
   * @param source the index of a source of the mesh being evaluated
   * @returns true if the readiness check accepted the source in this refresh
   */
  _isSourceAccepted(source) {
    return this._refreshing && this._frozen.ready[source];
  }
  /**
   * @internal
   * Starts the evaluation of a mesh of _replacedMeshes for its accepted sources (see _replaceMesh), once the owner checked the readiness of
   * each one (_setSourceReady). A mesh evaluated with a rejected source waits until one of these is accepted or disposed, or until a new
   * release: meanwhile its accepted sources draw what was dispatched for them. Until _endMeshReplacement, the mesh is incomplete: an
   * exception in its evaluation leaves it waiting.
   * @param mesh the mesh
   * @returns true if the owner evaluates the mesh (and dispatches it) for its accepted sources
   */
  _beginMeshReplacement(mesh) {
    var _a;
    if (!this._refreshing) {
      return false;
    }
    const frozen = this._frozen;
    const { ready, rejected, sources, next } = frozen;
    let accepted = false;
    let recovered = !frozen.partial.has(mesh);
    for (let source = frozen.first.get(mesh) ?? -1; source !== -1; source = next[source]) {
      accepted || (accepted = ready[source]);
      recovered || (recovered = rejected[source] && (ready[source] || !sources[source]));
    }
    if (!accepted || !recovered) {
      return false;
    }
    this._replaceMesh(mesh);
    frozen.incomplete = mesh;
    const batch = frozen.batchIndex.get(mesh);
    if (batch !== void 0) {
      frozen.batchInstances[batch].length = 0;
    } else if ((_a = mesh._getInstanceDataStorage) == null ? void 0 : _a.call(mesh).visibleInstances) {
      this._batchOf(mesh);
    }
    return true;
  }
  /**
   * @internal
   * The readiness check accepted an instance (not a mirrored one) of the mesh being evaluated: the batch of the mesh draws it
   * @param mesh the mesh being evaluated
   * @param instance the instance
   */
  _addFrozenInstance(mesh, instance) {
    if (this._refreshing) {
      this._frozen.batchInstances[this._batchOf(mesh)].push(instance);
    }
  }
  /**
   * @internal
   * Ends the evaluation of a mesh (see _beginMeshReplacement): its batch draws the mesh itself only if a source that is not an instance was
   * accepted, and the instances accepted, as after an evaluation
   * @param mesh the mesh evaluated
   * @param drawsItself true if a source that is not an instance was accepted
   * @param intermediate true for an object renderer, false for the scene
   */
  _endMeshReplacement(mesh, drawsItself, intermediate) {
    const frozen = this._frozen;
    if (!this._refreshing || frozen.incomplete !== mesh) {
      return;
    }
    frozen.incomplete = null;
    const batch = frozen.batchIndex.get(mesh);
    if (intermediate) {
      const slot = batch ?? (!drawsItself || mesh._internalAbstractMeshDataInfo._onlyForInstancesIntermediate ? this._batchOf(mesh) : void 0);
      if (slot !== void 0) {
        frozen.batchSelf[slot] = drawsItself;
        this._writeFrozenBatchInstances(slot);
      }
      return;
    }
    if (batch === void 0) {
      mesh._internalAbstractMeshDataInfo._onlyForInstances = !drawsItself;
      return;
    }
    frozen.batchSelf[batch] = drawsItself;
    this._applyFrozenBatch(batch, false);
  }
  /**
   * @internal
   * Installs this intermediate renderer's refreshed batch selections and (when edges can draw) shared-edge instance lists in
   * reusable depth-indexed storage so nested draws restore the outer pass's state without allocating on steady frozen frames.
   * @param includeSharedEdges whether this pass can execute the rendering groups' edge loop
   * @returns the nesting depth token to pass to _popFrozenDrawState, or -1 if nothing was installed
   */
  _pushFrozenDrawState(includeSharedEdges = true) {
    const frozen = this._frozen;
    if (!frozen) {
      return -1;
    }
    const batchCount = frozen.batchMeshes.length;
    const edgeCount = includeSharedEdges ? frozen.sharedEdgeRenderers.length : 0;
    if (batchCount === 0 && edgeCount === 0) {
      return -1;
    }
    const generation = frozen.drawStateGeneration;
    const depth = frozen.savedTokenDepth;
    const batchStart = frozen.savedBatchCount;
    const edgeStart = frozen.savedEdgeCount;
    const edgeMatrixStart = frozen.savedEdgeMatrixCount;
    frozen.savedTokenBatchStarts[depth] = batchStart;
    frozen.savedTokenEdgeStarts[depth] = edgeStart;
    frozen.savedTokenEdgeMatrixStarts[depth] = edgeMatrixStart;
    frozen.savedTokenDepth = depth + 1;
    for (let batch = 0; batch < batchCount; batch++) {
      const mesh = frozen.batchMeshes[batch];
      const storage = frozen.batchStorages[batch];
      const visible = storage.visibleInstances;
      const slot = batchStart + batch;
      frozen.savedBatchMeshes[slot] = mesh;
      frozen.savedBatchStorages[slot] = storage;
      frozen.savedBatchOnlyForInstances[slot] = mesh._internalAbstractMeshDataInfo._onlyForInstancesIntermediate;
      frozen.savedBatchDefaultRenderIds[slot] = visible ? visible.intermediateDefaultRenderId : -1;
      frozen.savedBatchHadVisible[slot] = !!visible;
      frozen.savedBatchCaches[slot] = storage.batchCache;
      frozen.savedBatchPrevious[slot] = storage.previousBatch;
      let batchCache = frozen.batchCaches[batch];
      if (!batchCache) {
        const batchCacheCtor = storage.batchCache.constructor;
        batchCache = new batchCacheCtor(storage);
        frozen.batchCaches[batch] = batchCache;
      }
      storage.batchCache = batchCache;
      storage.previousBatch = null;
      this._applyFrozenBatch(batch, true);
    }
    frozen.savedBatchCount = batchStart + batchCount;
    let matrixWrite = edgeMatrixStart;
    for (let edge = 0; edge < edgeCount; edge++) {
      const edgesRenderer = frozen.sharedEdgeRenderers[edge];
      const customInstances = edgesRenderer.customInstances;
      const len = customInstances.length;
      const slot = edgeStart + edge;
      frozen.savedEdgeRenderers[slot] = edgesRenderer;
      frozen.savedEdgeLengths[slot] = len;
      for (let i = 0; i < len; i++) {
        frozen.savedEdgeMatrices[matrixWrite++] = customInstances.data[i];
      }
    }
    frozen.savedEdgeCount = edgeStart + edgeCount;
    frozen.savedEdgeMatrixCount = matrixWrite;
    if (edgeCount > 0) {
      try {
        this._applyFrozenSharedEdges(generation);
      } catch (error) {
        this._popFrozenDrawState(depth);
        throw error;
      }
      if (frozen.drawStateGeneration !== generation) {
        this._popFrozenDrawState(depth);
        return -1;
      }
    }
    return depth;
  }
  /**
   * @internal
   * Restores the batch selections and shared-edge instance lists saved by the matching _pushFrozenDrawState call.
   * @param depth the nesting depth token returned by _pushFrozenDrawState
   */
  _popFrozenDrawState(depth) {
    const frozen = this._frozen;
    if (!frozen || depth < 0 || depth >= frozen.savedTokenDepth) {
      return;
    }
    const batchStart = frozen.savedTokenBatchStarts[depth];
    const edgeStart = frozen.savedTokenEdgeStarts[depth];
    const edgeMatrixStart = frozen.savedTokenEdgeMatrixStarts[depth];
    let matrixReadEnd = frozen.savedEdgeMatrixCount;
    for (let slot = frozen.savedEdgeCount - 1; slot >= edgeStart; slot--) {
      const edgesRenderer = frozen.savedEdgeRenderers[slot];
      const len = frozen.savedEdgeLengths[slot];
      const matrixReadStart = matrixReadEnd - len;
      const customInstances = edgesRenderer.customInstances;
      customInstances.reset();
      for (let i = matrixReadStart; i < matrixReadEnd; i++) {
        customInstances.push(frozen.savedEdgeMatrices[i]);
        frozen.savedEdgeMatrices[i] = null;
      }
      frozen.savedEdgeRenderers[slot] = null;
      matrixReadEnd = matrixReadStart;
    }
    frozen.savedEdgeCount = edgeStart;
    frozen.savedEdgeMatrixCount = edgeMatrixStart;
    for (let slot = frozen.savedBatchCount - 1; slot >= batchStart; slot--) {
      const mesh = frozen.savedBatchMeshes[slot];
      const storage = frozen.savedBatchStorages[slot];
      mesh._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = frozen.savedBatchOnlyForInstances[slot];
      if (frozen.savedBatchHadVisible[slot] && storage.visibleInstances) {
        storage.visibleInstances.intermediateDefaultRenderId = frozen.savedBatchDefaultRenderIds[slot];
      }
      storage.batchCache = frozen.savedBatchCaches[slot];
      storage.previousBatch = frozen.savedBatchPrevious[slot];
      frozen.savedBatchMeshes[slot] = null;
      frozen.savedBatchStorages[slot] = null;
      frozen.savedBatchCaches[slot] = null;
      frozen.savedBatchPrevious[slot] = null;
    }
    frozen.savedBatchCount = batchStart;
    frozen.savedTokenDepth = depth;
    if (depth === 0 && frozen.clearSavedOnUnwind) {
      this._resetSavedDrawState();
    }
  }
  /**
   * @internal
   * Populates each refreshed shared-edge renderer's customInstances from the accepted sources recorded for this pass.
   * Runs at draw time rather than during queue commit so notifying world-matrix observers cannot interrupt queue publication.
   * @param expectedGeneration optional draw-state generation; aborts immediately if unfrozen/cleared during a matrix read
   */
  _applyFrozenSharedEdges(expectedGeneration) {
    const frozen = this._frozen;
    if (!frozen || frozen.sharedEdgeRenderers.length === 0) {
      return;
    }
    const generation = expectedGeneration ?? frozen.drawStateGeneration;
    const depth = frozen.stagedEdgeDepth++;
    let staged = frozen.stagedEdgeMatrixStacks[depth];
    if (!staged) {
      staged = [];
      frozen.stagedEdgeMatrixStacks[depth] = staged;
    }
    staged.length = 0;
    try {
      for (let slot = 0; slot < frozen.sharedEdgeRenderers.length; slot++) {
        if (frozen.drawStateGeneration !== generation) {
          return;
        }
        const owner = frozen.sharedEdgeOwners[slot];
        const edgesRenderer = frozen.sharedEdgeRenderers[slot];
        if (owner.isDisposed() || !owner.edgesShareWithInstances || !edgesRenderer.isEnabled) {
          continue;
        }
        staged.length = 0;
        const sources = frozen.sharedEdgeSources[slot];
        for (let i = 0; i < sources.length; i++) {
          const source = sources[i];
          if (!source.isDisposed()) {
            const worldMatrix = source.getWorldMatrix();
            if (frozen.drawStateGeneration !== generation) {
              return;
            }
            staged.push(worldMatrix);
          }
        }
        const customInstances = edgesRenderer.customInstances;
        customInstances.reset();
        for (let i = 0; i < staged.length; i++) {
          customInstances.push(staged[i]);
        }
      }
    } finally {
      staged.length = 0;
      if (frozen.drawStateGeneration === generation && frozen.stagedEdgeDepth > 0) {
        frozen.stagedEdgeDepth--;
      }
    }
  }
  _writeFrozenBatchInstances(batch) {
    const frozen = this._frozen;
    const instances = frozen.batchInstances[batch];
    const storage = frozen.batchStorages[batch];
    let visible = storage.visibleInstances;
    if (!visible) {
      if (instances.length === 0) {
        return;
      }
      visible = storage.visibleInstances = { defaultRenderId: -1, selfDefaultRenderId: -1, intermediateDefaultRenderId: -1 };
    }
    visible[this._batchKey] = instances.length ? instances : null;
  }
  _sharedEdgesOf(owner, edgesRenderer) {
    const frozen = this._frozen;
    let slot = frozen.sharedEdgeIndex.get(owner);
    if (slot === void 0) {
      slot = frozen.sharedEdgeOwners.length;
      frozen.sharedEdgeIndex.set(owner, slot);
      frozen.sharedEdgeOwners.push(owner);
      frozen.sharedEdgeRenderers.push(edgesRenderer);
      frozen.sharedEdgeSources.push([]);
    }
    return slot;
  }
  _releaseFrozenSharedEdges() {
    const frozen = this._frozen;
    frozen.sharedEdgeOwners.length = frozen.sharedEdgeRenderers.length = frozen.sharedEdgeSources.length = 0;
    frozen.sharedEdgeIndex.clear();
  }
  _dropSharedEdges(owner) {
    const frozen = this._frozen;
    const slot = frozen.sharedEdgeIndex.get(owner);
    if (slot === void 0) {
      return;
    }
    const last = frozen.sharedEdgeOwners.length - 1;
    frozen.sharedEdgeIndex.delete(owner);
    if (slot !== last) {
      frozen.sharedEdgeOwners[slot] = frozen.sharedEdgeOwners[last];
      frozen.sharedEdgeRenderers[slot] = frozen.sharedEdgeRenderers[last];
      frozen.sharedEdgeSources[slot] = frozen.sharedEdgeSources[last];
      frozen.sharedEdgeIndex.set(frozen.sharedEdgeOwners[slot], slot);
    }
    frozen.sharedEdgeOwners.length = frozen.sharedEdgeRenderers.length = frozen.sharedEdgeSources.length = last;
  }
  _batchOf(mesh) {
    const frozen = this._frozen;
    let batch = frozen.batchIndex.get(mesh);
    if (batch === void 0) {
      const storage = mesh._getInstanceDataStorage();
      batch = frozen.batchMeshes.length;
      frozen.batchIndex.set(mesh, batch);
      frozen.batchMeshes.push(mesh);
      frozen.batchStorages.push(storage);
      frozen.batchInstances.push([]);
      frozen.batchSelf.push(true);
      frozen.batchCaches.push(null);
    }
    return batch;
  }
  // The batch of the mesh reads the instances of its default render id and whether the mesh renders itself (Mesh._getInstancesRenderList):
  // they are those of this manager, under a key of its own
  _applyFrozenBatch(batch, intermediate) {
    const frozen = this._frozen;
    const info = frozen.batchMeshes[batch]._internalAbstractMeshDataInfo;
    const instances = frozen.batchInstances[batch];
    if (intermediate) {
      info._onlyForInstancesIntermediate = !frozen.batchSelf[batch];
    } else {
      info._onlyForInstances = !frozen.batchSelf[batch];
    }
    const storage = frozen.batchStorages[batch];
    let visible = storage.visibleInstances;
    if (!visible) {
      if (instances.length === 0) {
        return;
      }
      visible = storage.visibleInstances = { defaultRenderId: -1, selfDefaultRenderId: -1, intermediateDefaultRenderId: -1 };
    }
    if (intermediate) {
      visible.intermediateDefaultRenderId = this._batchKey;
    } else {
      visible.defaultRenderId = this._batchKey;
    }
    visible[this._batchKey] = instances.length ? instances : null;
  }
  // The instance storages reference none of the instances of the batches of this manager anymore: an evaluation registers them again
  _releaseFrozenBatches() {
    const frozen = this._frozen;
    for (let batch = 0; batch < frozen.batchMeshes.length; batch++) {
      const visible = frozen.batchStorages[batch].visibleInstances;
      if (visible == null ? void 0 : visible[this._batchKey]) {
        visible[this._batchKey] = null;
      }
    }
    frozen.batchMeshes.length = frozen.batchStorages.length = frozen.batchInstances.length = frozen.batchSelf.length = frozen.batchCaches.length = 0;
    frozen.batchIndex.clear();
  }
  // A disposed mesh leaves the batches (the last one takes its place)
  _dropBatch(mesh) {
    const frozen = this._frozen;
    const batch = frozen.batchIndex.get(mesh);
    if (batch === void 0) {
      return;
    }
    const visible = frozen.batchStorages[batch].visibleInstances;
    if (visible == null ? void 0 : visible[this._batchKey]) {
      visible[this._batchKey] = null;
    }
    const last = frozen.batchMeshes.length - 1;
    frozen.batchIndex.delete(mesh);
    if (batch !== last) {
      frozen.batchMeshes[batch] = frozen.batchMeshes[last];
      frozen.batchStorages[batch] = frozen.batchStorages[last];
      frozen.batchInstances[batch] = frozen.batchInstances[last];
      frozen.batchSelf[batch] = frozen.batchSelf[last];
      frozen.batchCaches[batch] = frozen.batchCaches[last];
      frozen.batchIndex.set(frozen.batchMeshes[batch], batch);
    }
    frozen.batchMeshes.length = frozen.batchStorages.length = frozen.batchInstances.length = frozen.batchSelf.length = frozen.batchCaches.length = last;
  }
  /**
   * @internal
   * @param subMesh a submesh the owner evaluates for a source
   * @param source the index of the source
   * @returns true the first time in a refresh, as the dispatch flag of an evaluation: the owner then evaluates (and dispatches) it. False
   * once the queues were unfrozen or released during the refresh: nothing is dispatched into them anymore.
   */
  _claimReplacement(subMesh, source) {
    const frozen = this._frozen;
    if (!this._refreshing || frozen.claimedSubMeshes.has(subMesh)) {
      return false;
    }
    frozen.claimedSubMeshes.set(subMesh, source);
    return true;
  }
  /**
   * @internal
   * Ends a refresh. In each queue, the released entries and those of the meshes evaluated again leave it, and what the owner dispatched goes
   * to the place of the source it was dispatched for: a queue keeps the order of an evaluation, its sources in their order, and the submeshes
   * of each in the order they were dispatched. One pass per queue, in reused storage. A release raised meanwhile (an observer, a readiness
   * check) leaves its mesh in _replacedMeshes, as a mesh whose sources were not ready does.
   * The edges renderers of the groups and their emptiness follow their queues as in an evaluation, and _dispatchOrder lists the entries.
   * A claim of the queues deferred during the refresh (see _claimQueues) runs then.
   * @returns true if the queues changed
   */
  _endReplacement() {
    if (!this._refreshing) {
      return false;
    }
    this._refreshing = false;
    const changed = this._mergeReplacements();
    const frozen = this._frozen;
    if (frozen.claimDeferred) {
      frozen.claimDeferred = false;
      this._claimQueues();
    }
    return changed;
  }
  _mergeReplacements() {
    const frozen = this._frozen;
    const { replaced, evaluated, sources, rendered, next, ready, rejected, partial } = frozen;
    const meshes = this._replacedMeshes;
    let kept = 0;
    for (let index = 0; index < meshes.length; index++) {
      const mesh = meshes[index];
      if (evaluated.has(mesh)) {
        let waits = mesh === frozen.incomplete;
        if (waits) {
          partial.delete(mesh);
        } else if (!mesh.isDisposed()) {
          for (let source = frozen.first.get(mesh) ?? -1; source !== -1; source = next[source]) {
            rejected[source] = !!sources[source] && !ready[source];
            waits || (waits = rejected[source]);
          }
          if (waits) {
            partial.add(mesh);
          }
        }
        if (waits) {
          meshes[kept++] = mesh;
          continue;
        }
        replaced.delete(mesh);
        partial.delete(mesh);
        if (mesh.isDisposed()) {
          for (let source = frozen.first.get(mesh) ?? -1; source !== -1; source = next[source]) {
            sources[source] = rendered[source] = null;
          }
          frozen.first.delete(mesh);
          this._dropBatch(mesh);
          this._dropSharedEdges(mesh);
        }
      } else {
        meshes[kept++] = mesh;
      }
    }
    meshes.length = kept;
    frozen.incomplete = null;
    if (!frozen.changed) {
      return false;
    }
    frozen.changed = false;
    const { lengths, added, first, claimedSubMeshes } = frozen;
    const ranks = this._dispatchRanks;
    const compareEvaluationOrder = (a, b) => a._queueOrder - b._queueOrder || ((ranks == null ? void 0 : ranks.get(a)) ?? 0) - ((ranks == null ? void 0 : ranks.get(b)) ?? 0);
    let queueIndex = 0;
    for (let index = _RenderingManager.MIN_RENDERINGGROUPS; index < _RenderingManager.MAX_RENDERINGGROUPS; index++) {
      const group = this._renderingGroups[index];
      if (!group) {
        queueIndex += 4;
        continue;
      }
      for (let queueOfGroup = 0; queueOfGroup < 4; queueOfGroup++) {
        const queue = group._queues[queueOfGroup];
        const data = queue.data;
        const length = queue.length;
        const start = Math.min(lengths[queueIndex++] ?? 0, length);
        let addedCount = 0;
        for (let read = start; read < length; read++) {
          const subMesh = data[read];
          if (subMesh._isDisposed && subMesh._isRetired()) {
            this._recordReleased(subMesh);
          } else {
            subMesh._queueOrder = claimedSubMeshes.get(subMesh) ?? 0;
            added[addedCount++] = subMesh;
          }
        }
        let keptCount = 0;
        let place = -1;
        let inOrder = true;
        for (let read = 0; read < start; read++) {
          const subMesh = data[read];
          if (subMesh._isDisposed && subMesh._isRetired()) {
            if (!evaluated.has(subMesh.getMesh())) {
              this._recordReleased(subMesh);
            }
            continue;
          }
          if (evaluated.has(subMesh.getMesh()) || claimedSubMeshes.has(subMesh)) {
            continue;
          }
          place = first.get(subMesh.getMesh()) ?? place;
          subMesh._queueOrder = place;
          inOrder && (inOrder = keptCount === 0 || compareEvaluationOrder(data[keptCount - 1], subMesh) <= 0);
          data[keptCount++] = subMesh;
        }
        if (!inOrder) {
          const kept2 = frozen.kept;
          kept2.length = keptCount;
          for (let read = 0; read < keptCount; read++) {
            kept2[read] = data[read];
          }
          kept2.sort(compareEvaluationOrder);
          for (let read = 0; read < keptCount; read++) {
            data[read] = kept2[read];
          }
          kept2.length = 0;
        }
        if (addedCount > 1) {
          added.length = addedCount;
          added.sort(_RenderingManager._CompareQueueOrder);
        }
        let write = keptCount + addedCount - 1;
        let keptIndex = keptCount - 1;
        for (let addedIndex = addedCount - 1; addedIndex >= 0; write--) {
          if (keptIndex >= 0 && data[keptIndex]._queueOrder > added[addedIndex]._queueOrder) {
            data[write] = data[keptIndex--];
          } else {
            data[write] = added[addedIndex--];
          }
        }
        queue.length = keptCount + addedCount;
      }
      group._releasedEntriesRemoved();
    }
    added.length = 0;
    claimedSubMeshes.clear();
    this._orderEntries();
    return true;
  }
  // After a refresh: _dispatchOrder lists the entries of the queues in the order of an evaluation (the mesh of each source in their order, its
  // submeshes in the order they were dispatched), and the edges renderers of each group are those an evaluation registers, in its order: at a
  // dispatch (RenderingGroup.dispatch), the one of a mesh evaluated again if it draws in the group, the one the group had for another mesh
  // that still draws in it; at the activation of a source (Mesh._postActivate, InstancedMesh._postActivate), the one it registered, which a
  // refresh does not activate again. The groups the renderers were registered in are read in constant time, from reused storage.
  _orderEntries() {
    var _a;
    const frozen = this._frozen;
    const { sources, rendered, first, evaluated, edgeGroups, edgeMasks, kept } = frozen;
    const groupCount = _RenderingManager.MAX_RENDERINGGROUPS - _RenderingManager.MIN_RENDERINGGROUPS;
    const words = groupCount + 31 >>> 5;
    const stamp = _RenderingManager._QueueStamp + 1;
    _RenderingManager._QueueStamp += groupCount;
    for (let group = 0; group < groupCount; group++) {
      const renderingGroup = this._renderingGroups[group + _RenderingManager.MIN_RENDERINGGROUPS];
      if (!renderingGroup) {
        continue;
      }
      for (const queue of renderingGroup._queues) {
        for (let index = 0; index < queue.length; index++) {
          queue.data[index]._queueStamp = stamp + group;
        }
      }
      const groupEdges = renderingGroup._edgesRenderers;
      for (let index = 0; index < groupEdges.length; index++) {
        const edgesRenderer = groupEdges.data[index];
        let slot = edgeGroups.get(edgesRenderer);
        if (slot === void 0) {
          slot = edgeMasks.length;
          edgeGroups.set(edgesRenderer, slot);
          for (let word = 0; word < words; word++) {
            edgeMasks.push(0);
          }
        }
        edgeMasks[slot + (group >>> 5)] |= 1 << (group & 31);
      }
      groupEdges.reset();
    }
    for (const mesh of evaluated) {
      const owner = mesh;
      const sharedEdges = owner.edgesShareWithInstances ? owner._edgesRenderer : null;
      if (sharedEdges == null ? void 0 : sharedEdges.isEnabled) {
        const slot = this._sharedEdgesOf(owner, sharedEdges);
        frozen.sharedEdgeRenderers[slot] = sharedEdges;
        frozen.sharedEdgeSources[slot].length = 0;
      } else {
        this._dropSharedEdges(owner);
      }
    }
    const order = this._dispatchOrder;
    const orderSources = this._dispatchSources;
    const ranks = this._dispatchRanks;
    const compareRank = (a, b) => ((ranks == null ? void 0 : ranks.get(a)) ?? 0) - ((ranks == null ? void 0 : ranks.get(b)) ?? 0);
    let count = 0;
    for (let index = 0; index < rendered.length; index++) {
      const mesh = rendered[index];
      const subMeshes = mesh == null ? void 0 : mesh.subMeshes;
      if (mesh && subMeshes && first.get(mesh) === index) {
        const start = count;
        let ranked = true;
        for (let subIndex = 0; subIndex < subMeshes.length; subIndex++) {
          const subMesh = subMeshes[subIndex];
          const group = subMesh._queueStamp - stamp;
          if (group < 0 || group >= groupCount) {
            continue;
          }
          ranked && (ranked = count === start || ((ranks == null ? void 0 : ranks.get(order[count - 1])) ?? 0) <= ((ranks == null ? void 0 : ranks.get(subMesh)) ?? 0));
          order[count] = subMesh;
          orderSources[count++] = sources[index] ?? mesh;
        }
        if (!ranked) {
          kept.length = count - start;
          for (let at = start; at < count; at++) {
            kept[at - start] = order[at];
          }
          kept.sort(compareRank);
          for (let at = start; at < count; at++) {
            order[at] = kept[at - start];
          }
          kept.length = 0;
        }
        const edgesRenderer = mesh._edgesRenderer;
        if (edgesRenderer && count > start) {
          const slot = edgeGroups.get(edgesRenderer);
          const drawn = evaluated.has(mesh) && mesh.isEnabled() && mesh.isVisible && edgesRenderer.isEnabled;
          for (let at = start; at < count; at++) {
            const group = order[at]._queueStamp - stamp;
            if (evaluated.has(mesh) ? drawn : this._edgesRegistered(slot, group)) {
              this._renderingGroups[group + _RenderingManager.MIN_RENDERINGGROUPS]._edgesRenderers.pushNoDuplicate(edgesRenderer);
            }
          }
        }
      }
      const source = sources[index];
      if (source) {
        this._keepActivationEdges(index, source);
      }
    }
    order.length = orderSources.length = count;
    edgeGroups.clear();
    edgeMasks.length = 0;
    for (let group = 0; group < groupCount; group++) {
      (_a = this._renderingGroups[group + _RenderingManager.MIN_RENDERINGGROUPS]) == null ? void 0 : _a._updateEmpty();
    }
  }
  // whether an edges renderer was registered in a group before the refresh (see _orderEntries)
  _edgesRegistered(slot, group) {
    return slot !== void 0 && (this._frozen.edgeMasks[slot + (group >>> 5)] & 1 << (group & 31)) !== 0;
  }
  // The edges renderer the activation of a source registers (an instance: the one its source mesh shares with its instances if it is enabled,
  // else its own; a mesh: the one it shares) goes back where it was. If a refresh dispatched the mesh of the source again, it goes to the
  // group of that mesh as the activation puts it there: only if the readiness check accepted the source.
  _keepActivationEdges(index, source) {
    var _a, _b, _c;
    const frozen = this._frozen;
    const { evaluated, edgeGroups } = frozen;
    let owner = source;
    let edgesRenderer = null;
    let isShared = false;
    if (source.isAnInstance) {
      owner = source.sourceMesh;
      const shared = owner.edgesShareWithInstances ? owner._edgesRenderer : null;
      if (evaluated.has(owner)) {
        if (shared == null ? void 0 : shared.isEnabled) {
          edgesRenderer = shared;
          isShared = true;
        } else if ((_a = source._edgesRenderer) == null ? void 0 : _a.isEnabled) {
          edgesRenderer = source._edgesRenderer;
        }
      } else {
        edgesRenderer = shared && edgeGroups.has(shared) ? shared : source._edgesRenderer;
      }
    } else if (owner.edgesShareWithInstances) {
      if (evaluated.has(owner)) {
        if ((_b = owner._edgesRenderer) == null ? void 0 : _b.isEnabled) {
          edgesRenderer = owner._edgesRenderer;
          isShared = true;
        }
      } else {
        edgesRenderer = owner._edgesRenderer;
      }
    }
    if (!edgesRenderer) {
      return;
    }
    const group = owner._renderingGroup;
    if (evaluated.has(owner)) {
      const rendered = frozen.rendered[index];
      const accepted = (!rendered || !evaluated.has(rendered) || frozen.ready[index]) && (source.isAnInstance || owner.isEnabled() && owner.isVisible);
      if (accepted && group && this._renderingGroups[group.index] === group) {
        group._edgesRenderers.pushNoDuplicate(edgesRenderer);
        if (isShared) {
          const slot2 = frozen.sharedEdgeIndex.get(owner);
          if (slot2 !== void 0) {
            frozen.sharedEdgeSources[slot2].push(source);
          }
        }
      }
      return;
    }
    const slot = edgeGroups.get(edgesRenderer);
    if (slot === void 0) {
      return;
    }
    for (let index2 = 0; index2 < _RenderingManager.MAX_RENDERINGGROUPS - _RenderingManager.MIN_RENDERINGGROUPS; index2++) {
      if (this._edgesRegistered(slot, index2)) {
        (_c = this._renderingGroups[index2 + _RenderingManager.MIN_RENDERINGGROUPS]) == null ? void 0 : _c._edgesRenderers.pushNoDuplicate(edgesRenderer);
      }
    }
  }
  static _CompareQueueOrder(a, b) {
    return a._queueOrder - b._queueOrder;
  }
  /**
   * @internal
   * Synchronizes the bounds of the submeshes of a mesh a refresh evaluates again, as an evaluation does before it reads them (frustum test,
   * distance key): a level of detail with the world matrix of its master (Mesh.getLOD), then a billboard one with its own.
   * @param mesh the mesh whose submeshes are evaluated
   */
  static _SyncReplacementBounds(mesh) {
    const master = mesh._masterMesh;
    if (master) {
      master.computeWorldMatrix();
      mesh._updateSubMeshesBoundingInfo(master.worldMatrixFromCache);
      if (mesh.billboardMode !== 0) {
        mesh.computeWorldMatrix();
      }
      return;
    }
    mesh.computeWorldMatrix();
    if (!mesh.doNotSyncBoundingInfo) {
      mesh._updateBoundingInfo();
    }
  }
  /**
   * Overrides the default sort function applied in the rendering group to prepare the meshes.
   * This allowed control for front to back rendering or reversely depending of the special needs.
   *
   * @param renderingGroupId The rendering group id corresponding to its index
   * @param opaqueSortCompareFn The opaque queue comparison function use to sort.
   * @param alphaTestSortCompareFn The alpha test queue comparison function use to sort.
   * @param transparentSortCompareFn The transparent queue comparison function use to sort.
   */
  setRenderingOrder(renderingGroupId, opaqueSortCompareFn = null, alphaTestSortCompareFn = null, transparentSortCompareFn = null) {
    this._customOpaqueSortCompareFn[renderingGroupId] = opaqueSortCompareFn;
    this._customAlphaTestSortCompareFn[renderingGroupId] = alphaTestSortCompareFn;
    this._customTransparentSortCompareFn[renderingGroupId] = transparentSortCompareFn;
    if (this._renderingGroups[renderingGroupId]) {
      const group = this._renderingGroups[renderingGroupId];
      group.opaqueSortCompareFn = this._customOpaqueSortCompareFn[renderingGroupId];
      group.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[renderingGroupId];
      group.transparentSortCompareFn = this._customTransparentSortCompareFn[renderingGroupId];
    }
  }
  /**
   * Specifies whether or not the stencil and depth buffer are cleared between two rendering groups.
   *
   * @param renderingGroupId The rendering group id corresponding to its index
   * @param autoClearDepthStencil Automatically clears depth and stencil between groups if true.
   * @param depth Automatically clears depth between groups if true and autoClear is true.
   * @param stencil Automatically clears stencil between groups if true and autoClear is true.
   */
  setRenderingAutoClearDepthStencil(renderingGroupId, autoClearDepthStencil, depth = true, stencil = true) {
    this._autoClearDepthStencil[renderingGroupId] = {
      autoClear: autoClearDepthStencil,
      depth,
      stencil
    };
  }
  /**
   * Gets the current auto clear configuration for one rendering group of the rendering
   * manager.
   * @param index the rendering group index to get the information for
   * @returns The auto clear setup for the requested rendering group
   */
  getAutoClearDepthStencilSetup(index) {
    return this._autoClearDepthStencil[index];
  }
};
RenderingManager.MAX_RENDERINGGROUPS = 4;
RenderingManager.MIN_RENDERINGGROUPS = 0;
RenderingManager.AUTOCLEAR = true;
RenderingManager._QueueStamp = 0;
RenderingManager._BatchKeys = 0;

export {
  PostProcessManager,
  RenderingManager
};
//# sourceMappingURL=chunk-KCQC2YEB.js.map

import {
  DrawWrapper
} from "./chunk-DP462GLJ.js";
import {
  IntersectionInfo
} from "./chunk-24NSL2VO.js";
import {
  BoundingInfo,
  FloatingOriginCurrentScene
} from "./chunk-5AEI6AW5.js";
import {
  VertexBuffer
} from "./chunk-UMKDY5ZP.js";
import {
  Plane
} from "./chunk-R6GHKRJR.js";
import {
  AbstractEngine,
  IsWrapper
} from "./chunk-ZGFFXCHB.js";
import {
  LightConstants,
  UniformBuffer
} from "./chunk-TSQTL4GT.js";
import {
  Tools
} from "./chunk-BNESNX3N.js";
import {
  Logger
} from "./chunk-UMQQ7LY7.js";
import {
  SerializationHelper
} from "./chunk-LVK3OG4D.js";
import {
  __esDecorate,
  __runInitializers,
  nativeOverride,
  serialize
} from "./chunk-CBQDNU62.js";
import {
  _MissingSideEffect,
  _MissingSideEffectProperty
} from "./chunk-3OZ7LDJ4.js";
import {
  Matrix,
  Vector3
} from "./chunk-LJXXSPUJ.js";
import {
  EngineStore,
  Observable
} from "./chunk-26X2H3EY.js";

// node_modules/@babylonjs/core/Materials/clipPlaneMaterialHelper.js
function AddClipPlaneUniforms(uniforms) {
  if (uniforms.indexOf("vClipPlane") === -1) {
    uniforms.push("vClipPlane");
  }
  if (uniforms.indexOf("vClipPlane2") === -1) {
    uniforms.push("vClipPlane2");
  }
  if (uniforms.indexOf("vClipPlane3") === -1) {
    uniforms.push("vClipPlane3");
  }
  if (uniforms.indexOf("vClipPlane4") === -1) {
    uniforms.push("vClipPlane4");
  }
  if (uniforms.indexOf("vClipPlane5") === -1) {
    uniforms.push("vClipPlane5");
  }
  if (uniforms.indexOf("vClipPlane6") === -1) {
    uniforms.push("vClipPlane6");
  }
}
function PrepareStringDefinesForClipPlanes(primaryHolder, secondaryHolder, defines) {
  const clipPlane = !!(primaryHolder.clipPlane ?? secondaryHolder.clipPlane);
  const clipPlane2 = !!(primaryHolder.clipPlane2 ?? secondaryHolder.clipPlane2);
  const clipPlane3 = !!(primaryHolder.clipPlane3 ?? secondaryHolder.clipPlane3);
  const clipPlane4 = !!(primaryHolder.clipPlane4 ?? secondaryHolder.clipPlane4);
  const clipPlane5 = !!(primaryHolder.clipPlane5 ?? secondaryHolder.clipPlane5);
  const clipPlane6 = !!(primaryHolder.clipPlane6 ?? secondaryHolder.clipPlane6);
  if (clipPlane) {
    defines.push("#define CLIPPLANE");
  }
  if (clipPlane2) {
    defines.push("#define CLIPPLANE2");
  }
  if (clipPlane3) {
    defines.push("#define CLIPPLANE3");
  }
  if (clipPlane4) {
    defines.push("#define CLIPPLANE4");
  }
  if (clipPlane5) {
    defines.push("#define CLIPPLANE5");
  }
  if (clipPlane6) {
    defines.push("#define CLIPPLANE6");
  }
}
function PrepareDefinesForClipPlanes(primaryHolder, secondaryHolder, defines) {
  let changed = false;
  const clipPlane = !!(primaryHolder.clipPlane ?? secondaryHolder.clipPlane);
  const clipPlane2 = !!(primaryHolder.clipPlane2 ?? secondaryHolder.clipPlane2);
  const clipPlane3 = !!(primaryHolder.clipPlane3 ?? secondaryHolder.clipPlane3);
  const clipPlane4 = !!(primaryHolder.clipPlane4 ?? secondaryHolder.clipPlane4);
  const clipPlane5 = !!(primaryHolder.clipPlane5 ?? secondaryHolder.clipPlane5);
  const clipPlane6 = !!(primaryHolder.clipPlane6 ?? secondaryHolder.clipPlane6);
  if (defines["CLIPPLANE"] !== clipPlane) {
    defines["CLIPPLANE"] = clipPlane;
    changed = true;
  }
  if (defines["CLIPPLANE2"] !== clipPlane2) {
    defines["CLIPPLANE2"] = clipPlane2;
    changed = true;
  }
  if (defines["CLIPPLANE3"] !== clipPlane3) {
    defines["CLIPPLANE3"] = clipPlane3;
    changed = true;
  }
  if (defines["CLIPPLANE4"] !== clipPlane4) {
    defines["CLIPPLANE4"] = clipPlane4;
    changed = true;
  }
  if (defines["CLIPPLANE5"] !== clipPlane5) {
    defines["CLIPPLANE5"] = clipPlane5;
    changed = true;
  }
  if (defines["CLIPPLANE6"] !== clipPlane6) {
    defines["CLIPPLANE6"] = clipPlane6;
    changed = true;
  }
  return changed;
}
function BindClipPlane(effect, primaryHolder, secondaryHolder) {
  let clipPlane = primaryHolder.clipPlane ?? secondaryHolder.clipPlane;
  SetClipPlane(effect, "vClipPlane", clipPlane);
  clipPlane = primaryHolder.clipPlane2 ?? secondaryHolder.clipPlane2;
  SetClipPlane(effect, "vClipPlane2", clipPlane);
  clipPlane = primaryHolder.clipPlane3 ?? secondaryHolder.clipPlane3;
  SetClipPlane(effect, "vClipPlane3", clipPlane);
  clipPlane = primaryHolder.clipPlane4 ?? secondaryHolder.clipPlane4;
  SetClipPlane(effect, "vClipPlane4", clipPlane);
  clipPlane = primaryHolder.clipPlane5 ?? secondaryHolder.clipPlane5;
  SetClipPlane(effect, "vClipPlane5", clipPlane);
  clipPlane = primaryHolder.clipPlane6 ?? secondaryHolder.clipPlane6;
  SetClipPlane(effect, "vClipPlane6", clipPlane);
}
function SetClipPlane(effect, uniformName, clipPlane) {
  var _a2;
  if (clipPlane) {
    const offset = ((_a2 = FloatingOriginCurrentScene.getScene()) == null ? void 0 : _a2.floatingOriginOffset) || Vector3.ZeroReadOnly;
    effect.setFloat4(uniformName, clipPlane.normal.x, clipPlane.normal.y, clipPlane.normal.z, clipPlane.d + Vector3.Dot(clipPlane.normal, offset));
  }
}

// node_modules/@babylonjs/core/Materials/materialFlags.js
var MaterialFlags = class {
  /**
   * Are diffuse textures enabled in the application.
   */
  static get DiffuseTextureEnabled() {
    return this._DiffuseTextureEnabled;
  }
  static set DiffuseTextureEnabled(value) {
    if (this._DiffuseTextureEnabled === value) {
      return;
    }
    this._DiffuseTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Is the OpenPBR Base Weight texture enabled in the application.
   */
  static get BaseWeightTextureEnabled() {
    return this._BaseWeightTextureEnabled;
  }
  static set BaseWeightTextureEnabled(value) {
    if (this._BaseWeightTextureEnabled === value) {
      return;
    }
    this._BaseWeightTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Is the OpenPBR Base Diffuse Roughness texture enabled in the application.
   */
  static get BaseDiffuseRoughnessTextureEnabled() {
    return this._BaseDiffuseRoughnessTextureEnabled;
  }
  static set BaseDiffuseRoughnessTextureEnabled(value) {
    if (this._BaseDiffuseRoughnessTextureEnabled === value) {
      return;
    }
    this._BaseDiffuseRoughnessTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are detail textures enabled in the application.
   */
  static get DetailTextureEnabled() {
    return this._DetailTextureEnabled;
  }
  static set DetailTextureEnabled(value) {
    if (this._DetailTextureEnabled === value) {
      return;
    }
    this._DetailTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are decal maps enabled in the application.
   */
  static get DecalMapEnabled() {
    return this._DecalMapEnabled;
  }
  static set DecalMapEnabled(value) {
    if (this._DecalMapEnabled === value) {
      return;
    }
    this._DecalMapEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are ambient textures enabled in the application.
   */
  static get AmbientTextureEnabled() {
    return this._AmbientTextureEnabled;
  }
  static set AmbientTextureEnabled(value) {
    if (this._AmbientTextureEnabled === value) {
      return;
    }
    this._AmbientTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are bent normal textures enabled in the application.
   */
  static get BentNormalTextureEnabled() {
    return this._BentNormalTextureEnabled;
  }
  static set BentNormalTextureEnabled(value) {
    if (this._BentNormalTextureEnabled === value) {
      return;
    }
    this._BentNormalTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are opacity textures enabled in the application.
   */
  static get OpacityTextureEnabled() {
    return this._OpacityTextureEnabled;
  }
  static set OpacityTextureEnabled(value) {
    if (this._OpacityTextureEnabled === value) {
      return;
    }
    this._OpacityTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are reflection textures enabled in the application.
   */
  static get ReflectionTextureEnabled() {
    return this._ReflectionTextureEnabled;
  }
  static set ReflectionTextureEnabled(value) {
    if (this._ReflectionTextureEnabled === value) {
      return;
    }
    this._ReflectionTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are emissive textures enabled in the application.
   */
  static get EmissiveTextureEnabled() {
    return this._EmissiveTextureEnabled;
  }
  static set EmissiveTextureEnabled(value) {
    if (this._EmissiveTextureEnabled === value) {
      return;
    }
    this._EmissiveTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are specular textures enabled in the application.
   */
  static get SpecularTextureEnabled() {
    return this._SpecularTextureEnabled;
  }
  static set SpecularTextureEnabled(value) {
    if (this._SpecularTextureEnabled === value) {
      return;
    }
    this._SpecularTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are bump textures enabled in the application.
   */
  static get BumpTextureEnabled() {
    return this._BumpTextureEnabled;
  }
  static set BumpTextureEnabled(value) {
    if (this._BumpTextureEnabled === value) {
      return;
    }
    this._BumpTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are lightmap textures enabled in the application.
   */
  static get LightmapTextureEnabled() {
    return this._LightmapTextureEnabled;
  }
  static set LightmapTextureEnabled(value) {
    if (this._LightmapTextureEnabled === value) {
      return;
    }
    this._LightmapTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are refraction textures enabled in the application.
   */
  static get RefractionTextureEnabled() {
    return this._RefractionTextureEnabled;
  }
  static set RefractionTextureEnabled(value) {
    if (this._RefractionTextureEnabled === value) {
      return;
    }
    this._RefractionTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are color grading textures enabled in the application.
   */
  static get ColorGradingTextureEnabled() {
    return this._ColorGradingTextureEnabled;
  }
  static set ColorGradingTextureEnabled(value) {
    if (this._ColorGradingTextureEnabled === value) {
      return;
    }
    this._ColorGradingTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are fresnels enabled in the application.
   */
  static get FresnelEnabled() {
    return this._FresnelEnabled;
  }
  static set FresnelEnabled(value) {
    if (this._FresnelEnabled === value) {
      return;
    }
    this._FresnelEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(4);
  }
  /**
   * Are clear coat textures enabled in the application.
   */
  static get ClearCoatTextureEnabled() {
    return this._ClearCoatTextureEnabled;
  }
  static set ClearCoatTextureEnabled(value) {
    if (this._ClearCoatTextureEnabled === value) {
      return;
    }
    this._ClearCoatTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are clear coat bump textures enabled in the application.
   */
  static get ClearCoatBumpTextureEnabled() {
    return this._ClearCoatBumpTextureEnabled;
  }
  static set ClearCoatBumpTextureEnabled(value) {
    if (this._ClearCoatBumpTextureEnabled === value) {
      return;
    }
    this._ClearCoatBumpTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are clear coat tint textures enabled in the application.
   */
  static get ClearCoatTintTextureEnabled() {
    return this._ClearCoatTintTextureEnabled;
  }
  static set ClearCoatTintTextureEnabled(value) {
    if (this._ClearCoatTintTextureEnabled === value) {
      return;
    }
    this._ClearCoatTintTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are sheen textures enabled in the application.
   */
  static get SheenTextureEnabled() {
    return this._SheenTextureEnabled;
  }
  static set SheenTextureEnabled(value) {
    if (this._SheenTextureEnabled === value) {
      return;
    }
    this._SheenTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are anisotropic textures enabled in the application.
   */
  static get AnisotropicTextureEnabled() {
    return this._AnisotropicTextureEnabled;
  }
  static set AnisotropicTextureEnabled(value) {
    if (this._AnisotropicTextureEnabled === value) {
      return;
    }
    this._AnisotropicTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are thickness textures enabled in the application.
   */
  static get ThicknessTextureEnabled() {
    return this._ThicknessTextureEnabled;
  }
  static set ThicknessTextureEnabled(value) {
    if (this._ThicknessTextureEnabled === value) {
      return;
    }
    this._ThicknessTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are refraction intensity textures enabled in the application.
   */
  static get RefractionIntensityTextureEnabled() {
    return this._ThicknessTextureEnabled;
  }
  static set RefractionIntensityTextureEnabled(value) {
    if (this._RefractionIntensityTextureEnabled === value) {
      return;
    }
    this._RefractionIntensityTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are translucency intensity textures enabled in the application.
   */
  static get TranslucencyIntensityTextureEnabled() {
    return this._TranslucencyIntensityTextureEnabled;
  }
  static set TranslucencyIntensityTextureEnabled(value) {
    if (this._TranslucencyIntensityTextureEnabled === value) {
      return;
    }
    this._TranslucencyIntensityTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are translucency tint textures enabled in the application.
   */
  static get TranslucencyColorTextureEnabled() {
    return this._TranslucencyColorTextureEnabled;
  }
  static set TranslucencyColorTextureEnabled(value) {
    if (this._TranslucencyColorTextureEnabled === value) {
      return;
    }
    this._TranslucencyColorTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
  /**
   * Are translucency intensity textures enabled in the application.
   */
  static get IridescenceTextureEnabled() {
    return this._IridescenceTextureEnabled;
  }
  static set IridescenceTextureEnabled(value) {
    if (this._IridescenceTextureEnabled === value) {
      return;
    }
    this._IridescenceTextureEnabled = value;
    AbstractEngine.MarkAllMaterialsAsDirty(1);
  }
};
MaterialFlags._DiffuseTextureEnabled = true;
MaterialFlags._BaseWeightTextureEnabled = true;
MaterialFlags._BaseDiffuseRoughnessTextureEnabled = true;
MaterialFlags._DetailTextureEnabled = true;
MaterialFlags._DecalMapEnabled = true;
MaterialFlags._AmbientTextureEnabled = true;
MaterialFlags._BentNormalTextureEnabled = true;
MaterialFlags._OpacityTextureEnabled = true;
MaterialFlags._ReflectionTextureEnabled = true;
MaterialFlags._EmissiveTextureEnabled = true;
MaterialFlags._SpecularTextureEnabled = true;
MaterialFlags._BumpTextureEnabled = true;
MaterialFlags._LightmapTextureEnabled = true;
MaterialFlags._RefractionTextureEnabled = true;
MaterialFlags._ColorGradingTextureEnabled = true;
MaterialFlags._FresnelEnabled = true;
MaterialFlags._ClearCoatTextureEnabled = true;
MaterialFlags._ClearCoatBumpTextureEnabled = true;
MaterialFlags._ClearCoatTintTextureEnabled = true;
MaterialFlags._SheenTextureEnabled = true;
MaterialFlags._AnisotropicTextureEnabled = true;
MaterialFlags._ThicknessTextureEnabled = true;
MaterialFlags._RefractionIntensityTextureEnabled = true;
MaterialFlags._TranslucencyIntensityTextureEnabled = true;
MaterialFlags._TranslucencyColorTextureEnabled = true;
MaterialFlags._IridescenceTextureEnabled = true;

// node_modules/@babylonjs/core/Materials/materialHelper.functions.js
function BindLogDepth(defines, effect, scene) {
  if (!defines || defines["LOGARITHMICDEPTH"] || defines.indexOf && defines.indexOf("LOGARITHMICDEPTH") >= 0) {
    const camera = scene.activeCamera;
    if (camera.mode === 1) {
      Logger.Error("Logarithmic depth is not compatible with orthographic cameras!", 20);
    }
    effect.setFloat("logarithmicDepthConstant", 2 / (Math.log(camera.maxZ + 1) / Math.LN2));
  }
}
var TempFogColor = { r: 0, g: 0, b: 0 };
var TmpMorphInfluencers = {
  NUM_MORPH_INFLUENCERS: 0,
  NORMAL: false,
  TANGENT: false,
  UV: false,
  UV2: false,
  COLOR: false
};
function BindFogParameters(scene, mesh, effect, linearSpace = false) {
  if (effect && scene.fogEnabled && (!mesh || mesh.applyFog) && scene.fogMode !== 0) {
    effect.setFloat4("vFogInfos", scene.fogMode, scene.fogStart, scene.fogEnd, scene.fogDensity);
    if (linearSpace) {
      scene.fogColor.toLinearSpaceToRef(TempFogColor, scene.getEngine().useExactSrgbConversions);
      effect.setColor3("vFogColor", TempFogColor);
    } else {
      effect.setColor3("vFogColor", scene.fogColor);
    }
  }
}
function PrepareDefinesAndAttributesForMorphTargets(morphTargetManager, defines, attribs, mesh, usePositionMorph, useNormalMorph, useTangentMorph, useUVMorph, useUV2Morph, useColorMorph) {
  const numMorphInfluencers = morphTargetManager.numMaxInfluencers || morphTargetManager.numInfluencers;
  if (numMorphInfluencers <= 0) {
    return 0;
  }
  defines.push("#define MORPHTARGETS");
  if (morphTargetManager.hasPositions) {
    defines.push("#define MORPHTARGETTEXTURE_HASPOSITIONS");
  }
  if (morphTargetManager.hasNormals) {
    defines.push("#define MORPHTARGETTEXTURE_HASNORMALS");
  }
  if (morphTargetManager.hasTangents) {
    defines.push("#define MORPHTARGETTEXTURE_HASTANGENTS");
  }
  if (morphTargetManager.hasUVs) {
    defines.push("#define MORPHTARGETTEXTURE_HASUVS");
  }
  if (morphTargetManager.hasUV2s) {
    defines.push("#define MORPHTARGETTEXTURE_HASUV2S");
  }
  if (morphTargetManager.hasColors) {
    defines.push("#define MORPHTARGETTEXTURE_HASCOLORS");
  }
  if (morphTargetManager.supportsPositions && usePositionMorph) {
    defines.push("#define MORPHTARGETS_POSITION");
  }
  if (morphTargetManager.supportsNormals && useNormalMorph) {
    defines.push("#define MORPHTARGETS_NORMAL");
  }
  if (morphTargetManager.supportsTangents && useTangentMorph) {
    defines.push("#define MORPHTARGETS_TANGENT");
  }
  if (morphTargetManager.supportsUVs && useUVMorph) {
    defines.push("#define MORPHTARGETS_UV");
  }
  if (morphTargetManager.supportsUV2s && useUV2Morph) {
    defines.push("#define MORPHTARGETS_UV2");
  }
  if (morphTargetManager.supportsColors && useColorMorph) {
    defines.push("#define MORPHTARGETS_COLOR");
  }
  defines.push("#define NUM_MORPH_INFLUENCERS " + numMorphInfluencers);
  if (morphTargetManager.isUsingTextureForTargets) {
    defines.push("#define MORPHTARGETS_TEXTURE");
  }
  TmpMorphInfluencers.NUM_MORPH_INFLUENCERS = numMorphInfluencers;
  TmpMorphInfluencers.NORMAL = useNormalMorph;
  TmpMorphInfluencers.TANGENT = useTangentMorph;
  TmpMorphInfluencers.UV = useUVMorph;
  TmpMorphInfluencers.UV2 = useUV2Morph;
  TmpMorphInfluencers.COLOR = useColorMorph;
  PrepareAttributesForMorphTargets(attribs, mesh, TmpMorphInfluencers, usePositionMorph);
  return numMorphInfluencers;
}
function PrepareAttributesForMorphTargets(attribs, mesh, defines, usePositionMorph = true) {
  const influencers = defines["NUM_MORPH_INFLUENCERS"];
  if (influencers > 0 && EngineStore.LastCreatedEngine) {
    const maxAttributesCount = EngineStore.LastCreatedEngine.getCaps().maxVertexAttribs;
    const manager = mesh.morphTargetManager;
    if (manager == null ? void 0 : manager.isUsingTextureForTargets) {
      return;
    }
    const position = manager && manager.supportsPositions && usePositionMorph;
    const normal = manager && manager.supportsNormals && defines["NORMAL"];
    const tangent = manager && manager.supportsTangents && defines["TANGENT"];
    const uv = manager && manager.supportsUVs && defines["UV1"];
    const uv2 = manager && manager.supportsUV2s && defines["UV2"];
    const color = manager && manager.supportsColors && defines["VERTEXCOLOR"];
    for (let index = 0; index < influencers; index++) {
      if (position) {
        attribs.push(`position` + index);
      }
      if (normal) {
        attribs.push(`normal` + index);
      }
      if (tangent) {
        attribs.push(`tangent` + index);
      }
      if (uv) {
        attribs.push(`uv_` + index);
      }
      if (uv2) {
        attribs.push(`uv2_` + index);
      }
      if (color) {
        attribs.push(`color` + index);
      }
      if (attribs.length > maxAttributesCount) {
        Logger.Error("Cannot add more vertex attributes for mesh " + mesh.name);
      }
    }
  }
}
function PushAttributesForInstances(attribs, needsPreviousMatrices = false) {
  attribs.push("world0");
  attribs.push("world1");
  attribs.push("world2");
  attribs.push("world3");
  if (needsPreviousMatrices) {
    attribs.push("previousWorld0");
    attribs.push("previousWorld1");
    attribs.push("previousWorld2");
    attribs.push("previousWorld3");
  }
}
function BindMorphTargetParameters(abstractMesh, effect) {
  const manager = abstractMesh.morphTargetManager;
  if (!abstractMesh || !manager) {
    return;
  }
  effect.setFloatArray("morphTargetInfluences", manager.influences);
}
function BindSceneUniformBuffer(effect, sceneUbo) {
  sceneUbo.bindToEffect(effect, "Scene");
}
function BindIBLParameters(scene, defines, ubo, reflectionColor, reflectionTexture = null, realTimeFiltering = false, supportTextureInfo = false, supportLocalProjection = false, usePBR = false, supportSH = false, useColor = false, reflectionBlur = 0) {
  if (scene.texturesEnabled) {
    if (reflectionTexture && MaterialFlags.ReflectionTextureEnabled) {
      ubo.updateMatrix("reflectionMatrix", reflectionTexture.getReflectionTextureMatrix());
      ubo.updateFloat2("vReflectionInfos", reflectionTexture.level * scene.iblIntensity, reflectionBlur);
      if (supportLocalProjection && reflectionTexture.boundingBoxSize) {
        const cubeTexture = reflectionTexture;
        ubo.updateVector3("vReflectionPosition", cubeTexture.boundingBoxPosition);
        ubo.updateVector3("vReflectionSize", cubeTexture.boundingBoxSize);
      }
      if (realTimeFiltering) {
        const width = reflectionTexture.getSize().width;
        ubo.updateFloat2("vReflectionFilteringInfo", width, Math.log2(width));
      }
      if (supportSH && !defines.USEIRRADIANCEMAP) {
        const polynomials = reflectionTexture.sphericalPolynomial;
        if (defines.USESPHERICALFROMREFLECTIONMAP && polynomials) {
          if (defines.SPHERICAL_HARMONICS) {
            const preScaledHarmonics = polynomials.preScaledHarmonics;
            ubo.updateVector3("vSphericalL00", preScaledHarmonics.l00);
            ubo.updateVector3("vSphericalL1_1", preScaledHarmonics.l1_1);
            ubo.updateVector3("vSphericalL10", preScaledHarmonics.l10);
            ubo.updateVector3("vSphericalL11", preScaledHarmonics.l11);
            ubo.updateVector3("vSphericalL2_2", preScaledHarmonics.l2_2);
            ubo.updateVector3("vSphericalL2_1", preScaledHarmonics.l2_1);
            ubo.updateVector3("vSphericalL20", preScaledHarmonics.l20);
            ubo.updateVector3("vSphericalL21", preScaledHarmonics.l21);
            ubo.updateVector3("vSphericalL22", preScaledHarmonics.l22);
          } else {
            ubo.updateFloat3("vSphericalX", polynomials.x.x, polynomials.x.y, polynomials.x.z);
            ubo.updateFloat3("vSphericalY", polynomials.y.x, polynomials.y.y, polynomials.y.z);
            ubo.updateFloat3("vSphericalZ", polynomials.z.x, polynomials.z.y, polynomials.z.z);
            ubo.updateFloat3("vSphericalXX_ZZ", polynomials.xx.x - polynomials.zz.x, polynomials.xx.y - polynomials.zz.y, polynomials.xx.z - polynomials.zz.z);
            ubo.updateFloat3("vSphericalYY_ZZ", polynomials.yy.x - polynomials.zz.x, polynomials.yy.y - polynomials.zz.y, polynomials.yy.z - polynomials.zz.z);
            ubo.updateFloat3("vSphericalZZ", polynomials.zz.x, polynomials.zz.y, polynomials.zz.z);
            ubo.updateFloat3("vSphericalXY", polynomials.xy.x, polynomials.xy.y, polynomials.xy.z);
            ubo.updateFloat3("vSphericalYZ", polynomials.yz.x, polynomials.yz.y, polynomials.yz.z);
            ubo.updateFloat3("vSphericalZX", polynomials.zx.x, polynomials.zx.y, polynomials.zx.z);
          }
        }
      } else if (usePBR) {
        if (defines.USEIRRADIANCEMAP && defines.USE_IRRADIANCE_DOMINANT_DIRECTION && reflectionTexture.irradianceTexture) {
          ubo.updateVector3("vReflectionDominantDirection", reflectionTexture.irradianceTexture._dominantDirection);
        }
      }
      if (supportTextureInfo) {
        ubo.updateFloat3("vReflectionMicrosurfaceInfos", reflectionTexture.getSize().width, reflectionTexture.lodGenerationScale, reflectionTexture.lodGenerationOffset);
      }
    }
  }
  if (useColor) {
    ubo.updateColor3("vReflectionColor", reflectionColor);
  }
}
function PrepareDefinesForMergedUV(texture, defines, key) {
  defines._needUVs = true;
  defines[key] = true;
  if (texture.optimizeUVAllocation && texture.getTextureMatrix().isIdentityAs3x2()) {
    defines[key + "DIRECTUV"] = texture.coordinatesIndex + 1;
    defines["MAINUV" + (texture.coordinatesIndex + 1)] = true;
  } else {
    defines[key + "DIRECTUV"] = 0;
  }
}
function BindTextureMatrix(texture, uniformBuffer, key) {
  const matrix = texture.getTextureMatrix();
  uniformBuffer.updateMatrix(key + "Matrix", matrix);
}
function PrepareAttributesForBakedVertexAnimation(attribs, mesh, defines) {
  const enabled = defines["BAKED_VERTEX_ANIMATION_TEXTURE"] && defines["INSTANCES"];
  if (enabled) {
    attribs.push("bakedVertexAnimationSettingsInstanced");
  }
}
function CopyBonesTransformationMatrices(source, target) {
  target.set(source);
  return target;
}
function BindBonesParameters(mesh, effect, prePassConfiguration) {
  if (!effect || !mesh) {
    return;
  }
  if (mesh.computeBonesUsingShaders && effect._bonesComputationForcedToCPU) {
    mesh.computeBonesUsingShaders = false;
  }
  if (mesh.useBones && mesh.computeBonesUsingShaders && mesh.skeleton) {
    const skeleton = mesh.skeleton;
    if (skeleton.isUsingTextureForMatrices && effect.getUniformIndex("boneTextureInfo") > -1) {
      const boneTexture = skeleton.getTransformMatrixTexture(mesh);
      effect.setTexture("boneSampler", boneTexture);
      effect.setFloat2("boneTextureInfo", skeleton._textureWidth, skeleton._textureHeight);
    } else {
      const matrices = skeleton.getTransformMatrices(mesh);
      if (matrices) {
        effect.setMatrices("mBones", matrices);
        if (prePassConfiguration && mesh.getScene().prePassRenderer && mesh.getScene().prePassRenderer.getIndex(2)) {
          if (!prePassConfiguration.previousBones[mesh.uniqueId]) {
            prePassConfiguration.previousBones[mesh.uniqueId] = matrices.slice();
          }
          effect.setMatrices("mPreviousBones", prePassConfiguration.previousBones[mesh.uniqueId]);
          CopyBonesTransformationMatrices(matrices, prePassConfiguration.previousBones[mesh.uniqueId]);
        }
      }
    }
  }
}
function BindLight(light, lightIndex, scene, effect, useSpecular, receiveShadows = true) {
  light._bindLight(lightIndex, scene, effect, useSpecular, receiveShadows);
}
var _NonLightVertexUniformBufferCount = 4;
var _LightBudgetWarnedEngines = /* @__PURE__ */ new WeakMap();
function GetSupportedSimultaneousLights(scene, maxSimultaneousLights) {
  const maxUniformBuffersPerShaderStage = scene.getEngine().getCaps().maxUniformBuffersPerShaderStage;
  if (maxUniformBuffersPerShaderStage == null) {
    return maxSimultaneousLights;
  }
  const supported = Math.max(maxUniformBuffersPerShaderStage - _NonLightVertexUniformBufferCount, 1);
  return Math.min(maxSimultaneousLights, supported);
}
function PrepareDefinesForCascadesUniformBuffers(scene, defines, lightCount) {
  const maxUniformBuffersPerShaderStage = scene.getEngine().getCaps().maxUniformBuffersPerShaderStage;
  let freeUniformBuffers = maxUniformBuffersPerShaderStage == null ? 0 : maxUniformBuffersPerShaderStage - _NonLightVertexUniformBufferCount - lightCount;
  for (let lightIndex = 0; lightIndex < lightCount; lightIndex++) {
    const useCascadesBuffer = !!defines["SHADOWCSM" + lightIndex] && freeUniformBuffers > 0;
    defines["SHADOWCSMUBO" + lightIndex] = useCascadesBuffer;
    if (useCascadesBuffer) {
      freeUniformBuffers--;
    }
  }
}
function WarnAboutClampedLights(engine, requested, supported, lightsInUse) {
  let warned = _LightBudgetWarnedEngines.get(engine);
  if (!warned) {
    warned = /* @__PURE__ */ new Set();
    _LightBudgetWarnedEngines.set(engine, warned);
  }
  if (warned.has(lightsInUse)) {
    return;
  }
  warned.add(lightsInUse);
  Logger.Warn(`maxSimultaneousLights is ${requested} but this engine supports at most ${supported} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${lightsInUse} lights affecting this mesh plus the scene, mesh, material and leftover buffers would need ${lightsInUse + _NonLightVertexUniformBufferCount} uniform buffers, over the device limit of ${engine.getCaps().maxUniformBuffersPerShaderStage} per shader stage. The light count has been clamped to ${supported}, so the extra lights will not contribute to the render. Set maxSimultaneousLights to ${supported} or less to silence this warning.`);
}
function BindLights(scene, mesh, effect, defines, maxSimultaneousLights = 4) {
  const len = Math.min(mesh.lightSources.length, maxSimultaneousLights);
  for (let i = 0; i < len; i++) {
    const light = mesh.lightSources[i];
    BindLight(light, i, scene, effect, typeof defines === "boolean" ? defines : defines["SPECULARTERM"], mesh.receiveShadows);
  }
}
function PrepareAttributesForBones(attribs, mesh, defines, fallbacks) {
  if (defines["NUM_BONE_INFLUENCERS"] > 0) {
    fallbacks.addCPUSkinningFallback(0, mesh);
    attribs.push(`matricesIndices`);
    attribs.push(`matricesWeights`);
    if (defines["NUM_BONE_INFLUENCERS"] > 4) {
      attribs.push(`matricesIndicesExtra`);
      attribs.push(`matricesWeightsExtra`);
    }
  }
}
function PrepareAttributesForInstances(attribs, defines) {
  if (defines["INSTANCES"] || defines["THIN_INSTANCES"]) {
    PushAttributesForInstances(attribs, !!defines["PREPASS_VELOCITY"] || !!defines["PREPASS_VELOCITY_LINEAR"]);
  }
  if (defines.INSTANCESCOLOR) {
    attribs.push(`instanceColor`);
  }
}
function HandleFallbacksForShadows(defines, fallbacks, maxSimultaneousLights = 4, rank = 0) {
  let lightFallbackRank = 0;
  for (let lightIndex = 0; lightIndex < maxSimultaneousLights; lightIndex++) {
    if (!defines["LIGHT" + lightIndex]) {
      break;
    }
    if (lightIndex > 0) {
      lightFallbackRank = rank + lightIndex;
      fallbacks.addFallback(lightFallbackRank, "LIGHT" + lightIndex);
    }
    if (!defines["SHADOWS"]) {
      if (defines["SHADOW" + lightIndex]) {
        fallbacks.addFallback(rank, "SHADOW" + lightIndex);
      }
      if (defines["SHADOWPCF" + lightIndex]) {
        fallbacks.addFallback(rank, "SHADOWPCF" + lightIndex);
      }
      if (defines["SHADOWPCSS" + lightIndex]) {
        fallbacks.addFallback(rank, "SHADOWPCSS" + lightIndex);
      }
      if (defines["SHADOWPOISSON" + lightIndex]) {
        fallbacks.addFallback(rank, "SHADOWPOISSON" + lightIndex);
      }
      if (defines["SHADOWESM" + lightIndex]) {
        fallbacks.addFallback(rank, "SHADOWESM" + lightIndex);
      }
      if (defines["SHADOWCLOSEESM" + lightIndex]) {
        fallbacks.addFallback(rank, "SHADOWCLOSEESM" + lightIndex);
      }
    }
  }
  return lightFallbackRank;
}
function GetFogState(mesh, scene) {
  return scene.fogEnabled && mesh.applyFog && scene.fogMode !== 0;
}
function PrepareDefinesForMisc(mesh, scene, useLogarithmicDepth, pointsCloud, fogEnabled, alphaTest, defines, applyDecalAfterDetail = false, useVertexPulling = false, renderingMesh, setVertexOutputInvariant) {
  var _a2;
  if (defines._areMiscDirty) {
    defines["LOGARITHMICDEPTH"] = useLogarithmicDepth;
    defines["POINTSIZE"] = pointsCloud;
    defines["FOG"] = fogEnabled && GetFogState(mesh, scene);
    defines["NONUNIFORMSCALING"] = mesh.nonUniformScaling;
    defines["ALPHATEST"] = alphaTest;
    defines["DECAL_AFTER_DETAIL"] = applyDecalAfterDetail;
    defines["USE_VERTEX_PULLING"] = useVertexPulling;
    defines["RIGHT_HANDED"] = scene.useRightHandedSystem;
    const indexBuffer = (_a2 = renderingMesh == null ? void 0 : renderingMesh.geometry) == null ? void 0 : _a2.getIndexBuffer();
    const isUnIndexed = renderingMesh ? renderingMesh.isUnIndexed : false;
    defines["VERTEX_PULLING_USE_INDEX_BUFFER"] = !!indexBuffer && !isUnIndexed;
    defines["VERTEX_PULLING_INDEX_BUFFER_32BITS"] = indexBuffer && !isUnIndexed ? indexBuffer.is32Bits : false;
    defines["VERTEXOUTPUT_INVARIANT"] = !!setVertexOutputInvariant;
  }
}
function AreLightsTexturesReady(scene, mesh, maxSimultaneousLights, disableLighting = false) {
  if (!scene.lightsEnabled || disableLighting) {
    return true;
  }
  const lights = mesh.lightSources;
  const count = Math.min(lights.length, maxSimultaneousLights);
  for (let i = 0; i < count; i++) {
    if (!lights[i].areLightTexturesReady()) {
      return false;
    }
  }
  return true;
}
function PrepareDefinesForLights(scene, mesh, defines, specularSupported, maxSimultaneousLights = 4, disableLighting = false) {
  if (!defines._areLightsDirty) {
    return defines._needNormals;
  }
  const requestedSimultaneousLights = maxSimultaneousLights;
  maxSimultaneousLights = GetSupportedSimultaneousLights(scene, maxSimultaneousLights);
  let lightIndex = 0;
  const state = {
    needNormals: defines._needNormals,
    // prevents overriding previous reflection or other needs for normals
    needRebuild: false,
    lightmapMode: false,
    shadowEnabled: false,
    specularEnabled: false
  };
  if (scene.lightsEnabled && !disableLighting) {
    if (mesh.lightSources.length > maxSimultaneousLights && maxSimultaneousLights < requestedSimultaneousLights) {
      WarnAboutClampedLights(scene.getEngine(), requestedSimultaneousLights, maxSimultaneousLights, Math.min(mesh.lightSources.length, requestedSimultaneousLights));
    }
    for (const light of mesh.lightSources) {
      PrepareDefinesForLight(scene, mesh, light, lightIndex, defines, specularSupported, state);
      lightIndex++;
      if (lightIndex === maxSimultaneousLights) {
        break;
      }
    }
  }
  defines["SPECULARTERM"] = state.specularEnabled;
  defines["SHADOWS"] = state.shadowEnabled;
  PrepareDefinesForCascadesUniformBuffers(scene, defines, lightIndex);
  const maxLightCount = Math.max(maxSimultaneousLights, defines["MAXLIGHTCOUNT"] || 0);
  for (let index = lightIndex; index < maxLightCount; index++) {
    if (defines["LIGHT" + index] !== void 0) {
      defines["LIGHT" + index] = false;
      defines["HEMILIGHT" + index] = false;
      defines["POINTLIGHT" + index] = false;
      defines["DIRLIGHT" + index] = false;
      defines["SPOTLIGHT" + index] = false;
      defines["AREALIGHT" + index] = false;
      defines["CLUSTLIGHT" + index] = false;
      defines["SHADOW" + index] = false;
      defines["SHADOWCSM" + index] = false;
      defines["SHADOWCSMDEBUG" + index] = false;
      defines["SHADOWCSMNUM_CASCADES" + index] = false;
      defines["SHADOWCSMUSESHADOWMAXZ" + index] = false;
      defines["SHADOWCSMNOBLEND" + index] = false;
      defines["SHADOWCSM_RIGHTHANDED" + index] = false;
      defines["SHADOWCSMUBO" + index] = false;
      defines["SHADOWPCF" + index] = false;
      defines["SHADOWPCSS" + index] = false;
      defines["SHADOWPOISSON" + index] = false;
      defines["SHADOWESM" + index] = false;
      defines["SHADOWCLOSEESM" + index] = false;
      defines["SHADOWCUBE" + index] = false;
      defines["SHADOWLOWQUALITY" + index] = false;
      defines["SHADOWMEDIUMQUALITY" + index] = false;
    }
  }
  defines["LIGHTCOUNT"] = lightIndex;
  defines["MAXLIGHTCOUNT"] = maxSimultaneousLights;
  const caps = scene.getEngine().getCaps();
  if (defines["SHADOWFLOAT"] === void 0) {
    state.needRebuild = true;
  }
  defines["SHADOWFLOAT"] = state.shadowEnabled && (caps.textureFloatRender && caps.textureFloatLinearFiltering || caps.textureHalfFloatRender && caps.textureHalfFloatLinearFiltering);
  defines["LIGHTMAPEXCLUDED"] = state.lightmapMode;
  if (state.needRebuild) {
    defines.rebuild();
  }
  return state.needNormals;
}
function PrepareDefinesForIBL(scene, reflectionTexture, defines, realTimeFiltering = false, realTimeFilteringQuality = 8, forceSHInVertex = false) {
  if (reflectionTexture && MaterialFlags.ReflectionTextureEnabled) {
    if (!reflectionTexture.isReadyOrNotBlocking()) {
      return false;
    }
    defines._needNormals = true;
    defines.REFLECTION = true;
    defines.GAMMAREFLECTION = reflectionTexture.gammaSpace;
    defines.RGBDREFLECTION = reflectionTexture.isRGBD;
    defines.LODINREFLECTIONALPHA = reflectionTexture.lodLevelInAlpha;
    defines.LINEARSPECULARREFLECTION = reflectionTexture.linearSpecularLOD;
    defines.USEIRRADIANCEMAP = false;
    defines.LODBASEDMICROSFURACE = scene.getEngine().getCaps().textureLOD;
    const engine = scene.getEngine();
    if (realTimeFiltering && realTimeFilteringQuality > 0) {
      defines.NUM_SAMPLES = "" + realTimeFilteringQuality;
      if (engine._features.needTypeSuffixInShaderConstants) {
        defines.NUM_SAMPLES = defines.NUM_SAMPLES + "u";
      }
      defines.REALTIME_FILTERING = true;
      if (scene.iblCdfGenerator) {
        defines.IBL_CDF_FILTERING = true;
      }
    } else {
      defines.REALTIME_FILTERING = false;
    }
    defines.INVERTCUBICMAP = reflectionTexture.coordinatesMode === 6;
    defines.REFLECTIONMAP_3D = reflectionTexture.isCube;
    defines.REFLECTIONMAP_OPPOSITEZ = defines.REFLECTIONMAP_3D && scene.useRightHandedSystem ? !reflectionTexture.invertZ : reflectionTexture.invertZ;
    defines.REFLECTIONMAP_CUBIC = false;
    defines.REFLECTIONMAP_EXPLICIT = false;
    defines.REFLECTIONMAP_PLANAR = false;
    defines.REFLECTIONMAP_PROJECTION = false;
    defines.REFLECTIONMAP_SKYBOX = false;
    defines.REFLECTIONMAP_SPHERICAL = false;
    defines.REFLECTIONMAP_EQUIRECTANGULAR = false;
    defines.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = false;
    defines.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = false;
    switch (reflectionTexture.coordinatesMode) {
      case 0:
        defines.REFLECTIONMAP_EXPLICIT = true;
        break;
      case 2:
        defines.REFLECTIONMAP_PLANAR = true;
        break;
      case 4:
        defines.REFLECTIONMAP_PROJECTION = true;
        break;
      case 5:
        defines.REFLECTIONMAP_SKYBOX = true;
        break;
      case 1:
        defines.REFLECTIONMAP_SPHERICAL = true;
        break;
      case 7:
        defines.REFLECTIONMAP_EQUIRECTANGULAR = true;
        break;
      case 8:
        defines.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = true;
        break;
      case 9:
        defines.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = true;
        break;
      case 3:
      case 6:
      default:
        defines.REFLECTIONMAP_CUBIC = true;
        defines.USE_LOCAL_REFLECTIONMAP_CUBIC = reflectionTexture.boundingBoxSize ? true : false;
        break;
    }
    if (reflectionTexture.coordinatesMode !== 5) {
      if (reflectionTexture.irradianceTexture) {
        defines.USEIRRADIANCEMAP = true;
        defines.USESPHERICALFROMREFLECTIONMAP = false;
        defines.USESPHERICALINVERTEX = false;
        if (reflectionTexture.irradianceTexture._dominantDirection) {
          defines.USE_IRRADIANCE_DOMINANT_DIRECTION = true;
        } else {
          defines.USE_IRRADIANCE_DOMINANT_DIRECTION = false;
        }
      } else if (reflectionTexture.isCube) {
        defines.USESPHERICALFROMREFLECTIONMAP = true;
        defines.USEIRRADIANCEMAP = false;
        defines.USE_IRRADIANCE_DOMINANT_DIRECTION = false;
        defines.USESPHERICALINVERTEX = forceSHInVertex;
      }
    }
  } else {
    defines.REFLECTION = false;
    defines.REFLECTIONMAP_3D = false;
    defines.REFLECTIONMAP_SPHERICAL = false;
    defines.REFLECTIONMAP_PLANAR = false;
    defines.REFLECTIONMAP_CUBIC = false;
    defines.USE_LOCAL_REFLECTIONMAP_CUBIC = false;
    defines.REFLECTIONMAP_PROJECTION = false;
    defines.REFLECTIONMAP_SKYBOX = false;
    defines.REFLECTIONMAP_EXPLICIT = false;
    defines.REFLECTIONMAP_EQUIRECTANGULAR = false;
    defines.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = false;
    defines.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = false;
    defines.INVERTCUBICMAP = false;
    defines.USESPHERICALFROMREFLECTIONMAP = false;
    defines.USEIRRADIANCEMAP = false;
    defines.USE_IRRADIANCE_DOMINANT_DIRECTION = false;
    defines.USESPHERICALINVERTEX = false;
    defines.REFLECTIONMAP_OPPOSITEZ = false;
    defines.LODINREFLECTIONALPHA = false;
    defines.GAMMAREFLECTION = false;
    defines.RGBDREFLECTION = false;
    defines.LINEARSPECULARREFLECTION = false;
  }
  return true;
}
function PrepareDefinesForLight(scene, mesh, light, lightIndex, defines, specularSupported, state) {
  state.needNormals = true;
  if (defines["LIGHT" + lightIndex] === void 0) {
    state.needRebuild = true;
  }
  defines["LIGHT" + lightIndex] = true;
  defines["SPOTLIGHT" + lightIndex] = false;
  defines["HEMILIGHT" + lightIndex] = false;
  defines["POINTLIGHT" + lightIndex] = false;
  defines["DIRLIGHT" + lightIndex] = false;
  defines["AREALIGHT" + lightIndex] = false;
  defines["CLUSTLIGHT" + lightIndex] = false;
  light.prepareLightSpecificDefines(defines, lightIndex);
  defines["LIGHT_FALLOFF_PHYSICAL" + lightIndex] = false;
  defines["LIGHT_FALLOFF_GLTF" + lightIndex] = false;
  defines["LIGHT_FALLOFF_STANDARD" + lightIndex] = false;
  switch (light.falloffType) {
    case LightConstants.FALLOFF_GLTF:
      defines["LIGHT_FALLOFF_GLTF" + lightIndex] = true;
      break;
    case LightConstants.FALLOFF_PHYSICAL:
      defines["LIGHT_FALLOFF_PHYSICAL" + lightIndex] = true;
      break;
    case LightConstants.FALLOFF_STANDARD:
      defines["LIGHT_FALLOFF_STANDARD" + lightIndex] = true;
      break;
  }
  if (specularSupported && !light.specular.equalsFloats(0, 0, 0)) {
    state.specularEnabled = true;
  }
  defines["SHADOW" + lightIndex] = false;
  defines["SHADOWCSM" + lightIndex] = false;
  defines["SHADOWCSMDEBUG" + lightIndex] = false;
  defines["SHADOWCSMNUM_CASCADES" + lightIndex] = false;
  defines["SHADOWCSMUSESHADOWMAXZ" + lightIndex] = false;
  defines["SHADOWCSMNOBLEND" + lightIndex] = false;
  defines["SHADOWCSM_RIGHTHANDED" + lightIndex] = false;
  defines["SHADOWCSMUBO" + lightIndex] = false;
  defines["SHADOWPCF" + lightIndex] = false;
  defines["SHADOWPCSS" + lightIndex] = false;
  defines["SHADOWPOISSON" + lightIndex] = false;
  defines["SHADOWESM" + lightIndex] = false;
  defines["SHADOWCLOSEESM" + lightIndex] = false;
  defines["SHADOWCUBE" + lightIndex] = false;
  defines["SHADOWLOWQUALITY" + lightIndex] = false;
  defines["SHADOWMEDIUMQUALITY" + lightIndex] = false;
  if (mesh && mesh.receiveShadows && scene.shadowsEnabled && light.shadowEnabled) {
    const shadowGenerator = light.getShadowGenerator(scene.activeCamera) ?? light.getShadowGenerator();
    if (shadowGenerator) {
      const shadowMap = shadowGenerator.getShadowMap();
      if (shadowMap) {
        if (shadowMap.renderList && shadowMap.renderList.length > 0) {
          state.shadowEnabled = true;
          shadowGenerator.prepareDefines(defines, lightIndex);
        }
      }
    }
  }
  if (light.lightmapMode != LightConstants.LIGHTMAP_DEFAULT) {
    state.lightmapMode = true;
    defines["LIGHTMAPEXCLUDED" + lightIndex] = true;
    defines["LIGHTMAPNOSPECULAR" + lightIndex] = light.lightmapMode == LightConstants.LIGHTMAP_SHADOWSONLY;
  } else {
    defines["LIGHTMAPEXCLUDED" + lightIndex] = false;
    defines["LIGHTMAPNOSPECULAR" + lightIndex] = false;
  }
}
function PrepareDefinesForFrameBoundValues(scene, engine, material, defines, useInstances, useClipPlane = null, useThinInstances = false) {
  let changed = PrepareDefinesForCamera(scene, defines);
  if (useClipPlane !== false) {
    changed = PrepareDefinesForClipPlanes(material, scene, defines);
  }
  if (defines["DEPTHPREPASS"] !== !engine.getColorWrite()) {
    defines["DEPTHPREPASS"] = !defines["DEPTHPREPASS"];
    changed = true;
  }
  if (defines["INSTANCES"] !== useInstances) {
    defines["INSTANCES"] = useInstances;
    changed = true;
  }
  if (defines["THIN_INSTANCES"] !== useThinInstances) {
    defines["THIN_INSTANCES"] = useThinInstances;
    changed = true;
  }
  if (changed) {
    defines.markAsUnprocessed();
  }
}
var _BoneUniformBaseReserve = 40;
var _BoneUniformMultiviewReserve = 64;
var _BoneUniformBudgetCheckedSignature = /* @__PURE__ */ new WeakMap();
var _BoneUniformBudgetWarnedSkeletons = /* @__PURE__ */ new WeakSet();
function PrepareDefinesForBones(mesh, defines) {
  if (mesh.useBones && mesh.computeBonesUsingShaders && mesh.skeleton) {
    defines["NUM_BONE_INFLUENCERS"] = mesh.numBoneInfluencers;
    const materialSupportsBoneTexture = defines["BONETEXTURE"] !== void 0;
    if (mesh.skeleton.isUsingTextureForMatrices && materialSupportsBoneTexture) {
      defines["BONETEXTURE"] = true;
    } else {
      defines["BonesPerMesh"] = mesh.skeleton.bones.length + 1;
      defines["BONETEXTURE"] = materialSupportsBoneTexture ? false : void 0;
      const scene = mesh.getScene();
      const prePassRenderer = scene.prePassRenderer;
      if (prePassRenderer && prePassRenderer.enabled) {
        const nonExcluded = prePassRenderer.excludedSkinnedMesh.indexOf(mesh) === -1;
        defines["BONES_VELOCITY_ENABLED"] = nonExcluded;
      }
      const isMultiview = defines["MULTIVIEW"] === true;
      const signature = defines["BonesPerMesh"] * 2 + (isMultiview ? 1 : 0);
      if (_BoneUniformBudgetCheckedSignature.get(mesh.skeleton) !== signature) {
        _BoneUniformBudgetCheckedSignature.set(mesh.skeleton, signature);
        const maxVertexUniformVectors = scene.getEngine().getCaps().maxVertexUniformVectors;
        if (maxVertexUniformVectors && !_BoneUniformBudgetWarnedSkeletons.has(mesh.skeleton)) {
          const boneUniformVectors = defines["BonesPerMesh"] * 4;
          const reservedVertexUniforms = isMultiview ? _BoneUniformMultiviewReserve : _BoneUniformBaseReserve;
          const available = Math.max(maxVertexUniformVectors - reservedVertexUniforms, 0);
          if (boneUniformVectors > available || isMultiview && boneUniformVectors * 3 > maxVertexUniformVectors) {
            _BoneUniformBudgetWarnedSkeletons.add(mesh.skeleton);
            Logger.Warn(`Skeleton "${mesh.skeleton.name}": ${mesh.skeleton.bones.length} bones stored as vertex uniforms use ${boneUniformVectors} of ~${available} usable uniform vectors${isMultiview ? " (multiview)" : ""} on a device reporting ${maxVertexUniformVectors}. This can exceed the GPU vertex-uniform limit and make the mesh silently fail to render. Set skeleton.useTextureToStoreBoneMatrices = true to store bone matrices in a texture.`);
          }
        }
      }
    }
  } else {
    defines["NUM_BONE_INFLUENCERS"] = 0;
    defines["BonesPerMesh"] = 0;
    if (defines["BONETEXTURE"] !== void 0) {
      defines["BONETEXTURE"] = false;
    }
  }
}
function PrepareDefinesForMorphTargets(mesh, defines) {
  const manager = mesh.morphTargetManager;
  if (manager) {
    defines["MORPHTARGETS_UV"] = manager.supportsUVs && defines["UV1"];
    defines["MORPHTARGETS_UV2"] = manager.supportsUV2s && defines["UV2"];
    defines["MORPHTARGETS_TANGENT"] = manager.supportsTangents && defines["TANGENT"];
    defines["MORPHTARGETS_NORMAL"] = manager.supportsNormals && defines["NORMAL"];
    defines["MORPHTARGETS_POSITION"] = manager.supportsPositions;
    defines["MORPHTARGETS_COLOR"] = manager.supportsColors;
    defines["MORPHTARGETTEXTURE_HASUVS"] = manager.hasUVs;
    defines["MORPHTARGETTEXTURE_HASUV2S"] = manager.hasUV2s;
    defines["MORPHTARGETTEXTURE_HASTANGENTS"] = manager.hasTangents;
    defines["MORPHTARGETTEXTURE_HASNORMALS"] = manager.hasNormals;
    defines["MORPHTARGETTEXTURE_HASPOSITIONS"] = manager.hasPositions;
    defines["MORPHTARGETTEXTURE_HASCOLORS"] = manager.hasColors;
    defines["NUM_MORPH_INFLUENCERS"] = manager.numMaxInfluencers || manager.numInfluencers;
    defines["MORPHTARGETS"] = defines["NUM_MORPH_INFLUENCERS"] > 0;
    defines["MORPHTARGETS_TEXTURE"] = manager.isUsingTextureForTargets;
  } else {
    defines["MORPHTARGETS_UV"] = false;
    defines["MORPHTARGETS_UV2"] = false;
    defines["MORPHTARGETS_TANGENT"] = false;
    defines["MORPHTARGETS_NORMAL"] = false;
    defines["MORPHTARGETS_POSITION"] = false;
    defines["MORPHTARGETS_COLOR"] = false;
    defines["MORPHTARGETTEXTURE_HASUVS"] = false;
    defines["MORPHTARGETTEXTURE_HASUV2S"] = false;
    defines["MORPHTARGETTEXTURE_HASTANGENTS"] = false;
    defines["MORPHTARGETTEXTURE_HASNORMALS"] = false;
    defines["MORPHTARGETTEXTURE_HASPOSITIONS"] = false;
    defines["MORPHTARGETTEXTURE_HAS_COLORS"] = false;
    defines["MORPHTARGETS"] = false;
    defines["NUM_MORPH_INFLUENCERS"] = 0;
  }
}
function PrepareDefinesForBakedVertexAnimation(mesh, defines) {
  const manager = mesh.bakedVertexAnimationManager;
  defines["BAKED_VERTEX_ANIMATION_TEXTURE"] = manager && manager.isEnabled ? true : false;
}
function PrepareDefinesForAttributes(mesh, defines, useVertexColor, useBones, useMorphTargets = false, useVertexAlpha = true, useBakedVertexAnimation = true) {
  if (!defines._areAttributesDirty && defines._needNormals === defines._normals && defines._needUVs === defines._uvs) {
    return false;
  }
  defines._normals = defines._needNormals;
  defines._uvs = defines._needUVs;
  defines["NORMAL"] = defines._needNormals && mesh.isVerticesDataPresent(`normal`);
  if (defines._needNormals && mesh.isVerticesDataPresent(`tangent`)) {
    defines["TANGENT"] = true;
  }
  for (let i = 1; i <= 6; ++i) {
    defines["UV" + i] = defines._needUVs ? mesh.isVerticesDataPresent(`uv${i === 1 ? "" : i}`) : false;
  }
  if (useVertexColor) {
    const hasVertexColors = mesh.useVertexColors && mesh.isVerticesDataPresent(`color`);
    defines["VERTEXCOLOR"] = hasVertexColors;
    defines["VERTEXALPHA"] = mesh.hasVertexAlpha && hasVertexColors && useVertexAlpha;
  }
  if (mesh.isVerticesDataPresent(`instanceColor`) && (mesh.hasInstances || mesh.hasThinInstances)) {
    defines["INSTANCESCOLOR"] = true;
  }
  if (useBones) {
    PrepareDefinesForBones(mesh, defines);
  }
  if (useMorphTargets) {
    PrepareDefinesForMorphTargets(mesh, defines);
  }
  if (useBakedVertexAnimation) {
    PrepareDefinesForBakedVertexAnimation(mesh, defines);
  }
  return true;
}
function PrepareDefinesForMultiview(scene, defines) {
  if (scene.activeCamera) {
    const previousMultiview = defines.MULTIVIEW;
    defines.MULTIVIEW = scene.activeCamera.outputRenderTarget !== null && scene.activeCamera.outputRenderTarget.getViewCount() > 1;
    if (defines.MULTIVIEW != previousMultiview) {
      defines.markAsUnprocessed();
    }
  }
}
function PrepareDefinesForOIT(scene, defines, needAlphaBlending) {
  const previousDefine = defines.ORDER_INDEPENDENT_TRANSPARENCY;
  const previousDefine16Bits = defines.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
  defines.ORDER_INDEPENDENT_TRANSPARENCY = scene.useOrderIndependentTransparency && needAlphaBlending;
  defines.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !scene.getEngine().getCaps().textureFloatLinearFiltering;
  if (previousDefine !== defines.ORDER_INDEPENDENT_TRANSPARENCY || previousDefine16Bits !== defines.ORDER_INDEPENDENT_TRANSPARENCY_16BITS) {
    defines.markAsUnprocessed();
  }
}
function PrepareDefinesForPrePass(scene, defines, canRenderToMRT) {
  const previousPrePass = defines.PREPASS;
  if (!defines._arePrePassDirty) {
    return;
  }
  const texturesList = [
    {
      type: 1,
      define: "PREPASS_POSITION",
      index: "PREPASS_POSITION_INDEX"
    },
    {
      type: 9,
      define: "PREPASS_LOCAL_POSITION",
      index: "PREPASS_LOCAL_POSITION_INDEX"
    },
    {
      type: 2,
      define: "PREPASS_VELOCITY",
      index: "PREPASS_VELOCITY_INDEX"
    },
    {
      type: 11,
      define: "PREPASS_VELOCITY_LINEAR",
      index: "PREPASS_VELOCITY_LINEAR_INDEX"
    },
    {
      type: 3,
      define: "PREPASS_REFLECTIVITY",
      index: "PREPASS_REFLECTIVITY_INDEX"
    },
    {
      type: 0,
      define: "PREPASS_IRRADIANCE_LEGACY",
      index: "PREPASS_IRRADIANCE_LEGACY_INDEX"
    },
    {
      type: 7,
      define: "PREPASS_ALBEDO_SQRT",
      index: "PREPASS_ALBEDO_SQRT_INDEX"
    },
    {
      type: 5,
      define: "PREPASS_DEPTH",
      index: "PREPASS_DEPTH_INDEX"
    },
    {
      type: 10,
      define: "PREPASS_SCREENSPACE_DEPTH",
      index: "PREPASS_SCREENSPACE_DEPTH_INDEX"
    },
    {
      type: 6,
      define: "PREPASS_NORMAL",
      index: "PREPASS_NORMAL_INDEX"
    },
    {
      type: 8,
      define: "PREPASS_WORLD_NORMAL",
      index: "PREPASS_WORLD_NORMAL_INDEX"
    },
    {
      type: 14,
      define: "PREPASS_IRRADIANCE",
      index: "PREPASS_IRRADIANCE_INDEX"
    }
  ];
  if (scene.prePassRenderer && scene.prePassRenderer.enabled && canRenderToMRT) {
    defines.PREPASS = true;
    defines.SCENE_MRT_COUNT = scene.prePassRenderer.mrtCount;
    defines.PREPASS_NORMAL_WORLDSPACE = scene.prePassRenderer.generateNormalsInWorldSpace;
    defines.PREPASS_COLOR = true;
    defines.PREPASS_COLOR_INDEX = 0;
    for (let i = 0; i < texturesList.length; i++) {
      const index = scene.prePassRenderer.getIndex(texturesList[i].type);
      if (index !== -1) {
        defines[texturesList[i].define] = true;
        defines[texturesList[i].index] = index;
      } else {
        defines[texturesList[i].define] = false;
      }
    }
  } else {
    defines.PREPASS = false;
    for (let i = 0; i < texturesList.length; i++) {
      defines[texturesList[i].define] = false;
    }
  }
  if (defines.PREPASS != previousPrePass) {
    defines.markAsUnprocessed();
    defines.markAsImageProcessingDirty();
  }
}
function PrepareDefinesForCamera(scene, defines) {
  let changed = false;
  if (scene.activeCamera) {
    const wasOrtho = defines["CAMERA_ORTHOGRAPHIC"] ? 1 : 0;
    const wasPersp = defines["CAMERA_PERSPECTIVE"] ? 1 : 0;
    const isOrtho = scene.activeCamera.mode === 1 ? 1 : 0;
    const isPersp = scene.activeCamera.mode === 0 ? 1 : 0;
    if (wasOrtho ^ isOrtho || wasPersp ^ isPersp) {
      defines["CAMERA_ORTHOGRAPHIC"] = isOrtho === 1;
      defines["CAMERA_PERSPECTIVE"] = isPersp === 1;
      changed = true;
    }
  }
  return changed;
}
function PrepareUniformsAndSamplersForLight(lightIndex, uniformsList, samplersList, projectedLightTexture, uniformBuffersList = null, updateOnlyBuffersList = false, iesLightTexture = false, clusteredLightTextures = false, rectAreaLightTexture = false, clusteredLightStorageBuffer = false, cascadesUniformBuffer = false) {
  if (uniformBuffersList) {
    uniformBuffersList.push("Light" + lightIndex);
    if (cascadesUniformBuffer) {
      uniformBuffersList.push("cascades" + lightIndex);
    }
  }
  if (updateOnlyBuffersList) {
    return;
  }
  uniformsList.push("vLightData" + lightIndex, "vLightDiffuse" + lightIndex, "vLightSpecular" + lightIndex, "vLightDirection" + lightIndex, "vLightWidth" + lightIndex, "vLightHeight" + lightIndex, "vLightFalloff" + lightIndex, "vLightGround" + lightIndex, "vSliceData" + lightIndex, "vSliceRanges" + lightIndex, "lightMatrix" + lightIndex, "shadowsInfo" + lightIndex, "depthValues" + lightIndex);
  samplersList.push("shadowTexture" + lightIndex);
  samplersList.push("depthTexture" + lightIndex);
  uniformsList.push("viewFrustumZ" + lightIndex, "cascadeBlendFactor" + lightIndex, "lightSizeUVCorrection" + lightIndex, "depthCorrection" + lightIndex, "penumbraDarkness" + lightIndex, "frustumLengths" + lightIndex);
  if (projectedLightTexture) {
    samplersList.push("projectionLightTexture" + lightIndex);
    uniformsList.push("textureProjectionMatrix" + lightIndex);
  }
  if (iesLightTexture) {
    samplersList.push("iesLightTexture" + lightIndex);
  }
  if (rectAreaLightTexture) {
    samplersList.push("rectAreaLightEmissionTexture" + lightIndex);
  }
  if (clusteredLightTextures) {
    samplersList.push("lightDataTexture" + lightIndex);
    if (!clusteredLightStorageBuffer) {
      samplersList.push("tileMaskTexture" + lightIndex);
    }
  }
}
function PrepareUniformsAndSamplersForIBL(uniformsList, samplersList, useSH) {
  const iblUniforms = [
    "vReflectionMicrosurfaceInfos",
    "vReflectionDominantDirection",
    "reflectionMatrix",
    "vReflectionInfos",
    "vReflectionPosition",
    "vReflectionSize",
    "vReflectionColor",
    "vReflectionFilteringInfo"
  ];
  if (useSH) {
    iblUniforms.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSphericalL20", "vSphericalL21", "vSphericalL22");
  }
  uniformsList.push(...iblUniforms);
  const iblSamplers = ["reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler"];
  samplersList.push(...iblSamplers);
}
function PrepareUniformsAndSamplersList(uniformsListOrOptions, samplersList, defines, maxSimultaneousLights = 4) {
  let uniformsList;
  let uniformBuffersList;
  let shaderLanguage = null;
  if (uniformsListOrOptions.uniformsNames) {
    const options = uniformsListOrOptions;
    uniformsList = options.uniformsNames;
    uniformBuffersList = options.uniformBuffersNames;
    samplersList = options.samplers;
    defines = options.defines;
    maxSimultaneousLights = options.maxSimultaneousLights || 0;
    shaderLanguage = options.shaderLanguage ?? null;
  } else {
    uniformsList = uniformsListOrOptions;
    if (!samplersList) {
      samplersList = [];
    }
  }
  for (let lightIndex = 0; lightIndex < maxSimultaneousLights; lightIndex++) {
    if (!defines["LIGHT" + lightIndex]) {
      break;
    }
    PrepareUniformsAndSamplersForLight(lightIndex, uniformsList, samplersList, defines["PROJECTEDLIGHTTEXTURE" + lightIndex], uniformBuffersList, false, defines["IESLIGHTTEXTURE" + lightIndex], defines["CLUSTLIGHT" + lightIndex], defines["RECTAREALIGHTEMISSIONTEXTURE" + lightIndex], shaderLanguage === 1, !!defines["SHADOWCSMUBO" + lightIndex]);
  }
  if (defines["NUM_MORPH_INFLUENCERS"]) {
    uniformsList.push("morphTargetInfluences");
    uniformsList.push("morphTargetCount");
  }
  if (defines["BAKED_VERTEX_ANIMATION_TEXTURE"]) {
    uniformsList.push("bakedVertexAnimationSettings");
    uniformsList.push("bakedVertexAnimationTextureSizeInverted");
    uniformsList.push("bakedVertexAnimationTime");
    samplersList.push("bakedVertexAnimationTexture");
  }
}
function PrepareUniformLayoutForIBL(ubo, supportTextureInfo = false, supportLocalProjection = false, usePBR = false, supportSH = false, useColor = false) {
  ubo.addUniform("vReflectionInfos", 2);
  ubo.addUniform("reflectionMatrix", 16);
  if (supportTextureInfo) {
    ubo.addUniform("vReflectionMicrosurfaceInfos", 3);
  }
  if (supportLocalProjection) {
    ubo.addUniform("vReflectionPosition", 3);
    ubo.addUniform("vReflectionSize", 3);
  }
  if (usePBR) {
    ubo.addUniform("vReflectionFilteringInfo", 2);
    ubo.addUniform("vReflectionDominantDirection", 3);
  }
  if (useColor) {
    ubo.addUniform("vReflectionColor", 3);
  }
  if (supportSH) {
    ubo.addUniform("vSphericalL00", 3);
    ubo.addUniform("vSphericalL1_1", 3);
    ubo.addUniform("vSphericalL10", 3);
    ubo.addUniform("vSphericalL11", 3);
    ubo.addUniform("vSphericalL2_2", 3);
    ubo.addUniform("vSphericalL2_1", 3);
    ubo.addUniform("vSphericalL20", 3);
    ubo.addUniform("vSphericalL21", 3);
    ubo.addUniform("vSphericalL22", 3);
    ubo.addUniform("vSphericalX", 3);
    ubo.addUniform("vSphericalY", 3);
    ubo.addUniform("vSphericalZ", 3);
    ubo.addUniform("vSphericalXX_ZZ", 3);
    ubo.addUniform("vSphericalYY_ZZ", 3);
    ubo.addUniform("vSphericalZZ", 3);
    ubo.addUniform("vSphericalXY", 3);
    ubo.addUniform("vSphericalYZ", 3);
    ubo.addUniform("vSphericalZX", 3);
  }
}

// node_modules/@babylonjs/core/Maths/math.functions.js
var MathHelpers = (() => {
  var _a2;
  let _staticExtraInitializers = [];
  let _static_extractMinAndMaxIndexed_decorators;
  let _static_extractMinAndMax_decorators;
  return _a2 = class MathHelpers {
    static extractMinAndMaxIndexed(positions, indices, indexStart, indexCount, minimum, maximum) {
      for (let index = indexStart; index < indexStart + indexCount; index++) {
        const offset = indices[index] * 3;
        const x = positions[offset];
        const y = positions[offset + 1];
        const z = positions[offset + 2];
        minimum.minimizeInPlaceFromFloats(x, y, z);
        maximum.maximizeInPlaceFromFloats(x, y, z);
      }
    }
    static extractMinAndMax(positions, start, count, stride, minimum, maximum) {
      for (let index = start, offset = start * stride; index < start + count; index++, offset += stride) {
        const x = positions[offset];
        const y = positions[offset + 1];
        const z = positions[offset + 2];
        minimum.minimizeInPlaceFromFloats(x, y, z);
        maximum.maximizeInPlaceFromFloats(x, y, z);
      }
    }
  }, (() => {
    const _metadata = typeof Symbol === "function" && Symbol.metadata ? /* @__PURE__ */ Object.create(null) : void 0;
    _static_extractMinAndMaxIndexed_decorators = [nativeOverride.filter((...args) => !Array.isArray(args[0]) && !Array.isArray(args[1]))];
    _static_extractMinAndMax_decorators = [nativeOverride.filter((...args) => !Array.isArray(args[0]))];
    __esDecorate(_a2, null, _static_extractMinAndMaxIndexed_decorators, { kind: "method", name: "extractMinAndMaxIndexed", static: true, private: false, access: { has: (obj) => "extractMinAndMaxIndexed" in obj, get: (obj) => obj.extractMinAndMaxIndexed }, metadata: _metadata }, null, _staticExtraInitializers);
    __esDecorate(_a2, null, _static_extractMinAndMax_decorators, { kind: "method", name: "extractMinAndMax", static: true, private: false, access: { has: (obj) => "extractMinAndMax" in obj, get: (obj) => obj.extractMinAndMax }, metadata: _metadata }, null, _staticExtraInitializers);
    if (_metadata) Object.defineProperty(_a2, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
    __runInitializers(_a2, _staticExtraInitializers);
  })(), _a2;
})();
function extractMinAndMaxIndexed(positions, indices, indexStart, indexCount, bias = null) {
  const minimum = new Vector3(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
  const maximum = new Vector3(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
  MathHelpers.extractMinAndMaxIndexed(positions, indices, indexStart, indexCount, minimum, maximum);
  if (bias) {
    minimum.x -= minimum.x * bias.x + bias.y;
    minimum.y -= minimum.y * bias.x + bias.y;
    minimum.z -= minimum.z * bias.x + bias.y;
    maximum.x += maximum.x * bias.x + bias.y;
    maximum.y += maximum.y * bias.x + bias.y;
    maximum.z += maximum.z * bias.x + bias.y;
  }
  return {
    minimum,
    maximum
  };
}
function extractMinAndMax(positions, start, count, bias = null, stride) {
  const minimum = new Vector3(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
  const maximum = new Vector3(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
  if (!stride) {
    stride = 3;
  }
  MathHelpers.extractMinAndMax(positions, start, count, stride, minimum, maximum);
  if (bias) {
    minimum.x -= minimum.x * bias.x + bias.y;
    minimum.y -= minimum.y * bias.x + bias.y;
    minimum.z -= minimum.z * bias.x + bias.y;
    maximum.x += maximum.x * bias.x + bias.y;
    maximum.y += maximum.y * bias.x + bias.y;
    maximum.z += maximum.z * bias.x + bias.y;
  }
  return {
    minimum,
    maximum
  };
}

// node_modules/@babylonjs/core/Meshes/subMesh.pure.js
var _a;
var SubMesh = class _SubMesh {
  /**
   * Gets material defines used by the effect associated to the sub mesh
   */
  get materialDefines() {
    var _a2;
    const defines = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : (_a2 = this._getDrawWrapper()) == null ? void 0 : _a2.defines;
    return typeof defines === "string" ? null : defines;
  }
  /**
   * Sets material defines used by the effect associated to the sub mesh
   */
  set materialDefines(defines) {
    const drawWrapper = this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, true);
    drawWrapper.defines = defines;
  }
  /**
   * @internal
   */
  _getDrawWrapper(passId, createIfNotExisting = false) {
    passId = passId ?? this._engine.currentRenderPassId;
    let drawWrapper = this._drawWrappers[passId];
    if (!drawWrapper && createIfNotExisting) {
      this._drawWrappers[passId] = drawWrapper = new DrawWrapper(this._mesh.getScene().getEngine());
    }
    return drawWrapper;
  }
  /**
   * Makes the draw of this sub mesh in a render pass read its arguments from a buffer filled on the GPU (by a compute shader that
   * culls instances, for example) instead of the arguments of the CPU. WebGPU only.
   *
   * The buffer stays the application's: it is never written into nor released here. It holds the arguments of drawIndexedIndirect
   * for an indexed draw (indexCount, instanceCount and firstIndex as u32, baseVertex as i32, firstInstance as u32) or of drawIndirect
   * otherwise (vertexCount, instanceCount, firstVertex and firstInstance, as u32). A firstInstance other than 0 needs the device to be
   * created with the indirect-first-instance feature (engine.enabledExtensions), not only an adapter that supports it.
   *
   * Each draw of the sub mesh in the pass takes the binding, whatever draw context it goes through: the sub mesh's own, the one
   * a material shares between its meshes, or a ShadowDepthWrapper's. Passes without a binding draw with the CPU arguments, as
   * before: the arguments of a camera's pass never reach the shadow maps, which need bindings of their own. A new buffer or offset
   * records the draw's bundle again; new contents written into the same buffer do not. A snapshot (snapshotRendering) must be
   * recorded again after a binding changes. The binding of a pass goes with its render pass id (releaseRenderPassId).
   * @param buffer the buffer of the arguments (created with the indirect usage), or null to clear the binding of the pass
   * @param byteOffset the offset of the arguments in the buffer, in bytes (a multiple of 4)
   * @param renderPassId the render pass of the binding: camera.renderPassId for a camera, the renderPassIds of a shadow map for a shadow
   * generator. It is required: a camera rendering to the main framebuffer uses its own render pass id, not 0
   */
  setIndirectDrawBuffer(buffer, byteOffset, renderPassId) {
    var _a2;
    if (buffer) {
      (this._indirectDrawBuffers ?? (this._indirectDrawBuffers = /* @__PURE__ */ new Map())).set(renderPassId, { buffer, byteOffset });
    } else {
      (_a2 = this._indirectDrawBuffers) == null ? void 0 : _a2.delete(renderPassId);
    }
  }
  /**
   * @internal
   */
  _removeDrawWrapper(passId, disposeWrapper = true, immediate = false) {
    var _a2;
    if (disposeWrapper) {
      (_a2 = this._drawWrappers[passId]) == null ? void 0 : _a2.dispose(immediate);
    }
    this._drawWrappers[passId] = void 0;
    this._currentMaterials[passId] = void 0;
  }
  /**
   * Gets associated (main) effect (possibly the effect override if defined)
   */
  get effect() {
    var _a2;
    return this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.effect : ((_a2 = this._getDrawWrapper()) == null ? void 0 : _a2.effect) ?? null;
  }
  /** @internal */
  get _drawWrapper() {
    return this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, true);
  }
  /** @internal */
  get _drawWrapperOverride() {
    return this._mainDrawWrapperOverride;
  }
  /**
   * @internal
   */
  _setMainDrawWrapperOverride(wrapper) {
    this._mainDrawWrapperOverride = wrapper;
  }
  /** Invalidates vertex bindings for submesh- and material-owned draws without releasing their resources. @internal */
  _invalidateVertexBuffers() {
    var _a2, _b, _c, _d, _e;
    for (const drawWrapper of this._drawWrappers) {
      (_b = (_a2 = drawWrapper == null ? void 0 : drawWrapper.drawContext) == null ? void 0 : _a2._invalidateVertexBuffers) == null ? void 0 : _b.call(_a2);
    }
    (_e = (_d = (_c = this._mainDrawWrapperOverride) == null ? void 0 : _c.drawContext) == null ? void 0 : _d._invalidateVertexBuffers) == null ? void 0 : _e.call(_d);
    const scene = this._mesh.getScene();
    this._invalidateMaterialVertexBuffers(this._renderingMesh.material ?? (scene._hasDefaultMaterial ? scene.defaultMaterial : null));
    const passMaterials = this._renderingMesh._internalAbstractMeshDataInfo._materialForRenderPass;
    if (passMaterials) {
      for (const material of passMaterials) {
        this._invalidateMaterialVertexBuffers(material);
      }
    }
  }
  _invalidateMaterialVertexBuffers(material) {
    var _a2, _b, _c;
    if (material && this._isMultiMaterial(material)) {
      material = material.getSubMaterial(this.materialIndex);
    }
    if (material) {
      if (!material._storeEffectOnSubMeshes) {
        (_b = (_a2 = material._getDrawWrapper().drawContext) == null ? void 0 : _a2._invalidateVertexBuffers) == null ? void 0 : _b.call(_a2);
      }
      (_c = material.shadowDepthWrapper) == null ? void 0 : _c._invalidateVertexBuffers(this);
    }
  }
  /**
   * Sets associated effect (effect used to render this submesh)
   * @param effect defines the effect to associate with
   * @param defines defines the set of defines used to compile this effect
   * @param materialContext material context associated to the effect
   * @param resetContext true to reset the draw context
   */
  setEffect(effect, defines = null, materialContext, resetContext = true) {
    const drawWrapper = this._drawWrapper;
    drawWrapper.setEffect(effect, defines, resetContext);
    if (materialContext !== void 0) {
      drawWrapper.materialContext = materialContext;
    }
    if (!effect) {
      drawWrapper.defines = null;
      drawWrapper.materialContext = void 0;
    }
  }
  /**
   * Resets the draw wrappers cache
   * @param passId If provided, releases only the draw wrapper corresponding to this render pass id
   * @param immediate If true, the draw wrapper will dispose the effect immediately (false by default)
   */
  resetDrawCache(passId, immediate = false) {
    if (this._drawWrappers) {
      if (passId !== void 0) {
        this._removeDrawWrapper(passId, true, immediate);
        return;
      } else {
        for (const drawWrapper of this._drawWrappers) {
          drawWrapper == null ? void 0 : drawWrapper.dispose(immediate);
        }
      }
    }
    this._drawWrappers = [];
    this._currentMaterials = [];
  }
  /**
   * Add a new submesh to a mesh
   * @param materialIndex defines the material index to use
   * @param verticesStart defines vertex index start
   * @param verticesCount defines vertices count
   * @param indexStart defines index start
   * @param indexCount defines indices count
   * @param mesh defines the parent mesh
   * @param renderingMesh defines an optional rendering mesh
   * @param createBoundingBox defines if bounding box should be created for this submesh
   * @returns the new submesh
   */
  static AddToMesh(materialIndex, verticesStart, verticesCount, indexStart, indexCount, mesh, renderingMesh, createBoundingBox = true) {
    return new _SubMesh(materialIndex, verticesStart, verticesCount, indexStart, indexCount, mesh, renderingMesh, createBoundingBox);
  }
  /**
   * Creates a new submesh
   * @param materialIndex defines the material index to use
   * @param verticesStart defines vertex index start
   * @param verticesCount defines vertices count
   * @param indexStart defines index start
   * @param indexCount defines indices count
   * @param mesh defines the parent mesh
   * @param renderingMesh defines an optional rendering mesh
   * @param createBoundingBox defines if bounding box should be created for this submesh
   * @param addToMesh defines a boolean indicating that the submesh must be added to the mesh.subMeshes array (true by default)
   */
  constructor(materialIndex, verticesStart, verticesCount, indexStart, indexCount, mesh, renderingMesh, createBoundingBox = true, addToMesh = true) {
    this.materialIndex = materialIndex;
    this.verticesStart = verticesStart;
    this.verticesCount = verticesCount;
    this.indexStart = indexStart;
    this.indexCount = indexCount;
    this._mainDrawWrapperOverride = null;
    this._linesIndexCount = 0;
    this._linesIndexBuffer = null;
    this._lastColliderWorldVertices = null;
    this._lastColliderTransformMatrix = null;
    this._wasDispatched = false;
    this._isDisposed = false;
    this._queuedMask = 0;
    this._queueStamp = 0;
    this._queueOrder = 0;
    this._renderId = 0;
    this._alphaIndex = 0;
    this._distanceToCamera = 0;
    this._mesh = mesh;
    this._renderingMesh = renderingMesh || mesh;
    if (addToMesh) {
      mesh.subMeshes.push(this);
    }
    this._engine = this._mesh.getScene().getEngine();
    this.resetDrawCache();
    this._trianglePlanes = [];
    this._id = mesh.subMeshes.length - 1;
    if (createBoundingBox) {
      this.refreshBoundingInfo();
      mesh.computeWorldMatrix(true);
    }
  }
  /**
   * Returns true if this submesh covers the entire parent mesh
   * @ignorenaming
   */
  // eslint-disable-next-line @typescript-eslint/naming-convention
  get IsGlobal() {
    return this.verticesStart === 0 && this.verticesCount === this._mesh.getTotalVertices() && this.indexStart === 0 && this.indexCount === this._mesh.getTotalIndices();
  }
  /**
   * Returns the submesh BoundingInfo object
   * @returns current bounding info (or mesh's one if the submesh is global)
   */
  getBoundingInfo() {
    if (this.IsGlobal || this._mesh.hasThinInstances) {
      return this._mesh.getBoundingInfo();
    }
    return this._boundingInfo;
  }
  /**
   * Sets the submesh BoundingInfo
   * @param boundingInfo defines the new bounding info to use
   * @returns the SubMesh
   */
  setBoundingInfo(boundingInfo) {
    this._boundingInfo = boundingInfo;
    return this;
  }
  /**
   * Returns the mesh of the current submesh
   * @returns the parent mesh
   */
  getMesh() {
    return this._mesh;
  }
  /**
   * Returns the rendering mesh of the submesh
   * @returns the rendering mesh (could be different from parent mesh)
   */
  getRenderingMesh() {
    return this._renderingMesh;
  }
  /**
   * Returns the replacement mesh of the submesh
   * @returns the replacement mesh (could be different from parent mesh)
   */
  getReplacementMesh() {
    return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
  }
  /**
   * Returns the effective mesh of the submesh
   * @returns the effective mesh (could be different from parent mesh)
   */
  getEffectiveMesh() {
    const replacementMesh = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
    return replacementMesh ? replacementMesh : this._renderingMesh;
  }
  /**
   * Returns the submesh material
   * @param getDefaultMaterial Defines whether or not to get the default material if nothing has been defined.
   * @param passId Optional render pass id to get the material with. If undefined, the engine's current render pass id is used.
   * @returns null or the current material
   */
  getMaterial(getDefaultMaterial = true, passId) {
    if (passId === void 0) {
      passId = this._engine.currentRenderPassId;
    }
    const rootMaterial = this._renderingMesh.getMaterialForRenderPass(passId) ?? this._renderingMesh.material;
    if (!rootMaterial) {
      return getDefaultMaterial && this._mesh.getScene()._hasDefaultMaterial ? this._mesh.getScene().defaultMaterial : null;
    } else if (this._isMultiMaterial(rootMaterial)) {
      const effectiveMaterial = rootMaterial.getSubMaterial(this.materialIndex);
      if (this._currentMaterials[passId] !== effectiveMaterial) {
        this.resetDrawCache(passId);
        this._currentMaterials[passId] = effectiveMaterial;
      }
      return effectiveMaterial;
    }
    return rootMaterial;
  }
  /**
   * Checks whether this submesh can resolve to the given material in a render pass it has a draw wrapper for, without resolving
   * each pass. A submesh that customizes getMaterial is always a candidate; otherwise its rendering mesh decides.
   * @param material defines the material to check
   * @returns false when no render pass with a draw wrapper can resolve to the material
   * @internal
   */
  _mayRenderWithMaterial(material) {
    return this.getMaterial !== _SubMesh.prototype.getMaterial || this._renderingMesh._mayRenderWithMaterial(material, this._drawWrappers);
  }
  _isMultiMaterial(material) {
    return material.getSubMaterial !== void 0;
  }
  // Methods
  /**
   * Sets a new updated BoundingInfo object to the submesh
   * @param data defines an optional position array to use to determine the bounding info
   * @returns the SubMesh
   */
  refreshBoundingInfo(data = null) {
    this._lastColliderWorldVertices = null;
    if (this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) {
      return this;
    }
    if (!data) {
      data = this._renderingMesh.getVerticesData(VertexBuffer.PositionKind);
    }
    if (!data) {
      this._boundingInfo = this._mesh.getBoundingInfo();
      return this;
    }
    const indices = this._renderingMesh.getIndices();
    let extend;
    if (this.indexStart === 0 && this.indexCount === indices.length) {
      const boundingInfo = this._renderingMesh.getBoundingInfo();
      extend = { minimum: boundingInfo.minimum.clone(), maximum: boundingInfo.maximum.clone() };
    } else {
      extend = extractMinAndMaxIndexed(data, indices, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
    }
    if (this._boundingInfo) {
      this._boundingInfo.reConstruct(extend.minimum, extend.maximum);
    } else {
      this._boundingInfo = new BoundingInfo(extend.minimum, extend.maximum);
    }
    return this;
  }
  /**
   * @internal
   */
  _checkCollision(collider) {
    const boundingInfo = this.getBoundingInfo();
    return boundingInfo._checkCollision(collider);
  }
  /**
   * Updates the submesh BoundingInfo
   * @param world defines the world matrix to use to update the bounding info
   * @returns the submesh
   */
  updateBoundingInfo(world) {
    let boundingInfo = this.getBoundingInfo();
    if (!boundingInfo) {
      this.refreshBoundingInfo();
      boundingInfo = this.getBoundingInfo();
    }
    if (boundingInfo) {
      boundingInfo.update(world);
    }
    return this;
  }
  /**
   * True is the submesh bounding box intersects the frustum defined by the passed array of planes.
   * @param frustumPlanes defines the frustum planes
   * @returns true if the submesh is intersecting with the frustum
   */
  isInFrustum(frustumPlanes) {
    const boundingInfo = this.getBoundingInfo();
    if (!boundingInfo) {
      return false;
    }
    return boundingInfo.isInFrustum(frustumPlanes, this._mesh.cullingStrategy);
  }
  /**
   * True is the submesh bounding box is completely inside the frustum defined by the passed array of planes
   * @param frustumPlanes defines the frustum planes
   * @returns true if the submesh is inside the frustum
   */
  isCompletelyInFrustum(frustumPlanes) {
    const boundingInfo = this.getBoundingInfo();
    if (!boundingInfo) {
      return false;
    }
    return boundingInfo.isCompletelyInFrustum(frustumPlanes);
  }
  /**
   * @internal
   * A retired submesh was released by its mesh (new indices, a dispose) and is no longer one of its submeshes: its range may not fit the
   * geometry anymore, so a rendering queue that still holds it does not draw it. A submesh disposed and then attached again (the save and
   * restore of the submeshes around a geometry change) is live.
   * @returns true if the submesh must not be drawn
   */
  _isRetired() {
    if (!this._isDisposed) {
      return false;
    }
    const subMeshes = this._mesh.subMeshes;
    return subMeshes[this._id] !== this && subMeshes.indexOf(this) === -1;
  }
  /**
   * Renders the submesh
   * @param enableAlphaMode defines if alpha needs to be used
   * @returns the submesh
   */
  render(enableAlphaMode) {
    this._renderingMesh.render(this, enableAlphaMode, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0);
    return this;
  }
  /**
   * @internal
   */
  _getLinesIndexBuffer(indices, engine) {
    if (!this._linesIndexBuffer) {
      const adjustedIndexCount = Math.floor(this.indexCount / 3) * 6;
      const shouldUseUint32 = this.verticesStart + this.verticesCount > 65535;
      const linesIndices = shouldUseUint32 ? new Uint32Array(adjustedIndexCount) : new Uint16Array(adjustedIndexCount);
      let offset = 0;
      if (indices.length === 0) {
        for (let index = this.indexStart; index < this.indexStart + this.indexCount; index += 3) {
          linesIndices[offset++] = index;
          linesIndices[offset++] = index + 1;
          linesIndices[offset++] = index + 1;
          linesIndices[offset++] = index + 2;
          linesIndices[offset++] = index + 2;
          linesIndices[offset++] = index;
        }
      } else {
        for (let index = this.indexStart; index < this.indexStart + this.indexCount; index += 3) {
          linesIndices[offset++] = indices[index];
          linesIndices[offset++] = indices[index + 1];
          linesIndices[offset++] = indices[index + 1];
          linesIndices[offset++] = indices[index + 2];
          linesIndices[offset++] = indices[index + 2];
          linesIndices[offset++] = indices[index];
        }
      }
      this._linesIndexBuffer = engine.createIndexBuffer(linesIndices);
      this._linesIndexCount = linesIndices.length;
    }
    return this._linesIndexBuffer;
  }
  /**
   * Checks if the submesh intersects with a ray
   * @param ray defines the ray to test
   * @returns true is the passed ray intersects the submesh bounding box
   */
  canIntersects(ray) {
    const boundingInfo = this.getBoundingInfo();
    if (!boundingInfo) {
      return false;
    }
    return ray.intersectsBox(boundingInfo.boundingBox);
  }
  /**
   * Intersects current submesh with a ray
   * @param ray defines the ray to test
   * @param positions defines mesh's positions array
   * @param indices defines mesh's indices array
   * @param fastCheck defines if the first intersection will be used (and not the closest)
   * @param trianglePredicate defines an optional predicate used to select faces when a mesh intersection is detected
   * @returns intersection info or null if no intersection
   */
  intersects(ray, positions, indices, fastCheck, trianglePredicate) {
    const material = this.getMaterial();
    if (!material) {
      return null;
    }
    let step = 3;
    let checkStopper = false;
    switch (material.fillMode) {
      case 3:
      case 5:
      case 6:
      case 8:
        return null;
      case 7:
        step = 1;
        checkStopper = true;
        break;
      default:
        break;
    }
    if (material.fillMode === 4) {
      if (!indices.length) {
        return this._intersectUnIndexedLines(ray, positions, indices, this._mesh.intersectionThreshold, fastCheck);
      }
      return this._intersectLines(ray, positions, indices, this._mesh.intersectionThreshold, fastCheck);
    } else {
      if (!indices.length && this._mesh._unIndexed) {
        return this._intersectUnIndexedTriangles(ray, positions, indices, fastCheck, trianglePredicate);
      }
      return this._intersectTriangles(ray, positions, indices, step, checkStopper, fastCheck, trianglePredicate);
    }
  }
  /**
   * @internal
   */
  _intersectLines(ray, positions, indices, intersectionThreshold, fastCheck) {
    let intersectInfo = null;
    for (let index = this.indexStart; index < this.indexStart + this.indexCount; index += 2) {
      const p0 = positions[indices[index]];
      const p1 = positions[indices[index + 1]];
      const length = ray.intersectionSegment(p0, p1, intersectionThreshold);
      if (length < 0) {
        continue;
      }
      if (fastCheck || !intersectInfo || length < intersectInfo.distance) {
        intersectInfo = new IntersectionInfo(null, null, length);
        intersectInfo.faceId = index / 2;
        if (fastCheck) {
          break;
        }
      }
    }
    return intersectInfo;
  }
  /**
   * @internal
   */
  _intersectUnIndexedLines(ray, positions, indices, intersectionThreshold, fastCheck) {
    let intersectInfo = null;
    for (let index = this.verticesStart; index < this.verticesStart + this.verticesCount; index += 2) {
      const p0 = positions[index];
      const p1 = positions[index + 1];
      const length = ray.intersectionSegment(p0, p1, intersectionThreshold);
      if (length < 0) {
        continue;
      }
      if (fastCheck || !intersectInfo || length < intersectInfo.distance) {
        intersectInfo = new IntersectionInfo(null, null, length);
        intersectInfo.faceId = index / 2;
        if (fastCheck) {
          break;
        }
      }
    }
    return intersectInfo;
  }
  /**
   * @internal
   */
  _intersectTriangles(ray, positions, indices, step, checkStopper, fastCheck, trianglePredicate) {
    let intersectInfo = null;
    let faceId = -1;
    for (let index = this.indexStart; index < this.indexStart + this.indexCount - (3 - step); index += step) {
      faceId++;
      const indexA = indices[index];
      const indexB = indices[index + 1];
      const indexC = indices[index + 2];
      if (checkStopper && indexC === 4294967295) {
        index += 2;
        continue;
      }
      const p0 = positions[indexA];
      const p1 = positions[indexB];
      const p2 = positions[indexC];
      if (!p0 || !p1 || !p2) {
        continue;
      }
      if (trianglePredicate && !trianglePredicate(p0, p1, p2, ray, indexA, indexB, indexC)) {
        continue;
      }
      const currentIntersectInfo = ray.intersectsTriangle(p0, p1, p2);
      if (currentIntersectInfo) {
        if (currentIntersectInfo.distance < 0) {
          continue;
        }
        if (fastCheck || !intersectInfo || currentIntersectInfo.distance < intersectInfo.distance) {
          intersectInfo = currentIntersectInfo;
          intersectInfo.faceId = faceId;
          if (fastCheck) {
            break;
          }
        }
      }
    }
    return intersectInfo;
  }
  /**
   * @internal
   */
  _intersectUnIndexedTriangles(ray, positions, indices, fastCheck, trianglePredicate) {
    let intersectInfo = null;
    for (let index = this.verticesStart; index < this.verticesStart + this.verticesCount; index += 3) {
      const p0 = positions[index];
      const p1 = positions[index + 1];
      const p2 = positions[index + 2];
      if (trianglePredicate && !trianglePredicate(p0, p1, p2, ray, -1, -1, -1)) {
        continue;
      }
      const currentIntersectInfo = ray.intersectsTriangle(p0, p1, p2);
      if (currentIntersectInfo) {
        if (currentIntersectInfo.distance < 0) {
          continue;
        }
        if (fastCheck || !intersectInfo || currentIntersectInfo.distance < intersectInfo.distance) {
          intersectInfo = currentIntersectInfo;
          intersectInfo.faceId = index / 3;
          if (fastCheck) {
            break;
          }
        }
      }
    }
    return intersectInfo;
  }
  /** @internal */
  _rebuild() {
    if (this._linesIndexBuffer) {
      this._linesIndexBuffer = null;
    }
  }
  // Clone
  /**
   * Creates a new submesh from the passed mesh
   * @param newMesh defines the new hosting mesh
   * @param newRenderingMesh defines an optional rendering mesh
   * @returns the new submesh
   */
  clone(newMesh, newRenderingMesh) {
    const result = new _SubMesh(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, newMesh, newRenderingMesh, false);
    if (!this.IsGlobal) {
      const boundingInfo = this.getBoundingInfo();
      if (!boundingInfo) {
        return result;
      }
      result._boundingInfo = new BoundingInfo(boundingInfo.minimum, boundingInfo.maximum);
    }
    return result;
  }
  // Dispose
  /**
   * Release associated resources
   * @param immediate If true, the effect will be disposed immediately (false by default)
   */
  dispose(immediate = false) {
    this._isDisposed = true;
    let queuedMask = this._queuedMask;
    if (queuedMask !== 0) {
      const scene = this._mesh.getScene();
      const counts = scene._releasedSubMeshCounts;
      for (let bit = 0; queuedMask !== 0; bit++, queuedMask >>>= 1) {
        if (queuedMask & 1) {
          counts[bit]++;
        }
      }
      if (scene._activeMeshesFrozen) {
        this._mesh._unFreeze();
      }
    }
    if (this._linesIndexBuffer) {
      this._mesh.getScene().getEngine()._releaseBuffer(this._linesIndexBuffer);
      this._linesIndexBuffer = null;
    }
    const index = this._mesh.subMeshes.indexOf(this);
    this._mesh.subMeshes.splice(index, 1);
    this.resetDrawCache(void 0, immediate);
    this._indirectDrawBuffers = void 0;
  }
  /**
   * Gets the class name
   * @returns the string "SubMesh".
   */
  getClassName() {
    return "SubMesh";
  }
  // Statics
  /**
   * Creates a new submesh from indices data
   * @param materialIndex the index of the main mesh material
   * @param startIndex the index where to start the copy in the mesh indices array
   * @param indexCount the number of indices to copy then from the startIndex
   * @param mesh the main mesh to create the submesh from
   * @param renderingMesh the optional rendering mesh
   * @param createBoundingBox defines if bounding box should be created for this submesh
   * @returns a new submesh
   */
  static CreateFromIndices(materialIndex, startIndex, indexCount, mesh, renderingMesh, createBoundingBox = true) {
    let minVertexIndex = Number.MAX_VALUE;
    let maxVertexIndex = -Number.MAX_VALUE;
    const whatWillRender = renderingMesh || mesh;
    const indices = whatWillRender.getIndices();
    for (let index = startIndex; index < startIndex + indexCount; index++) {
      const vertexIndex = indices[index];
      if (vertexIndex < minVertexIndex) {
        minVertexIndex = vertexIndex;
      }
      if (vertexIndex > maxVertexIndex) {
        maxVertexIndex = vertexIndex;
      }
    }
    return new _SubMesh(materialIndex, minVertexIndex, maxVertexIndex - minVertexIndex + 1, startIndex, indexCount, mesh, renderingMesh, createBoundingBox);
  }
};
(_a = SubMesh.prototype).projectToRef ?? (_a.projectToRef = _MissingSideEffect("SubMesh", "projectToRef"));

// node_modules/@babylonjs/core/Materials/materialStencilState.js
var MaterialStencilState = (() => {
  var _a2;
  let _instanceExtraInitializers = [];
  let _get_func_decorators;
  let _get_backFunc_decorators;
  let _get_funcRef_decorators;
  let _get_funcMask_decorators;
  let _get_opStencilFail_decorators;
  let _get_opDepthFail_decorators;
  let _get_opStencilDepthPass_decorators;
  let _get_backOpStencilFail_decorators;
  let _get_backOpDepthFail_decorators;
  let _get_backOpStencilDepthPass_decorators;
  let _get_mask_decorators;
  let _get_enabled_decorators;
  return _a2 = class MaterialStencilState {
    /**
     * Creates a material stencil state instance
     */
    constructor() {
      this._func = __runInitializers(this, _instanceExtraInitializers);
      this.reset();
    }
    /**
     * Resets all the stencil states to default values
     */
    reset() {
      this.enabled = false;
      this.mask = 255;
      this.funcRef = 1;
      this.funcMask = 255;
      this.func = 519;
      this.opStencilFail = 7680;
      this.opDepthFail = 7680;
      this.opStencilDepthPass = 7681;
      this.backFunc = 519;
      this.backOpStencilFail = 7680;
      this.backOpDepthFail = 7680;
      this.backOpStencilDepthPass = 7681;
    }
    /**
     * Gets or sets the stencil function
     */
    get func() {
      return this._func;
    }
    set func(value) {
      this._func = value;
    }
    /**
     * Gets or sets the stencil back function
     */
    get backFunc() {
      return this._backFunc;
    }
    set backFunc(value) {
      this._backFunc = value;
    }
    /**
     * Gets or sets the stencil function reference
     */
    get funcRef() {
      return this._funcRef;
    }
    set funcRef(value) {
      this._funcRef = value;
    }
    /**
     * Gets or sets the stencil function mask
     */
    get funcMask() {
      return this._funcMask;
    }
    set funcMask(value) {
      this._funcMask = value;
    }
    /**
     * Gets or sets the operation when the stencil test fails
     */
    get opStencilFail() {
      return this._opStencilFail;
    }
    set opStencilFail(value) {
      this._opStencilFail = value;
    }
    /**
     * Gets or sets the operation when the depth test fails
     */
    get opDepthFail() {
      return this._opDepthFail;
    }
    set opDepthFail(value) {
      this._opDepthFail = value;
    }
    /**
     * Gets or sets the operation when the stencil+depth test succeeds
     */
    get opStencilDepthPass() {
      return this._opStencilDepthPass;
    }
    set opStencilDepthPass(value) {
      this._opStencilDepthPass = value;
    }
    /**
     * Gets or sets the operation when the back stencil test fails
     */
    get backOpStencilFail() {
      return this._backOpStencilFail;
    }
    set backOpStencilFail(value) {
      this._backOpStencilFail = value;
    }
    /**
     * Gets or sets the operation when the back depth test fails
     */
    get backOpDepthFail() {
      return this._backOpDepthFail;
    }
    set backOpDepthFail(value) {
      this._backOpDepthFail = value;
    }
    /**
     * Gets or sets the operation when the back stencil+depth test succeeds
     */
    get backOpStencilDepthPass() {
      return this._backOpStencilDepthPass;
    }
    set backOpStencilDepthPass(value) {
      this._backOpStencilDepthPass = value;
    }
    /**
     * Gets or sets the stencil mask
     */
    get mask() {
      return this._mask;
    }
    set mask(value) {
      this._mask = value;
    }
    /**
     * Enables or disables the stencil test
     */
    get enabled() {
      return this._enabled;
    }
    set enabled(value) {
      this._enabled = value;
    }
    /**
     * Get the current class name, useful for serialization or dynamic coding.
     * @returns "MaterialStencilState"
     */
    getClassName() {
      return "MaterialStencilState";
    }
    /**
     * Makes a duplicate of the current configuration into another one.
     * @param stencilState defines stencil state where to copy the info
     */
    copyTo(stencilState) {
      SerializationHelper.Clone(() => stencilState, this);
    }
    /**
     * Serializes this stencil configuration.
     * @returns - An object with the serialized config.
     */
    serialize() {
      return SerializationHelper.Serialize(this);
    }
    /**
     * Parses a stencil state configuration from a serialized object.
     * @param source - Serialized object.
     * @param scene Defines the scene we are parsing for
     * @param rootUrl Defines the rootUrl to load from
     */
    parse(source, scene, rootUrl) {
      SerializationHelper.Parse(() => this, source, scene, rootUrl);
    }
  }, (() => {
    const _metadata = typeof Symbol === "function" && Symbol.metadata ? /* @__PURE__ */ Object.create(null) : void 0;
    _get_func_decorators = [serialize()];
    _get_backFunc_decorators = [serialize()];
    _get_funcRef_decorators = [serialize()];
    _get_funcMask_decorators = [serialize()];
    _get_opStencilFail_decorators = [serialize()];
    _get_opDepthFail_decorators = [serialize()];
    _get_opStencilDepthPass_decorators = [serialize()];
    _get_backOpStencilFail_decorators = [serialize()];
    _get_backOpDepthFail_decorators = [serialize()];
    _get_backOpStencilDepthPass_decorators = [serialize()];
    _get_mask_decorators = [serialize()];
    _get_enabled_decorators = [serialize()];
    __esDecorate(_a2, null, _get_func_decorators, { kind: "getter", name: "func", static: false, private: false, access: { has: (obj) => "func" in obj, get: (obj) => obj.func }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_backFunc_decorators, { kind: "getter", name: "backFunc", static: false, private: false, access: { has: (obj) => "backFunc" in obj, get: (obj) => obj.backFunc }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_funcRef_decorators, { kind: "getter", name: "funcRef", static: false, private: false, access: { has: (obj) => "funcRef" in obj, get: (obj) => obj.funcRef }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_funcMask_decorators, { kind: "getter", name: "funcMask", static: false, private: false, access: { has: (obj) => "funcMask" in obj, get: (obj) => obj.funcMask }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_opStencilFail_decorators, { kind: "getter", name: "opStencilFail", static: false, private: false, access: { has: (obj) => "opStencilFail" in obj, get: (obj) => obj.opStencilFail }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_opDepthFail_decorators, { kind: "getter", name: "opDepthFail", static: false, private: false, access: { has: (obj) => "opDepthFail" in obj, get: (obj) => obj.opDepthFail }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_opStencilDepthPass_decorators, { kind: "getter", name: "opStencilDepthPass", static: false, private: false, access: { has: (obj) => "opStencilDepthPass" in obj, get: (obj) => obj.opStencilDepthPass }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_backOpStencilFail_decorators, { kind: "getter", name: "backOpStencilFail", static: false, private: false, access: { has: (obj) => "backOpStencilFail" in obj, get: (obj) => obj.backOpStencilFail }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_backOpDepthFail_decorators, { kind: "getter", name: "backOpDepthFail", static: false, private: false, access: { has: (obj) => "backOpDepthFail" in obj, get: (obj) => obj.backOpDepthFail }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_backOpStencilDepthPass_decorators, { kind: "getter", name: "backOpStencilDepthPass", static: false, private: false, access: { has: (obj) => "backOpStencilDepthPass" in obj, get: (obj) => obj.backOpStencilDepthPass }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_mask_decorators, { kind: "getter", name: "mask", static: false, private: false, access: { has: (obj) => "mask" in obj, get: (obj) => obj.mask }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_enabled_decorators, { kind: "getter", name: "enabled", static: false, private: false, access: { has: (obj) => "enabled" in obj, get: (obj) => obj.enabled }, metadata: _metadata }, null, _instanceExtraInitializers);
    if (_metadata) Object.defineProperty(_a2, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
  })(), _a2;
})();

// node_modules/@babylonjs/core/Materials/material.pure.js
var Material = (() => {
  var _a2;
  let _instanceExtraInitializers = [];
  let _id_decorators;
  let _id_initializers = [];
  let _id_extraInitializers = [];
  let _uniqueId_decorators;
  let _uniqueId_initializers = [];
  let _uniqueId_extraInitializers = [];
  let _name_decorators;
  let _name_initializers = [];
  let _name_extraInitializers = [];
  let _metadata_decorators;
  let _metadata_initializers = [];
  let _metadata_extraInitializers = [];
  let _checkReadyOnEveryCall_decorators;
  let _checkReadyOnEveryCall_initializers = [];
  let _checkReadyOnEveryCall_extraInitializers = [];
  let _checkReadyOnlyOnce_decorators;
  let _checkReadyOnlyOnce_initializers = [];
  let _checkReadyOnlyOnce_extraInitializers = [];
  let _state_decorators;
  let _state_initializers = [];
  let _state_extraInitializers = [];
  let __alpha_decorators;
  let __alpha_initializers = [];
  let __alpha_extraInitializers = [];
  let __backFaceCulling_decorators;
  let __backFaceCulling_initializers = [];
  let __backFaceCulling_extraInitializers = [];
  let __textureRepetitionMode_decorators;
  let __textureRepetitionMode_initializers = [];
  let __textureRepetitionMode_extraInitializers = [];
  let _textureRepetitionHexTilingParams_decorators;
  let _textureRepetitionHexTilingParams_initializers = [];
  let _textureRepetitionHexTilingParams_extraInitializers = [];
  let __cullBackFaces_decorators;
  let __cullBackFaces_initializers = [];
  let __cullBackFaces_extraInitializers = [];
  let _sideOrientation_decorators;
  let _sideOrientation_initializers = [];
  let _sideOrientation_extraInitializers = [];
  let __alphaMode_decorators;
  let __alphaMode_initializers = [];
  let __alphaMode_extraInitializers = [];
  let __needDepthPrePass_decorators;
  let __needDepthPrePass_initializers = [];
  let __needDepthPrePass_extraInitializers = [];
  let _disableDepthWrite_decorators;
  let _disableDepthWrite_initializers = [];
  let _disableDepthWrite_extraInitializers = [];
  let _disableColorWrite_decorators;
  let _disableColorWrite_initializers = [];
  let _disableColorWrite_extraInitializers = [];
  let _forceDepthWrite_decorators;
  let _forceDepthWrite_initializers = [];
  let _forceDepthWrite_extraInitializers = [];
  let _depthFunction_decorators;
  let _depthFunction_initializers = [];
  let _depthFunction_extraInitializers = [];
  let _separateCullingPass_decorators;
  let _separateCullingPass_initializers = [];
  let _separateCullingPass_extraInitializers = [];
  let __fogEnabled_decorators;
  let __fogEnabled_initializers = [];
  let __fogEnabled_extraInitializers = [];
  let _pointSize_decorators;
  let _pointSize_initializers = [];
  let _pointSize_extraInitializers = [];
  let _zOffset_decorators;
  let _zOffset_initializers = [];
  let _zOffset_extraInitializers = [];
  let _zOffsetUnits_decorators;
  let _zOffsetUnits_initializers = [];
  let _zOffsetUnits_extraInitializers = [];
  let _get_pointsCloud_decorators;
  let _get_fillMode_decorators;
  let _get_useLogarithmicDepth_decorators;
  let __isVertexOutputInvariant_decorators;
  let __isVertexOutputInvariant_initializers = [];
  let __isVertexOutputInvariant_extraInitializers = [];
  let _get_transparencyMode_decorators;
  return _a2 = class Material {
    /**
     * Tells the engine to draw geometry using vertex pulling instead of index drawing. This will automatically
     * set the vertex buffers as storage buffers and make them accessible to the vertex shader (WebGPU only).
     */
    get useVertexPulling() {
      return this._useVertexPulling;
    }
    set useVertexPulling(value) {
      if (this._useVertexPulling === value) {
        return;
      }
      this._useVertexPulling = value;
      this.markAsDirty(_a2.MiscDirtyFlag);
    }
    /** @internal */
    get _supportGlowLayer() {
      return false;
    }
    /** @internal */
    set _glowModeEnabled(value) {
    }
    /**
     * Gets the shader language used in this material.
     */
    get shaderLanguage() {
      return this._shaderLanguage;
    }
    /**
     * If the material can be rendered to several textures with MRT extension
     */
    get canRenderToMRT() {
      return false;
    }
    /**
     * Sets the alpha value of the material
     */
    set alpha(value) {
      if (this._alpha === value) {
        return;
      }
      const oldValue = this._alpha;
      this._alpha = value;
      if (oldValue === 1 || value === 1) {
        this.markAsDirty(_a2.MiscDirtyFlag + _a2.PrePassDirtyFlag);
      }
    }
    /**
     * Gets the alpha value of the material
     */
    get alpha() {
      return this._alpha;
    }
    /**
     * Sets the culling state (true to enable culling, false to disable)
     */
    set backFaceCulling(value) {
      if (this._backFaceCulling === value) {
        return;
      }
      this._backFaceCulling = value;
      this.markAsDirty(_a2.TextureDirtyFlag);
    }
    /**
     * Gets the culling state
     */
    get backFaceCulling() {
      return this._backFaceCulling;
    }
    /**
     * Sets the texture repetition breaking mode.
     * Use one of the undefined* values to break visible texture tiling patterns.
     * Ordered by cost: NONE (1 fetch), NOISE_BLEND (3), HEX_TILING (3), TILE_RANDOMIZATION (4), VORONOI_BOMBING (9).
     * Not supported on WebGL1 — the mode will be forced to NONE.
     * @see https://iquilezles.org/articles/texturerepetition/
     * @see https://jcgt.org/published/0011/03/05/
     */
    set textureRepetitionMode(value) {
      const clamped = Math.max(0, Math.min(value | 0, 4));
      if (this._textureRepetitionMode === clamped) {
        return;
      }
      this._textureRepetitionMode = clamped;
      this.markAsDirty(_a2.TextureDirtyFlag);
    }
    /**
     * Gets the texture repetition breaking mode.
     * @see https://iquilezles.org/articles/texturerepetition/
     */
    get textureRepetitionMode() {
      return this._textureRepetitionMode;
    }
    /**
     * Sets the type of faces that should be culled (true for back faces, false for front faces)
     */
    set cullBackFaces(value) {
      if (this._cullBackFaces === value) {
        return;
      }
      this._cullBackFaces = value;
      this.markAsDirty(_a2.TextureDirtyFlag);
    }
    /**
     * Gets the type of faces that should be culled
     */
    get cullBackFaces() {
      return this._cullBackFaces;
    }
    /**
     * Block the dirty-mechanism for this specific material
     * When set to false after being true the material will be marked as dirty.
     */
    get blockDirtyMechanism() {
      return this._blockDirtyMechanism;
    }
    set blockDirtyMechanism(value) {
      if (this._blockDirtyMechanism === value) {
        return;
      }
      this._blockDirtyMechanism = value;
      if (!value) {
        this.markDirty();
      }
    }
    /**
     * This allows you to modify the material without marking it as dirty after every change.
     * This function should be used if you need to make more than one dirty-enabling change to the material - adding a texture, setting a new fill mode and so on.
     * The callback will pass the material as an argument, so you can make your changes to it.
     * @param callback the callback to be executed that will update the material
     */
    atomicMaterialsUpdate(callback) {
      this.blockDirtyMechanism = true;
      try {
        callback(this);
      } finally {
        this.blockDirtyMechanism = false;
      }
    }
    /**
     * Gets a boolean indicating that current material needs to register RTT
     */
    get hasRenderTargetTextures() {
      this._eventInfo.hasRenderTargetTextures = false;
      this._callbackPluginEventHasRenderTargetTextures(this._eventInfo);
      return this._eventInfo.hasRenderTargetTextures;
    }
    /**
     * Called during a dispose event
     */
    set onDispose(callback) {
      if (this._onDisposeObserver) {
        this.onDisposeObservable.remove(this._onDisposeObserver);
      }
      this._onDisposeObserver = this.onDisposeObservable.add(callback);
    }
    /**
     * An event triggered when the material is bound
     */
    get onBindObservable() {
      if (!this._onBindObservable) {
        this._onBindObservable = new Observable();
      }
      return this._onBindObservable;
    }
    /**
     * Called during a bind event
     */
    set onBind(callback) {
      if (this._onBindObserver) {
        this.onBindObservable.remove(this._onBindObserver);
      }
      this._onBindObserver = this.onBindObservable.add(callback);
    }
    /**
     * An event triggered when the material is unbound
     */
    get onUnBindObservable() {
      if (!this._onUnBindObservable) {
        this._onUnBindObservable = new Observable();
      }
      return this._onUnBindObservable;
    }
    /**
     * An event triggered when the effect is (re)created
     */
    get onEffectCreatedObservable() {
      if (!this._onEffectCreatedObservable) {
        this._onEffectCreatedObservable = new Observable();
      }
      return this._onEffectCreatedObservable;
    }
    /**
     * Sets the value of the alpha mode.
     *
     * | Value | Type | Description |
     * | --- | --- | --- |
     * | 0 | ALPHA_DISABLE |  |
     * | 1 | ALPHA_ADD | Defines that alpha blending is COLOR=SRC_ALPHA * SRC + DEST, ALPHA=DEST_ALPHA |
     * | 2 | ALPHA_COMBINE | Defines that alpha blending is COLOR=SRC_ALPHA * SRC + (1 - SRC_ALPHA) * DEST, ALPHA=SRC_ALPHA + DEST_ALPHA |
     * | 3 | ALPHA_SUBTRACT | Defines that alpha blending is COLOR=(1 - SRC) * DEST, ALPHA=SRC_ALPHA + DEST_ALPHA |
     * | 4 | ALPHA_MULTIPLY | Defines that alpha blending is COLOR=DEST * SRC, ALPHA=SRC_ALPHA + DEST_ALPHA |
     * | 5 | ALPHA_MAXIMIZED | Defines that alpha blending is COLOR=SRC_ALPHA * SRC + (1 - SRC) * DEST, ALPHA=SRC_ALPHA + DEST_ALPHA |
     * | 6 | ALPHA_ONEONE | Defines that alpha blending is COLOR=SRC + DEST, ALPHA=DEST_ALPHA |
     * | 7 | ALPHA_PREMULTIPLIED | Defines that alpha blending is COLOR=SRC + (1 - SRC_ALPHA) * DEST, ALPHA=SRC_ALPHA + DEST_ALPHA |
     * | 8 | ALPHA_PREMULTIPLIED_PORTERDUFF | Defines that alpha blending is COLOR=SRC + (1 - SRC_ALPHA) * DEST, ALPHA=SRC_ALPHA + (1 - SRC_ALPHA) * DEST_ALPHA |
     * | 9 | ALPHA_INTERPOLATE | Defines that alpha blending is COLOR=CST * SRC + (1 - CST) * DEST, ALPHA=CST_ALPHA * SRC + (1 - CST_ALPHA) * DEST_ALPHA |
     * | 10 | ALPHA_SCREENMODE | Defines that alpha blending is COLOR=SRC + (1 - SRC) * DEST, ALPHA=SRC_ALPHA + (1 - SRC_ALPHA) * DEST_ALPHA |
     * | 11 | ALPHA_ONEONE_ONEONE | Defines that alpha blending is COLOR=SRC + DST, ALPHA=SRC_ALPHA + DEST_ALPHA |
     * | 12 | ALPHA_ALPHATOCOLOR | Defines that alpha blending is COLOR=DEST_ALPHA * SRC + DST, ALPHA=0 |
     * | 13 | ALPHA_REVERSEONEMINUS | Defines that alpha blending is COLOR=(1 - DEST) * SRC + (1 - SRC) * DEST, ALPHA=(1 - DEST_ALPHA) * SRC_ALPHA + (1 - SRC_ALPHA) * DEST_ALPHA |
     * | 14 | ALPHA_SRC_DSTONEMINUSSRCALPHA | Defines that alpha blending is ALPHA=SRC + (1 - SRC ALPHA) * DEST, ALPHA=SRC_ALPHA + (1 - SRC ALPHA) * DEST_ALPHA |
     * | 15 | ALPHA_ONEONE_ONEZERO | Defines that alpha blending is COLOR=SRC + DST, ALPHA=SRC_ALPHA |
     * | 16 | ALPHA_EXCLUSION | Defines that alpha blending is COLOR=(1 - DEST) * SRC + (1 - SRC) * DEST, ALPHA=DEST_ALPHA |
     * | 17 | ALPHA_LAYER_ACCUMULATE | Defines that alpha blending is COLOR=SRC_ALPHA * SRC + (1 - SRC ALPHA) * DEST, ALPHA=SRC_ALPHA + (1 - SRC_ALPHA) * DEST_ALPHA |
     * | 18 | ALPHA_MIN | Defines that alpha blending is COLOR=MIN(SRC, DEST), ALPHA=MIN(SRC_ALPHA, DEST_ALPHA) |
     * | 19 | ALPHA_MAX | Defines that alpha blending is COLOR=MAX(SRC, DEST), ALPHA=MAX(SRC_ALPHA, DEST_ALPHA) |
     * | 20 | ALPHA_DUAL_SRC0_ADD_SRC1xDST | Defines that alpha blending uses dual source blending and is COLOR=SRC + SRC1 * DEST, ALPHA=DST_ALPHA |
     * | 21 | ALPHA_REPLACE_COLOR | Defines that alpha blending is COLOR=SRC, ALPHA=SRC_ALPHA + (1 - SRC_ALPHA) * DEST_ALPHA |
     *
     */
    set alphaMode(value) {
      if (this._alphaMode[0] === value) {
        return;
      }
      this._alphaMode[0] = value;
      this.markAsDirty(_a2.TextureDirtyFlag);
    }
    /**
     * Gets the value of the alpha mode
     */
    get alphaMode() {
      return this._alphaMode[0];
    }
    /**
     * Gets the list of alpha modes (length greater than 1 for multi-targets)
     */
    get alphaModes() {
      return this._alphaMode;
    }
    /**
     * Sets the value of the alpha mode for a specific target index.
     * @param value The alpha mode value to set.
     * @param targetIndex The index of the target to set the alpha mode for. Defaults to 0.
     */
    setAlphaMode(value, targetIndex = 0) {
      if (this._alphaMode[targetIndex] === value) {
        return;
      }
      this._alphaMode[targetIndex] = value;
      this.markAsDirty(_a2.TextureDirtyFlag);
    }
    /**
     * Sets the need depth pre-pass value
     */
    set needDepthPrePass(value) {
      if (this._needDepthPrePass === value) {
        return;
      }
      this._needDepthPrePass = value;
      if (this._needDepthPrePass) {
        this.checkReadyOnEveryCall = true;
      }
    }
    /**
     * Gets the depth pre-pass value
     */
    get needDepthPrePass() {
      return this._needDepthPrePass;
    }
    /**
     * Can this material render to prepass
     */
    get isPrePassCapable() {
      return false;
    }
    /**
     * Sets the state for enabling fog
     */
    set fogEnabled(value) {
      if (this._fogEnabled === value) {
        return;
      }
      this._fogEnabled = value;
      this.markAsDirty(_a2.MiscDirtyFlag);
    }
    /**
     * Gets the value of the fog enabled state
     */
    get fogEnabled() {
      return this._fogEnabled;
    }
    get wireframe() {
      switch (this._fillMode) {
        case _a2.WireFrameFillMode:
        case _a2.LineListDrawMode:
        case _a2.LineLoopDrawMode:
        case _a2.LineStripDrawMode:
          return true;
      }
      return this._scene.forceWireframe;
    }
    /**
     * Sets the state of wireframe mode
     */
    set wireframe(value) {
      this.fillMode = value ? _a2.WireFrameFillMode : _a2.TriangleFillMode;
    }
    /**
     * Gets the value specifying if point clouds are enabled
     */
    get pointsCloud() {
      switch (this._fillMode) {
        case _a2.PointFillMode:
        case _a2.PointListDrawMode:
          return true;
      }
      return this._scene.forcePointsCloud;
    }
    /**
     * Sets the state of point cloud mode
     */
    set pointsCloud(value) {
      this.fillMode = value ? _a2.PointFillMode : _a2.TriangleFillMode;
    }
    /**
     * Gets the material fill mode
     */
    get fillMode() {
      return this._fillMode;
    }
    /**
     * Sets the material fill mode
     */
    set fillMode(value) {
      if (this._fillMode === value) {
        return;
      }
      this._fillMode = value;
      this.markAsDirty(_a2.MiscDirtyFlag);
    }
    /**
     * In case the depth buffer does not allow enough depth precision for your scene (might be the case in large scenes)
     * You can try switching to logarithmic depth.
     * @see https://doc.babylonjs.com/features/featuresDeepDive/materials/advanced/logarithmicDepthBuffer
     */
    get useLogarithmicDepth() {
      return this._useLogarithmicDepth;
    }
    set useLogarithmicDepth(value) {
      const fragmentDepthSupported = this.getScene().getEngine().getCaps().fragmentDepthSupported;
      if (value && !fragmentDepthSupported) {
        Logger.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it.");
      }
      this._useLogarithmicDepth = value && fragmentDepthSupported;
      this._markAllSubMeshesAsMiscDirty();
    }
    /**
     * Gets or sets the vertex output invariant state
     * Setting this property to true will force the shader compiler to disable some optimization to make sure the vertex output is always calculated
     * the same way across different compilation units.
     * You may need to enable this option if you are seeing some depth artifacts when using a depth pre-pass, for e.g.
     * Note that this may have an impact on performance, so leave this option disabled if not needed.
     */
    get isVertexOutputInvariant() {
      return this._isVertexOutputInvariant;
    }
    set isVertexOutputInvariant(value) {
      if (this._isVertexOutputInvariant === value) {
        return;
      }
      this._isVertexOutputInvariant = value;
      this._markAllSubMeshesAsMiscDirty();
    }
    /** @internal */
    _getDrawWrapper() {
      return this._drawWrapper;
    }
    /**
     * @internal
     */
    _setDrawWrapper(drawWrapper) {
      this._drawWrapper = drawWrapper;
    }
    /**
     * @internal Keeps the draw a full bind of this material did with an effect in this frame: the draws of this material recorded with
     * the same per-draw values as that draw can be encoded again without binding. Without a domain (the main passes), it is kept for
     * the current pass and view, those of the scene uniform buffer bound (an object renderer binds its own, for each of its passes):
     * the per-draw values a material computes from them (from the camera's, say) are the same only for the draws that bind the same
     * one. A domain's draws share it between its passes and views: the cascades of a shadow map only differ by the scene uniform
     * buffer each one binds, and the per-draw values are the generator's
     * @param effect the effect of the draw
     * @param drawWrapper the draw wrapper of the draw, or null if its per-draw values cannot be compared
     * @param domain what else wrote its per-draw values (a shadow generator its bias), or null
     */
    _keepRecordedDrawReference(effect, drawWrapper, domain = null) {
      const references = this._recordedDrawReferences ?? (this._recordedDrawReferences = /* @__PURE__ */ new WeakMap());
      const engine = this._scene.getEngine();
      const frameId = engine.frameId;
      const epoch = engine._recordedDrawReferencesEpoch;
      const view = domain ? null : this._scene.getSceneUniformBuffer();
      const entry = references.get(effect);
      if (entry) {
        entry.frameId = frameId;
        entry.epoch = epoch;
        entry.view = view;
        entry.domain = domain;
        entry.drawWrapper = drawWrapper;
      } else {
        references.set(effect, { frameId, epoch, view, domain, drawWrapper });
      }
    }
    /**
     * @internal Drops the draws kept by _keepRecordedDrawReference: a draw of the material that is not recorded runs code around it (the
     * observers of its mesh, say), which can change the material after them, so the draws after it need a full draw to compare with
     */
    _dropRecordedDrawReferences() {
      this._recordedDrawReferences = null;
    }
    /**
     * @internal Gets the draw kept by _keepRecordedDrawReference for an effect in this frame, in the current pass and view when it has
     * no domain
     * @param effect the effect of the draw
     * @param domain what else wrote its per-draw values, or null
     * @returns the draw wrapper, or null if no full bind of this material with this effect and domain was kept in this frame (without
     * a domain, in the pass and view of the scene uniform buffer bound)
     */
    _getRecordedDrawReference(effect, domain = null) {
      var _a3;
      const entry = (_a3 = this._recordedDrawReferences) == null ? void 0 : _a3.get(effect);
      const engine = this._scene.getEngine();
      return entry && entry.frameId === engine.frameId && entry.epoch === engine._recordedDrawReferencesEpoch && entry.view === (domain ? null : this._scene.getSceneUniformBuffer()) && entry.domain === domain ? entry.drawWrapper : null;
    }
    // the sampler a bind of the texture sets (see WebGPUCacheSampler.GetSamplerHashCode): the wrap modes and the anisotropy it reads from
    // the texture, and the filtering, mipmapping and comparison of its GPU texture. Changing them does not dirty the material
    static _GetSamplerKey(texture) {
      const internal = texture.getInternalTexture();
      const filtering = ((internal == null ? void 0 : internal.samplingMode) ?? 0) + 16 * ((internal == null ? void 0 : internal.useMipMaps) ? 1 : 0) + 32 * ((internal == null ? void 0 : internal._comparisonFunction) ?? 0);
      return texture.wrapU + 4 * (texture.wrapV + 4 * (texture.wrapR + 4 * (texture.anisotropicFilteringLevel + 64 * filtering)));
    }
    /**
     * @internal Changes when a texture of the material uses another GPU texture or sampler without dirtying the material (a streamed
     * texture swapping its internal texture, a wrap mode set). The textures are listed once per frame and when the material is dirtied (a
     * texture set), their internal textures and samplers compared on each call: one can change between two passes of a frame (see
     * DrawWrapper._recordedTexturesVersion)
     * @returns the version
     */
    _getTexturesVersion() {
      const frameId = this._scene.getEngine().frameId;
      if (this._texturesVersionFrameId !== frameId || this._texturesVersionDrawCacheVersion !== this._drawCacheVersion) {
        this._texturesVersionFrameId = frameId;
        this._texturesVersionDrawCacheVersion = this._drawCacheVersion;
        this._texturesVersionTextures = this.getActiveTextures();
      }
      const textures = this._texturesVersionTextures;
      const internals = this._texturesVersionInternals;
      const samplers = this._texturesVersionSamplers;
      let changed = textures.length !== internals.length;
      for (let i = 0; i < textures.length; i++) {
        const internal = textures[i].getInternalTexture();
        const sampler = _a2._GetSamplerKey(textures[i]);
        if (internals[i] !== internal || samplers[i] !== sampler) {
          internals[i] = internal;
          samplers[i] = sampler;
          changed = true;
        }
      }
      internals.length = samplers.length = textures.length;
      if (changed) {
        this._texturesVersion++;
      }
      return this._texturesVersion;
    }
    /**
     * @internal Whether a full bind of the material runs code that is not the material's own: its bind observers, an active plugin
     * that does not declare it binds only the values of its material (see MaterialPluginManager._bindsOnEachDraw), and for a node
     * material a block or a value callback of the user. Such a draw is not encoded again, and the code can change any material
     * @returns true if a full bind runs such code
     */
    _runsCodeOnBind() {
      var _a3, _b, _c;
      return !!((_a3 = this._onBindObservable) == null ? void 0 : _a3.hasObservers()) || !!((_b = this._onUnBindObservable) == null ? void 0 : _b.hasObservers()) || !!((_c = this.pluginManager) == null ? void 0 : _c._bindsOnEachDraw);
    }
    /**
     * @internal Notifies the observers that an effect was created for a sub mesh, and ends the epoch of the references of the frame:
     * an observer runs code of the user in the middle of a frame, where the defines of a material are dirty (another material's,
     * say), and it can change any material in place, so no reference kept before it stands for the draws after it (see
     * _getRecordedDrawReference). Without observers it does nothing. Each notification has its own object: an observer can compile
     * another material, whose own notification would otherwise overwrite what the next observer of this one reads
     * @param effect the effect created
     * @param subMesh the sub mesh it was created for
     */
    _notifyEffectCreated(effect, subMesh) {
      var _a3;
      if ((_a3 = this._onEffectCreatedObservable) == null ? void 0 : _a3.hasObservers()) {
        this._onEffectCreatedObservable.notifyObservers({ effect, subMesh });
        this.getScene().getEngine()._recordedDrawReferencesEpoch++;
      }
    }
    /**
     * @internal Whether a draw a snapshot recorded with this material can be encoded again without binding it: only WGSL (its values
     * are in the effect's leftover uniform buffer, which the engine checks), and not when binding or unbinding it runs code that can
     * change on each draw (bind and unbind observers, plugins binding on each draw) or sets states outside of the pipeline (stencil,
     * two passes)
     */
    _canReplayRecordedDraw() {
      return this._shaderLanguage === 1 && this._storeEffectOnSubMeshes && !this._runsCodeOnBind() && !this.stencil.enabled && // a full draw leaves the depth writes on for the draws after it
      !this.forceDepthWrite && // the depth prepass draws it through the same draw wrapper with another effect (DEPTHPREPASS), which resets its draw context
      !this.needDepthPrePass && !(this.separateCullingPass && !this.backFaceCulling);
    }
    /**
     * @internal The plain fields the material applies to the pipeline state when it binds, packed in a number: changing them does not
     * mark the material dirty, so a recorded draw compares them (with zOffset and zOffsetUnits) before it is encoded again
     */
    _getPipelineStateKey() {
      return (this.disableDepthWrite ? 1 : 0) | (this.disableColorWrite ? 2 : 0) | (this.forceDepthWrite ? 4 : 0) | this.depthFunction << 3;
    }
    /**
     * Creates a material instance
     * @param name defines the name of the material
     * @param scene defines the scene to reference
     * @param doNotAdd specifies if the material should be added to the scene
     * @param forceGLSL Use the GLSL code generation for the shader (even on WebGPU). Default is false
     */
    constructor(name, scene, doNotAdd, forceGLSL = false) {
      this.customShaderNameResolve = __runInitializers(this, _instanceExtraInitializers);
      this.shadowDepthWrapper = null;
      this.allowShaderHotSwapping = true;
      this._shaderLanguage = 0;
      this._forceGLSL = false;
      this._useVertexPulling = false;
      this.id = __runInitializers(this, _id_initializers, void 0);
      this.uniqueId = (__runInitializers(this, _id_extraInitializers), __runInitializers(this, _uniqueId_initializers, void 0));
      this._loadedUniqueId = __runInitializers(this, _uniqueId_extraInitializers);
      this.name = __runInitializers(this, _name_initializers, void 0);
      this.metadata = (__runInitializers(this, _name_extraInitializers), __runInitializers(this, _metadata_initializers, null));
      this._internalMetadata = __runInitializers(this, _metadata_extraInitializers);
      this.reservedDataStore = null;
      this.checkReadyOnEveryCall = __runInitializers(this, _checkReadyOnEveryCall_initializers, false);
      this.checkReadyOnlyOnce = (__runInitializers(this, _checkReadyOnEveryCall_extraInitializers), __runInitializers(this, _checkReadyOnlyOnce_initializers, false));
      this.state = (__runInitializers(this, _checkReadyOnlyOnce_extraInitializers), __runInitializers(this, _state_initializers, ""));
      this._alpha = (__runInitializers(this, _state_extraInitializers), __runInitializers(this, __alpha_initializers, 1));
      this.inspectableCustomProperties = __runInitializers(this, __alpha_extraInitializers);
      this._backFaceCulling = __runInitializers(this, __backFaceCulling_initializers, true);
      this._textureRepetitionMode = (__runInitializers(this, __backFaceCulling_extraInitializers), __runInitializers(this, __textureRepetitionMode_initializers, 0));
      this.textureRepetitionHexTilingParams = (__runInitializers(this, __textureRepetitionMode_extraInitializers), __runInitializers(this, _textureRepetitionHexTilingParams_initializers, [1, 0.6, 7, 0.5]));
      this._cullBackFaces = (__runInitializers(this, _textureRepetitionHexTilingParams_extraInitializers), __runInitializers(this, __cullBackFaces_initializers, true));
      this._blockDirtyMechanism = (__runInitializers(this, __cullBackFaces_extraInitializers), false);
      this.sideOrientation = __runInitializers(this, _sideOrientation_initializers, null);
      this.onCompiled = (__runInitializers(this, _sideOrientation_extraInitializers), null);
      this.onError = null;
      this.getRenderTargetTextures = null;
      this.doNotSerialize = false;
      this._storeEffectOnSubMeshes = false;
      this.animations = null;
      this.onDisposeObservable = new Observable();
      this._onDisposeObserver = null;
      this._onUnBindObservable = null;
      this._onBindObserver = null;
      this._alphaMode = __runInitializers(this, __alphaMode_initializers, [2]);
      this._needDepthPrePass = (__runInitializers(this, __alphaMode_extraInitializers), __runInitializers(this, __needDepthPrePass_initializers, false));
      this.disableDepthWrite = (__runInitializers(this, __needDepthPrePass_extraInitializers), __runInitializers(this, _disableDepthWrite_initializers, false));
      this.disableColorWrite = (__runInitializers(this, _disableDepthWrite_extraInitializers), __runInitializers(this, _disableColorWrite_initializers, false));
      this.forceDepthWrite = (__runInitializers(this, _disableColorWrite_extraInitializers), __runInitializers(this, _forceDepthWrite_initializers, false));
      this.depthFunction = (__runInitializers(this, _forceDepthWrite_extraInitializers), __runInitializers(this, _depthFunction_initializers, 0));
      this.separateCullingPass = (__runInitializers(this, _depthFunction_extraInitializers), __runInitializers(this, _separateCullingPass_initializers, false));
      this._fogEnabled = (__runInitializers(this, _separateCullingPass_extraInitializers), __runInitializers(this, __fogEnabled_initializers, true));
      this.pointSize = (__runInitializers(this, __fogEnabled_extraInitializers), __runInitializers(this, _pointSize_initializers, 1));
      this.zOffset = (__runInitializers(this, _pointSize_extraInitializers), __runInitializers(this, _zOffset_initializers, 0));
      this.zOffsetUnits = (__runInitializers(this, _zOffset_extraInitializers), __runInitializers(this, _zOffsetUnits_initializers, 0));
      this.clipPlane = __runInitializers(this, _zOffsetUnits_extraInitializers);
      this.stencil = new MaterialStencilState();
      this._isVertexOutputInvariant = __runInitializers(this, __isVertexOutputInvariant_initializers, _a2.ForceVertexOutputInvariant);
      this._materialContext = __runInitializers(this, __isVertexOutputInvariant_extraInitializers);
      this._useUBO = false;
      this._drawCacheVersion = 0;
      this._texturesVersion = 0;
      this._recordedDrawReferences = null;
      this._texturesVersionFrameId = -1;
      this._texturesVersionDrawCacheVersion = -1;
      this._texturesVersionTextures = [];
      this._texturesVersionInternals = [];
      this._texturesVersionSamplers = [];
      this._fillMode = _a2.TriangleFillMode;
      this._cachedDepthWriteState = false;
      this._cachedColorWriteState = false;
      this._cachedDepthFunctionState = 0;
      this._indexInSceneMaterialArray = -1;
      this.meshMap = null;
      this._parentContainer = null;
      this._uniformBufferLayoutBuilt = false;
      this._eventInfo = {};
      this._callbackPluginEventGeneric = () => void 0;
      this._callbackPluginEventIsReadyForSubMesh = () => void 0;
      this._callbackPluginEventPrepareDefines = () => void 0;
      this._callbackPluginEventPrepareDefinesBeforeAttributes = () => void 0;
      this._callbackPluginEventHardBindForSubMesh = () => void 0;
      this._callbackPluginEventBindForSubMesh = () => void 0;
      this._callbackPluginEventHasRenderTargetTextures = () => void 0;
      this._callbackPluginEventFillRenderTargetTextures = () => void 0;
      this._transparencyMode = null;
      this.name = name;
      const setScene = scene || EngineStore.LastCreatedScene;
      if (!setScene) {
        return;
      }
      this._scene = setScene;
      this._dirtyCallbacks = {};
      this._forceGLSL = forceGLSL;
      this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this);
      this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this);
      this._dirtyCallbacks[4] = this._markAllSubMeshesAsFresnelDirty.bind(this);
      this._dirtyCallbacks[8] = this._markAllSubMeshesAsAttributesDirty.bind(this);
      this._dirtyCallbacks[16] = this._markAllSubMeshesAsMiscDirty.bind(this);
      this._dirtyCallbacks[32] = this._markAllSubMeshesAsPrePassDirty.bind(this);
      this._dirtyCallbacks[127] = this._markAllSubMeshesAsAllDirty.bind(this);
      this.id = name || Tools.RandomId();
      this.uniqueId = this._scene.getUniqueId();
      this._materialContext = this._scene.getEngine().createMaterialContext();
      this._drawWrapper = new DrawWrapper(this._scene.getEngine(), false);
      this._drawWrapper.materialContext = this._materialContext;
      this._uniformBuffer = new UniformBuffer(this._scene.getEngine(), void 0, void 0, name);
      this._useUBO = this.getScene().getEngine().supportsUniformBuffers;
      this._createUniformBuffer();
      if (!doNotAdd) {
        this._scene.addMaterial(this);
      }
      if (this._scene.useMaterialMeshMap) {
        this.meshMap = {};
      }
      _a2.OnEventObservable.notifyObservers(
        this,
        1
        /* MaterialPluginEvent.Created */
      );
    }
    /** @internal */
    _createUniformBuffer() {
      var _a3;
      const engine = this.getScene().getEngine();
      (_a3 = this._uniformBuffer) == null ? void 0 : _a3.dispose();
      if (engine.isWebGPU && !this._forceGLSL) {
        this._uniformBuffer = new UniformBuffer(engine, void 0, void 0, this.name, true);
        this._shaderLanguage = 1;
      } else {
        this._uniformBuffer = new UniformBuffer(this._scene.getEngine(), void 0, void 0, this.name);
      }
      this._uniformBufferLayoutBuilt = false;
    }
    /**
     * Returns a string representation of the current material
     * @param fullDetails defines a boolean indicating which levels of logging is desired
     * @returns a string with material information
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    toString(fullDetails) {
      const ret = "Name: " + this.name;
      return ret;
    }
    /**
     * Gets the class name of the material
     * @returns a string with the class name of the material
     */
    getClassName() {
      return "Material";
    }
    /** @internal */
    get _isMaterial() {
      return true;
    }
    /**
     * Specifies if updates for the material been locked
     */
    get isFrozen() {
      return this.checkReadyOnlyOnce;
    }
    /**
     * Locks updates for the material.
     *
     * Note: while a material is frozen, the scene can still rebind it at least
     * once per camera render (and again whenever another material was bound in
     * between). What can be skipped while the frozen material stays cached are
     * per-mesh updates performed during a rebind.
     *
     * This includes per-mesh morph target influences. If the same frozen
     * material is shared across several meshes that each have different
     * per-mesh morph influences, only the mesh that triggers the rebind updates
     * those values. Other meshes rendered afterward with the same cached frozen
     * material may reuse stale influences and render with the wrong values.
     *
     * For that scenario either keep the material unfrozen, clone the material
     * per mesh and freeze each clone, or `unfreeze()` before changing
     * influences and `freeze()` again afterwards.
     */
    freeze() {
      this.markDirty();
      this.checkReadyOnlyOnce = true;
    }
    /**
     * Unlocks updates for the material
     */
    unfreeze() {
      this.markDirty();
      this.checkReadyOnlyOnce = false;
    }
    /**
     * Specifies if the material is ready to be used
     * @param mesh defines the mesh to check
     * @param useInstances specifies if instances should be used
     * @returns a boolean indicating if the material is ready to be used
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    isReady(mesh, useInstances) {
      return true;
    }
    /**
     * Specifies that the submesh is ready to be used
     * @param mesh defines the mesh to check
     * @param subMesh defines which submesh to check
     * @param useInstances specifies that instances should be used
     * @returns a boolean indicating that the submesh is ready or not
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    isReadyForSubMesh(mesh, subMesh, useInstances) {
      const defines = subMesh.materialDefines;
      if (!defines) {
        return false;
      }
      this._eventInfo.isReadyForSubMesh = true;
      this._eventInfo.defines = defines;
      this._callbackPluginEventIsReadyForSubMesh(this._eventInfo);
      return this._eventInfo.isReadyForSubMesh;
    }
    /**
     * Returns the material effect
     * @returns the effect associated with the material
     */
    getEffect() {
      return this._drawWrapper.effect;
    }
    /**
     * Returns the current scene
     * @returns a Scene
     */
    getScene() {
      return this._scene;
    }
    /** @internal */
    _getEffectiveOrientation(mesh) {
      return this.sideOrientation !== null ? this.sideOrientation : mesh.sideOrientation;
    }
    /**
     * Gets the current transparency mode.
     */
    get transparencyMode() {
      return this._transparencyMode;
    }
    /**
     * Sets the transparency mode of the material.
     *
     * | Value | Type                                | Description |
     * | ----- | ----------------------------------- | ----------- |
     * | 0     | OPAQUE                              |             |
     * | 1     | ALPHATEST                           |             |
     * | 2     | ALPHABLEND                          |             |
     * | 3     | ALPHATESTANDBLEND                   |             |
     *
     */
    set transparencyMode(value) {
      if (this._transparencyMode === value) {
        return;
      }
      this._transparencyMode = value;
      this._markAllSubMeshesAsTexturesAndMiscDirty();
    }
    get _hasTransparencyMode() {
      return this._transparencyMode != null;
    }
    get _transparencyModeIsBlend() {
      return this._transparencyMode === _a2.MATERIAL_ALPHABLEND || this._transparencyMode === _a2.MATERIAL_ALPHATESTANDBLEND;
    }
    get _transparencyModeIsTest() {
      return this._transparencyMode === _a2.MATERIAL_ALPHATEST || this._transparencyMode === _a2.MATERIAL_ALPHATESTANDBLEND;
    }
    /**
     * Returns true if alpha blending should be disabled.
     */
    get _disableAlphaBlending() {
      return this._transparencyMode === _a2.MATERIAL_OPAQUE || this._transparencyMode === _a2.MATERIAL_ALPHATEST;
    }
    /**
     * Specifies whether or not this material should be rendered in alpha blend mode.
     * @returns a boolean specifying if alpha blending is needed
     * @deprecated Please use needAlphaBlendingForMesh instead
     */
    needAlphaBlending() {
      if (this._hasTransparencyMode) {
        return this._transparencyModeIsBlend;
      }
      if (this._disableAlphaBlending) {
        return false;
      }
      return this.alpha < 1;
    }
    /**
     * Specifies if the mesh will require alpha blending
     * @param mesh defines the mesh to check
     * @returns a boolean specifying if alpha blending is needed for the mesh
     */
    needAlphaBlendingForMesh(mesh) {
      if (this._hasTransparencyMode) {
        return this._transparencyModeIsBlend;
      }
      if (mesh.visibility < 1) {
        return true;
      }
      if (this._disableAlphaBlending) {
        return false;
      }
      return mesh.hasVertexAlpha || this.needAlphaBlending();
    }
    /**
     * Specifies whether or not this material should be rendered in alpha test mode.
     * @returns a boolean specifying if an alpha test is needed.
     * @deprecated Please use needAlphaTestingForMesh instead
     */
    needAlphaTesting() {
      if (this._hasTransparencyMode) {
        return this._transparencyModeIsTest;
      }
      return false;
    }
    /**
     * Specifies if material alpha testing should be turned on for the mesh
     * @param mesh defines the mesh to check
     * @returns a boolean specifying if alpha testing should be turned on for the mesh
     */
    needAlphaTestingForMesh(mesh) {
      if (this._hasTransparencyMode) {
        return this._transparencyModeIsTest;
      }
      return !this.needAlphaBlendingForMesh(mesh) && this.needAlphaTesting();
    }
    /**
     * Gets the texture used for the alpha test
     * @returns the texture to use for alpha testing
     */
    getAlphaTestTexture() {
      return null;
    }
    /**
     * Gets the factor by which the material's alpha test multiplies the alpha of its alpha test texture before comparing
     * it with the cutoff. Passes that alpha test with that texture alone, such as the depth renderer, use it to discard
     * the same texels as the material does.
     * @returns 1, unless the material's alpha test includes a constant alpha such as the material alpha
     * @internal
     */
    _getAlphaTestFactor() {
      return 1;
    }
    /**
     * Gets the texture whose red channel holds the alpha that the material alpha tests. getAlphaTestTexture() does not
     * return such a texture, because the passes that use it read the alpha channel. The depth renderer and the geometry
     * buffer renderer can read the red channel, and use this texture first. The shadow generator uses it to alpha test a
     * material that alpha tests all passes alike (see _alphaTestsAllPassesAlike()), as a material that returns one should,
     * and as the material's opacity texture when useOpacityTextureForTransparentShadow is set.
     * @returns the texture whose red channel the alpha test reads, or null if the alpha test does not read a red channel
     * @internal
     */
    _getRedChannelAlphaTestTexture() {
      return null;
    }
    /**
     * Gets whether the shadow generator and the geometry buffer renderer alpha test the material as the depth renderer
     * does: the red channel of _getRedChannelAlphaTestTexture(), or else the alpha channel of getAlphaTestTexture(), times
     * _getAlphaTestFactor(). The shadow generator then takes that texture and channel to alpha test the material, whatever
     * its transparent shadow options. When the material only blends, the shadow generator selects the texture from its own
     * options, as for any material, but the stock shadow map only samples it to dither a soft transparent shadow. When
     * false, the default, those two passes compare the texture alone, and the shadow generator always selects the texture
     * from its own options.
     * @returns true if the shadow generator and the geometry buffer renderer alpha test the material as the depth renderer does
     * @internal
     */
    _alphaTestsAllPassesAlike() {
      return false;
    }
    /**
     * Marks the material to indicate that it needs to be re-calculated
     * @param forceMaterialDirty - Forces the material to be marked as dirty for all components (same as this.markAsDirty(Material.AllDirtyFlag)). You should use this flag if the material is frozen and you want to force a recompilation.
     */
    markDirty(forceMaterialDirty = false) {
      const meshes = this.getScene().meshes;
      for (const mesh of meshes) {
        if (!mesh.subMeshes) {
          continue;
        }
        for (const subMesh of mesh.subMeshes) {
          for (let passId = 0; passId < subMesh._drawWrappers.length; passId++) {
            const drawWrapper = subMesh._drawWrappers[passId];
            if (!drawWrapper) {
              continue;
            }
            if (subMesh.getMaterial(true, passId) !== this) {
              continue;
            }
            if (this._materialContext === drawWrapper.materialContext) {
              drawWrapper._wasPreviouslyReady = false;
              drawWrapper._wasPreviouslyUsingInstances = null;
              drawWrapper._forceRebindOnNextCall = forceMaterialDirty;
            }
          }
        }
      }
      if (forceMaterialDirty) {
        this.markAsDirty(_a2.AllDirtyFlag);
      }
    }
    /**
     * @internal
     * Whether a draw with a side orientation (the material's when null) reverses its front faces, as _preBind sets it
     */
    _isReverseSide(overrideOrientation = null) {
      const orientation = overrideOrientation == null ? this.sideOrientation : overrideOrientation;
      return orientation === _a2.ClockWiseSideOrientation;
    }
    /**
     * @internal
     */
    _preBind(effect, overrideOrientation = null) {
      const engine = this._scene.getEngine();
      const reverse = this._isReverseSide(overrideOrientation);
      const effectiveDrawWrapper = effect ? effect : this._getDrawWrapper();
      if (IsWrapper(effectiveDrawWrapper) && effectiveDrawWrapper.materialContext) {
        effectiveDrawWrapper.materialContext.useVertexPulling = this.useVertexPulling;
      }
      engine.enableEffect(effectiveDrawWrapper);
      this._setStates(reverse);
      return reverse;
    }
    /**
     * @internal Sets the states a draw of the material sets in the engine before it binds (see _preBind): the culling, the depth offset
     * and the stencil. A draw a snapshot encodes again without binding sets them too, as its full draw did: its render pass reads the
     * stencil reference at the draw, and the draws after it inherit them
     * @param reverse whether the culling is reversed
     */
    _setStates(reverse) {
      this._scene.getEngine().setState(this.backFaceCulling, this.zOffset, false, reverse, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this.stencil, this.zOffsetUnits);
    }
    /**
     * Binds the material to the mesh
     * @param world defines the world transformation matrix
     * @param mesh defines the mesh to bind the material to
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    bind(world, mesh) {
    }
    /**
     * Gets the uniform buffer that bindForSubMesh binds to the "Material" uniform block of the effect.
     * Materials that bind a buffer to that block must override it (a shadow depth wrapper leaves out a material that binds none)
     * @returns the buffer, or null if the material binds no buffer to that block
     * @internal
     */
    _getMaterialBlockUniformBuffer() {
      return null;
    }
    /**
     * Initializes the uniform buffer layout for the shader.
     */
    buildUniformLayout() {
      const ubo = this._uniformBuffer;
      this._eventInfo.ubo = ubo;
      this._callbackPluginEventGeneric(8, this._eventInfo);
      ubo.create();
      this._uniformBufferLayoutBuilt = true;
    }
    /**
     * Binds the submesh to the material
     * @param world defines the world transformation matrix
     * @param mesh defines the mesh containing the submesh
     * @param subMesh defines the submesh to bind the material to
     */
    bindForSubMesh(world, mesh, subMesh) {
      const drawWrapper = subMesh._drawWrapper;
      this._eventInfo.subMesh = subMesh;
      this._callbackPluginEventBindForSubMesh(this._eventInfo);
      drawWrapper._forceRebindOnNextCall = false;
    }
    /**
     * Binds the world matrix to the material
     * @param world defines the world transformation matrix
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    bindOnlyWorldMatrix(world) {
    }
    /**
     * Binds the view matrix to the effect
     * @param effect defines the effect to bind the view matrix to
     */
    bindView(effect) {
      if (!this._useUBO) {
        effect.setMatrix("view", this.getScene().getViewMatrix());
      } else {
        this._needToBindSceneUbo = true;
      }
    }
    /**
     * Binds the view projection and projection matrices to the effect
     * @param effect defines the effect to bind the view projection and projection matrices to
     */
    bindViewProjection(effect) {
      if (!this._useUBO) {
        effect.setMatrix("viewProjection", this.getScene().getTransformMatrix());
        effect.setMatrix("projection", this.getScene().getProjectionMatrix());
        effect.setMatrix("inverseProjection", this.getScene().getInverseProjectionMatrix());
      } else {
        this._needToBindSceneUbo = true;
      }
    }
    /**
     * Binds the view matrix to the effect
     * @param effect defines the effect to bind the view matrix to
     * @param variableName name of the shader variable that will hold the eye position
     */
    bindEyePosition(effect, variableName) {
      if (!this._useUBO) {
        this._scene.bindEyePosition(effect, variableName);
      } else {
        this._needToBindSceneUbo = true;
      }
    }
    /**
     * Processes to execute after binding the material to a mesh
     * @param mesh defines the rendered mesh
     * @param effect defines the effect used to bind the material
     * @param _subMesh defines the subMesh that the material has been bound for
     */
    _afterBind(mesh, effect = null, _subMesh) {
      this._scene._cachedMaterial = this;
      if (this._needToBindSceneUbo) {
        if (effect) {
          this._needToBindSceneUbo = false;
          BindSceneUniformBuffer(effect, this.getScene().getSceneUniformBuffer());
          this._scene.finalizeSceneUbo();
        }
      }
      if (mesh) {
        this._scene._cachedVisibility = mesh.visibility;
      } else {
        this._scene._cachedVisibility = 1;
      }
      if (this._onBindObservable && mesh) {
        this._onBindObservable.notifyObservers(mesh);
      }
      if (this.disableDepthWrite) {
        const engine = this._scene.getEngine();
        this._cachedDepthWriteState = engine.getDepthWrite();
        engine.setDepthWrite(false);
      }
      if (this.disableColorWrite) {
        const engine = this._scene.getEngine();
        this._cachedColorWriteState = engine.getColorWrite();
        engine.setColorWrite(false);
      }
      if (this.depthFunction !== 0) {
        const engine = this._scene.getEngine();
        this._cachedDepthFunctionState = engine.getDepthFunction() || 0;
        engine.setDepthFunction(this.depthFunction);
      }
    }
    /**
     * Unbinds the material from the mesh
     */
    unbind() {
      this._scene.getSceneUniformBuffer().unbindEffect();
      if (this._onUnBindObservable) {
        this._onUnBindObservable.notifyObservers(this);
      }
      if (this.depthFunction !== 0) {
        const engine = this._scene.getEngine();
        engine.setDepthFunction(this._cachedDepthFunctionState);
      }
      if (this.disableDepthWrite) {
        const engine = this._scene.getEngine();
        engine.setDepthWrite(this._cachedDepthWriteState);
      }
      if (this.disableColorWrite) {
        const engine = this._scene.getEngine();
        engine.setColorWrite(this._cachedColorWriteState);
      }
    }
    /**
     * Returns the animatable textures.
     * @returns - Array of animatable textures.
     */
    getAnimatables() {
      this._eventInfo.animatables = [];
      this._callbackPluginEventGeneric(256, this._eventInfo);
      return this._eventInfo.animatables;
    }
    /**
     * Gets the active textures from the material
     * @returns an array of textures
     */
    getActiveTextures() {
      this._eventInfo.activeTextures = [];
      this._callbackPluginEventGeneric(512, this._eventInfo);
      return this._eventInfo.activeTextures;
    }
    /**
     * Specifies if the material uses a texture
     * @param texture defines the texture to check against the material
     * @returns a boolean specifying if the material uses the texture
     */
    hasTexture(texture) {
      this._eventInfo.hasTexture = false;
      this._eventInfo.texture = texture;
      this._callbackPluginEventGeneric(1024, this._eventInfo);
      return this._eventInfo.hasTexture;
    }
    /**
     * Makes a duplicate of the material, and gives it a new name
     * @param name defines the new name for the duplicated material
     * @returns the cloned material
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    clone(name) {
      return null;
    }
    _clonePlugins(targetMaterial, rootUrl) {
      const serializationObject = {};
      this._serializePlugins(serializationObject);
      _a2._ParsePlugins(serializationObject, targetMaterial, this._scene, rootUrl);
      if (this.pluginManager) {
        for (const plugin of this.pluginManager._plugins) {
          const targetPlugin = targetMaterial.pluginManager.getPlugin(plugin.name);
          if (targetPlugin) {
            plugin.copyTo(targetPlugin);
          }
        }
      }
    }
    /**
     * Gets the meshes bound to the material
     * @returns an array of meshes bound to the material
     */
    getBindedMeshes() {
      if (this.meshMap) {
        const result = [];
        for (const meshId in this.meshMap) {
          const mesh = this.meshMap[meshId];
          if (mesh) {
            result.push(mesh);
          }
        }
        return result;
      } else {
        const meshes = this._scene.meshes;
        return meshes.filter((mesh) => mesh.material === this);
      }
    }
    /**
     * Force shader compilation
     * @param mesh defines the mesh associated with this material
     * @param onCompiled defines a function to execute once the material is compiled
     * @param options defines the options to configure the compilation
     * @param onError defines a function to execute if the material fails compiling
     */
    forceCompilation(mesh, onCompiled, options, onError) {
      const localOptions = {
        clipPlane: false,
        useInstances: false,
        ...options
      };
      const scene = this.getScene();
      const currentHotSwapingState = this.allowShaderHotSwapping;
      this.allowShaderHotSwapping = false;
      const checkReady = () => {
        if (!this._scene || !this._scene.getEngine()) {
          return;
        }
        const clipPlaneState = scene.clipPlane;
        if (localOptions.clipPlane) {
          scene.clipPlane = new Plane(0, 0, 0, 1);
        }
        if (this._storeEffectOnSubMeshes) {
          let allDone = true, lastError = null;
          if (mesh.subMeshes) {
            const tempSubMesh = new SubMesh(0, 0, 0, 0, 0, mesh, void 0, false, false);
            if (tempSubMesh.materialDefines) {
              tempSubMesh.materialDefines._renderId = -1;
            }
            if (!this.isReadyForSubMesh(mesh, tempSubMesh, localOptions.useInstances)) {
              if (tempSubMesh.effect && tempSubMesh.effect.getCompilationError() && tempSubMesh.effect.allFallbacksProcessed()) {
                lastError = tempSubMesh.effect.getCompilationError();
              } else {
                allDone = false;
                setTimeout(checkReady, 16);
              }
            }
          }
          if (allDone) {
            this.allowShaderHotSwapping = currentHotSwapingState;
            if (lastError) {
              if (onError) {
                onError(lastError);
              }
            }
            if (onCompiled) {
              onCompiled(this);
            }
          }
        } else {
          if (this.isReady()) {
            this.allowShaderHotSwapping = currentHotSwapingState;
            if (onCompiled) {
              onCompiled(this);
            }
          } else {
            setTimeout(checkReady, 16);
          }
        }
        if (localOptions.clipPlane) {
          scene.clipPlane = clipPlaneState;
        }
      };
      checkReady();
    }
    /**
     * Force shader compilation
     * @param mesh defines the mesh that will use this material
     * @param options defines additional options for compiling the shaders
     * @returns a promise that resolves when the compilation completes
     */
    async forceCompilationAsync(mesh, options) {
      return await new Promise((resolve, reject) => {
        this.forceCompilation(mesh, () => {
          resolve();
        }, options, (reason) => {
          reject(reason);
        });
      });
    }
    /**
     * Marks a define in the material to indicate that it needs to be re-computed
     * @param flag defines a flag used to determine which parts of the material have to be marked as dirty
     */
    markAsDirty(flag) {
      if (this.getScene().blockMaterialDirtyMechanism || this._blockDirtyMechanism) {
        return;
      }
      _a2._DirtyCallbackArray.length = 0;
      if (flag & _a2.ImageProcessingDirtyFlag) {
        _a2._DirtyCallbackArray.push(_a2._ImageProcessingDirtyCallBack);
      }
      if (flag & _a2.TextureDirtyFlag) {
        _a2._DirtyCallbackArray.push(_a2._TextureDirtyCallBack);
      }
      if (flag & _a2.LightDirtyFlag) {
        _a2._DirtyCallbackArray.push(_a2._LightsDirtyCallBack);
      }
      if (flag & _a2.FresnelDirtyFlag) {
        _a2._DirtyCallbackArray.push(_a2._FresnelDirtyCallBack);
      }
      if (flag & _a2.AttributesDirtyFlag) {
        _a2._DirtyCallbackArray.push(_a2._AttributeDirtyCallBack);
      }
      if (flag & _a2.MiscDirtyFlag) {
        _a2._DirtyCallbackArray.push(_a2._MiscDirtyCallBack);
      }
      if (flag & _a2.PrePassDirtyFlag) {
        _a2._DirtyCallbackArray.push(_a2._PrePassDirtyCallBack);
      }
      if (_a2._DirtyCallbackArray.length) {
        this._markAllSubMeshesAsDirty(_a2._RunDirtyCallBacks);
      }
      this.getScene().resetCachedMaterial();
    }
    /**
     * Resets the draw wrappers cache for all submeshes that are using this material
     */
    resetDrawCache() {
      const meshes = this.getScene().meshes;
      for (const mesh of meshes) {
        if (!mesh.subMeshes) {
          continue;
        }
        for (const subMesh of mesh.subMeshes) {
          for (let passId = 0; passId < subMesh._drawWrappers.length; passId++) {
            const drawWrapper = subMesh._drawWrappers[passId];
            if (!drawWrapper) {
              continue;
            }
            if (subMesh.getMaterial(true, passId) !== this) {
              continue;
            }
            subMesh.resetDrawCache(passId);
          }
        }
      }
    }
    /**
     * Marks all submeshes of a material to indicate that their material defines need to be re-calculated
     * @param func defines a function which checks material defines against the submeshes
     */
    _markAllSubMeshesAsDirty(func) {
      this._drawCacheVersion++;
      const scene = this.getScene();
      if (scene.blockMaterialDirtyMechanism || this._blockDirtyMechanism) {
        return;
      }
      const meshes = scene.meshes;
      for (const mesh of meshes) {
        if (!mesh.subMeshes) {
          continue;
        }
        for (const subMesh of mesh.subMeshes) {
          const drawWrappers = subMesh._drawWrappers;
          if (!drawWrappers.length || !subMesh._mayRenderWithMaterial(this)) {
            continue;
          }
          for (let passId = 0; passId < drawWrappers.length; passId++) {
            const drawWrapper = drawWrappers[passId];
            if (!drawWrapper) {
              continue;
            }
            if (subMesh.getMaterial(true, passId) !== this || !drawWrapper.defines || !drawWrapper.defines.markAllAsDirty) {
              continue;
            }
            if (this._materialContext === drawWrapper.materialContext) {
              func(drawWrapper.defines);
            }
          }
        }
      }
    }
    /**
     * Indicates that the scene should check if the rendering now needs a prepass
     */
    _markScenePrePassDirty() {
      if (this.getScene().blockMaterialDirtyMechanism || this._blockDirtyMechanism) {
        return;
      }
      const prePassRenderer = this.getScene().enablePrePassRenderer();
      if (prePassRenderer) {
        prePassRenderer.markAsDirty();
      }
    }
    /**
     * Indicates that we need to re-calculated for all submeshes
     */
    _markAllSubMeshesAsAllDirty() {
      this._markAllSubMeshesAsDirty(_a2._AllDirtyCallBack);
    }
    /**
     * Indicates that image processing needs to be re-calculated for all submeshes
     */
    _markAllSubMeshesAsImageProcessingDirty() {
      this._markAllSubMeshesAsDirty(_a2._ImageProcessingDirtyCallBack);
    }
    /**
     * Indicates that textures need to be re-calculated for all submeshes
     */
    _markAllSubMeshesAsTexturesDirty() {
      this._markAllSubMeshesAsDirty(_a2._TextureDirtyCallBack);
    }
    /**
     * Indicates that fresnel needs to be re-calculated for all submeshes
     */
    _markAllSubMeshesAsFresnelDirty() {
      this._markAllSubMeshesAsDirty(_a2._FresnelDirtyCallBack);
    }
    /**
     * Indicates that fresnel and misc need to be re-calculated for all submeshes
     */
    _markAllSubMeshesAsFresnelAndMiscDirty() {
      this._markAllSubMeshesAsDirty(_a2._FresnelAndMiscDirtyCallBack);
    }
    /**
     * Indicates that lights need to be re-calculated for all submeshes
     */
    _markAllSubMeshesAsLightsDirty() {
      this._markAllSubMeshesAsDirty(_a2._LightsDirtyCallBack);
    }
    /**
     * Indicates that attributes need to be re-calculated for all submeshes
     */
    _markAllSubMeshesAsAttributesDirty() {
      this._markAllSubMeshesAsDirty(_a2._AttributeDirtyCallBack);
    }
    /**
     * Indicates that misc needs to be re-calculated for all submeshes
     */
    _markAllSubMeshesAsMiscDirty() {
      this._markAllSubMeshesAsDirty(_a2._MiscDirtyCallBack);
    }
    /**
     * Indicates that prepass needs to be re-calculated for all submeshes
     */
    _markAllSubMeshesAsPrePassDirty() {
      this._markAllSubMeshesAsDirty(_a2._PrePassDirtyCallBack);
    }
    /**
     * Indicates that textures and misc need to be re-calculated for all submeshes
     */
    _markAllSubMeshesAsTexturesAndMiscDirty() {
      this._markAllSubMeshesAsDirty(_a2._TextureAndMiscDirtyCallBack);
    }
    _checkScenePerformancePriority() {
      if (this._scene.performancePriority !== 0) {
        this.checkReadyOnlyOnce = true;
        const observer = this._scene.onScenePerformancePriorityChangedObservable.addOnce(() => {
          this.checkReadyOnlyOnce = false;
        });
        this.onDisposeObservable.add(() => {
          this._scene.onScenePerformancePriorityChangedObservable.remove(observer);
        });
      }
    }
    /**
     * Sets the required values to the prepass renderer.
     * @param prePassRenderer defines the prepass renderer to setup.
     * @returns true if the pre pass is needed.
     */
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    setPrePassRenderer(prePassRenderer) {
      return false;
    }
    /**
     * Disposes the material
     * @param _forceDisposeEffect kept for backward compat. We reference count the effect now.
     * @param forceDisposeTextures specifies if textures should be forcefully disposed
     * @param notBoundToMesh specifies if the material that is being disposed is known to be not bound to any mesh
     */
    dispose(_forceDisposeEffect, forceDisposeTextures, notBoundToMesh) {
      const scene = this.getScene();
      scene.stopAnimation(this);
      scene.freeProcessedMaterials();
      scene.removeMaterial(this);
      this._eventInfo.forceDisposeTextures = forceDisposeTextures;
      this._callbackPluginEventGeneric(2, this._eventInfo);
      if (this._parentContainer) {
        const index = this._parentContainer.materials.indexOf(this);
        if (index > -1) {
          this._parentContainer.materials.splice(index, 1);
        }
        this._parentContainer = null;
      }
      if (notBoundToMesh !== true) {
        if (this.meshMap) {
          for (const meshId in this.meshMap) {
            const mesh = this.meshMap[meshId];
            this._disposeMeshResources(mesh);
          }
        } else {
          const meshes = scene.meshes;
          for (const mesh of meshes) {
            this._disposeMeshResources(mesh);
          }
        }
      }
      this._uniformBuffer.dispose();
      if (this._drawWrapper.effect) {
        if (!this._storeEffectOnSubMeshes) {
          this._drawWrapper.effect.dispose();
        }
        this._drawWrapper.effect = null;
      }
      this.metadata = null;
      this.onDisposeObservable.notifyObservers(this);
      this.onDisposeObservable.clear();
      if (this._onBindObservable) {
        this._onBindObservable.clear();
      }
      if (this._onUnBindObservable) {
        this._onUnBindObservable.clear();
      }
      if (this._onEffectCreatedObservable) {
        this._onEffectCreatedObservable.clear();
      }
      if (this._eventInfo) {
        this._eventInfo = {};
      }
    }
    _disposeMeshResources(mesh) {
      var _a3;
      if (!mesh) {
        return;
      }
      const geometry = mesh.geometry;
      const materialForRenderPass = mesh._internalAbstractMeshDataInfo._materialForRenderPass;
      if (this._storeEffectOnSubMeshes) {
        if (mesh.subMeshes && materialForRenderPass) {
          for (const subMesh of mesh.subMeshes) {
            const drawWrappers = subMesh._drawWrappers;
            for (let renderPassIndex = 0; renderPassIndex < drawWrappers.length; renderPassIndex++) {
              const effect = (_a3 = drawWrappers[renderPassIndex]) == null ? void 0 : _a3.effect;
              if (!effect) {
                continue;
              }
              const material = materialForRenderPass[renderPassIndex];
              if (material === this) {
                geometry == null ? void 0 : geometry._releaseVertexArrayObject(effect);
                subMesh._removeDrawWrapper(renderPassIndex, true, true);
              }
            }
          }
        }
      } else {
        geometry == null ? void 0 : geometry._releaseVertexArrayObject(this._drawWrapper.effect);
      }
      if (mesh.material === this && !mesh.sourceMesh) {
        mesh.material = null;
      }
    }
    /**
     * Serializes this material
     * @returns the serialized material object
     */
    serialize() {
      const serializationObject = SerializationHelper.Serialize(this);
      serializationObject.stencil = this.stencil.serialize();
      serializationObject.uniqueId = this.uniqueId;
      this._serializePlugins(serializationObject);
      return serializationObject;
    }
    _serializePlugins(serializationObject) {
      serializationObject.plugins = {};
      if (this.pluginManager) {
        for (const plugin of this.pluginManager._plugins) {
          if (!plugin.doNotSerialize) {
            serializationObject.plugins[plugin.getClassName()] = plugin.serialize();
          }
        }
      }
    }
    /**
     * Parses the alpha mode from the material data to parse
     * @param parsedMaterial defines the material data to parse
     * @param material defines the material to update
     */
    static ParseAlphaMode(parsedMaterial, material) {
      if (parsedMaterial._alphaMode !== void 0) {
        material._alphaMode = Array.isArray(parsedMaterial._alphaMode) ? [...parsedMaterial._alphaMode] : [parsedMaterial._alphaMode];
      } else if (parsedMaterial.alphaMode !== void 0) {
        material._alphaMode = Array.isArray(parsedMaterial.alphaMode) ? [...parsedMaterial.alphaMode] : [parsedMaterial.alphaMode];
      } else {
        material._alphaMode = [2];
      }
    }
    /**
     * Creates a material from parsed material data
     * @param parsedMaterial defines parsed material data
     * @param scene defines the hosting scene
     * @param rootUrl defines the root URL to use to load textures
     * @returns a new material
     */
    static Parse(parsedMaterial, scene, rootUrl) {
      if (!parsedMaterial.customType) {
        parsedMaterial.customType = "BABYLON.StandardMaterial";
      } else if (parsedMaterial.customType === "BABYLON.PBRMaterial" && parsedMaterial.overloadedAlbedo) {
        parsedMaterial.customType = "BABYLON.LegacyPBRMaterial";
        if (!BABYLON.LegacyPBRMaterial) {
          Logger.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials library.");
          return null;
        }
      }
      const materialType = Tools.Instantiate(parsedMaterial.customType);
      const material = materialType.Parse(parsedMaterial, scene, rootUrl);
      material._loadedUniqueId = parsedMaterial.uniqueId;
      _a2.ParseAlphaMode(parsedMaterial, material);
      return material;
    }
    static _ParsePlugins(serializationObject, material, scene, rootUrl) {
      var _a3;
      if (!serializationObject.plugins) {
        return;
      }
      for (const pluginClassName in serializationObject.plugins) {
        const pluginData = serializationObject.plugins[pluginClassName];
        let plugin = (_a3 = material.pluginManager) == null ? void 0 : _a3.getPlugin(pluginData.name);
        if (!plugin) {
          const pluginClassType = Tools.Instantiate("BABYLON." + pluginClassName);
          if (pluginClassType) {
            plugin = new pluginClassType(material);
          }
        }
        plugin == null ? void 0 : plugin.parse(pluginData, scene, rootUrl);
      }
    }
  }, (() => {
    const _metadata = typeof Symbol === "function" && Symbol.metadata ? /* @__PURE__ */ Object.create(null) : void 0;
    _id_decorators = [serialize()];
    _uniqueId_decorators = [serialize()];
    _name_decorators = [serialize()];
    _metadata_decorators = [serialize()];
    _checkReadyOnEveryCall_decorators = [serialize()];
    _checkReadyOnlyOnce_decorators = [serialize()];
    _state_decorators = [serialize()];
    __alpha_decorators = [serialize("alpha")];
    __backFaceCulling_decorators = [serialize("backFaceCulling")];
    __textureRepetitionMode_decorators = [serialize("textureRepetitionMode")];
    _textureRepetitionHexTilingParams_decorators = [serialize("textureRepetitionHexTilingParams")];
    __cullBackFaces_decorators = [serialize("cullBackFaces")];
    _sideOrientation_decorators = [serialize()];
    __alphaMode_decorators = [serialize()];
    __needDepthPrePass_decorators = [serialize()];
    _disableDepthWrite_decorators = [serialize()];
    _disableColorWrite_decorators = [serialize()];
    _forceDepthWrite_decorators = [serialize()];
    _depthFunction_decorators = [serialize()];
    _separateCullingPass_decorators = [serialize()];
    __fogEnabled_decorators = [serialize("fogEnabled")];
    _pointSize_decorators = [serialize()];
    _zOffset_decorators = [serialize()];
    _zOffsetUnits_decorators = [serialize()];
    _get_pointsCloud_decorators = [serialize()];
    _get_fillMode_decorators = [serialize()];
    _get_useLogarithmicDepth_decorators = [serialize()];
    __isVertexOutputInvariant_decorators = [serialize()];
    _get_transparencyMode_decorators = [serialize()];
    __esDecorate(_a2, null, _get_pointsCloud_decorators, { kind: "getter", name: "pointsCloud", static: false, private: false, access: { has: (obj) => "pointsCloud" in obj, get: (obj) => obj.pointsCloud }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_fillMode_decorators, { kind: "getter", name: "fillMode", static: false, private: false, access: { has: (obj) => "fillMode" in obj, get: (obj) => obj.fillMode }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_useLogarithmicDepth_decorators, { kind: "getter", name: "useLogarithmicDepth", static: false, private: false, access: { has: (obj) => "useLogarithmicDepth" in obj, get: (obj) => obj.useLogarithmicDepth }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(_a2, null, _get_transparencyMode_decorators, { kind: "getter", name: "transparencyMode", static: false, private: false, access: { has: (obj) => "transparencyMode" in obj, get: (obj) => obj.transparencyMode }, metadata: _metadata }, null, _instanceExtraInitializers);
    __esDecorate(null, null, _id_decorators, { kind: "field", name: "id", static: false, private: false, access: { has: (obj) => "id" in obj, get: (obj) => obj.id, set: (obj, value) => {
      obj.id = value;
    } }, metadata: _metadata }, _id_initializers, _id_extraInitializers);
    __esDecorate(null, null, _uniqueId_decorators, { kind: "field", name: "uniqueId", static: false, private: false, access: { has: (obj) => "uniqueId" in obj, get: (obj) => obj.uniqueId, set: (obj, value) => {
      obj.uniqueId = value;
    } }, metadata: _metadata }, _uniqueId_initializers, _uniqueId_extraInitializers);
    __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: (obj) => "name" in obj, get: (obj) => obj.name, set: (obj, value) => {
      obj.name = value;
    } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
    __esDecorate(null, null, _metadata_decorators, { kind: "field", name: "metadata", static: false, private: false, access: { has: (obj) => "metadata" in obj, get: (obj) => obj.metadata, set: (obj, value) => {
      obj.metadata = value;
    } }, metadata: _metadata }, _metadata_initializers, _metadata_extraInitializers);
    __esDecorate(null, null, _checkReadyOnEveryCall_decorators, { kind: "field", name: "checkReadyOnEveryCall", static: false, private: false, access: { has: (obj) => "checkReadyOnEveryCall" in obj, get: (obj) => obj.checkReadyOnEveryCall, set: (obj, value) => {
      obj.checkReadyOnEveryCall = value;
    } }, metadata: _metadata }, _checkReadyOnEveryCall_initializers, _checkReadyOnEveryCall_extraInitializers);
    __esDecorate(null, null, _checkReadyOnlyOnce_decorators, { kind: "field", name: "checkReadyOnlyOnce", static: false, private: false, access: { has: (obj) => "checkReadyOnlyOnce" in obj, get: (obj) => obj.checkReadyOnlyOnce, set: (obj, value) => {
      obj.checkReadyOnlyOnce = value;
    } }, metadata: _metadata }, _checkReadyOnlyOnce_initializers, _checkReadyOnlyOnce_extraInitializers);
    __esDecorate(null, null, _state_decorators, { kind: "field", name: "state", static: false, private: false, access: { has: (obj) => "state" in obj, get: (obj) => obj.state, set: (obj, value) => {
      obj.state = value;
    } }, metadata: _metadata }, _state_initializers, _state_extraInitializers);
    __esDecorate(null, null, __alpha_decorators, { kind: "field", name: "_alpha", static: false, private: false, access: { has: (obj) => "_alpha" in obj, get: (obj) => obj._alpha, set: (obj, value) => {
      obj._alpha = value;
    } }, metadata: _metadata }, __alpha_initializers, __alpha_extraInitializers);
    __esDecorate(null, null, __backFaceCulling_decorators, { kind: "field", name: "_backFaceCulling", static: false, private: false, access: { has: (obj) => "_backFaceCulling" in obj, get: (obj) => obj._backFaceCulling, set: (obj, value) => {
      obj._backFaceCulling = value;
    } }, metadata: _metadata }, __backFaceCulling_initializers, __backFaceCulling_extraInitializers);
    __esDecorate(null, null, __textureRepetitionMode_decorators, { kind: "field", name: "_textureRepetitionMode", static: false, private: false, access: { has: (obj) => "_textureRepetitionMode" in obj, get: (obj) => obj._textureRepetitionMode, set: (obj, value) => {
      obj._textureRepetitionMode = value;
    } }, metadata: _metadata }, __textureRepetitionMode_initializers, __textureRepetitionMode_extraInitializers);
    __esDecorate(null, null, _textureRepetitionHexTilingParams_decorators, { kind: "field", name: "textureRepetitionHexTilingParams", static: false, private: false, access: { has: (obj) => "textureRepetitionHexTilingParams" in obj, get: (obj) => obj.textureRepetitionHexTilingParams, set: (obj, value) => {
      obj.textureRepetitionHexTilingParams = value;
    } }, metadata: _metadata }, _textureRepetitionHexTilingParams_initializers, _textureRepetitionHexTilingParams_extraInitializers);
    __esDecorate(null, null, __cullBackFaces_decorators, { kind: "field", name: "_cullBackFaces", static: false, private: false, access: { has: (obj) => "_cullBackFaces" in obj, get: (obj) => obj._cullBackFaces, set: (obj, value) => {
      obj._cullBackFaces = value;
    } }, metadata: _metadata }, __cullBackFaces_initializers, __cullBackFaces_extraInitializers);
    __esDecorate(null, null, _sideOrientation_decorators, { kind: "field", name: "sideOrientation", static: false, private: false, access: { has: (obj) => "sideOrientation" in obj, get: (obj) => obj.sideOrientation, set: (obj, value) => {
      obj.sideOrientation = value;
    } }, metadata: _metadata }, _sideOrientation_initializers, _sideOrientation_extraInitializers);
    __esDecorate(null, null, __alphaMode_decorators, { kind: "field", name: "_alphaMode", static: false, private: false, access: { has: (obj) => "_alphaMode" in obj, get: (obj) => obj._alphaMode, set: (obj, value) => {
      obj._alphaMode = value;
    } }, metadata: _metadata }, __alphaMode_initializers, __alphaMode_extraInitializers);
    __esDecorate(null, null, __needDepthPrePass_decorators, { kind: "field", name: "_needDepthPrePass", static: false, private: false, access: { has: (obj) => "_needDepthPrePass" in obj, get: (obj) => obj._needDepthPrePass, set: (obj, value) => {
      obj._needDepthPrePass = value;
    } }, metadata: _metadata }, __needDepthPrePass_initializers, __needDepthPrePass_extraInitializers);
    __esDecorate(null, null, _disableDepthWrite_decorators, { kind: "field", name: "disableDepthWrite", static: false, private: false, access: { has: (obj) => "disableDepthWrite" in obj, get: (obj) => obj.disableDepthWrite, set: (obj, value) => {
      obj.disableDepthWrite = value;
    } }, metadata: _metadata }, _disableDepthWrite_initializers, _disableDepthWrite_extraInitializers);
    __esDecorate(null, null, _disableColorWrite_decorators, { kind: "field", name: "disableColorWrite", static: false, private: false, access: { has: (obj) => "disableColorWrite" in obj, get: (obj) => obj.disableColorWrite, set: (obj, value) => {
      obj.disableColorWrite = value;
    } }, metadata: _metadata }, _disableColorWrite_initializers, _disableColorWrite_extraInitializers);
    __esDecorate(null, null, _forceDepthWrite_decorators, { kind: "field", name: "forceDepthWrite", static: false, private: false, access: { has: (obj) => "forceDepthWrite" in obj, get: (obj) => obj.forceDepthWrite, set: (obj, value) => {
      obj.forceDepthWrite = value;
    } }, metadata: _metadata }, _forceDepthWrite_initializers, _forceDepthWrite_extraInitializers);
    __esDecorate(null, null, _depthFunction_decorators, { kind: "field", name: "depthFunction", static: false, private: false, access: { has: (obj) => "depthFunction" in obj, get: (obj) => obj.depthFunction, set: (obj, value) => {
      obj.depthFunction = value;
    } }, metadata: _metadata }, _depthFunction_initializers, _depthFunction_extraInitializers);
    __esDecorate(null, null, _separateCullingPass_decorators, { kind: "field", name: "separateCullingPass", static: false, private: false, access: { has: (obj) => "separateCullingPass" in obj, get: (obj) => obj.separateCullingPass, set: (obj, value) => {
      obj.separateCullingPass = value;
    } }, metadata: _metadata }, _separateCullingPass_initializers, _separateCullingPass_extraInitializers);
    __esDecorate(null, null, __fogEnabled_decorators, { kind: "field", name: "_fogEnabled", static: false, private: false, access: { has: (obj) => "_fogEnabled" in obj, get: (obj) => obj._fogEnabled, set: (obj, value) => {
      obj._fogEnabled = value;
    } }, metadata: _metadata }, __fogEnabled_initializers, __fogEnabled_extraInitializers);
    __esDecorate(null, null, _pointSize_decorators, { kind: "field", name: "pointSize", static: false, private: false, access: { has: (obj) => "pointSize" in obj, get: (obj) => obj.pointSize, set: (obj, value) => {
      obj.pointSize = value;
    } }, metadata: _metadata }, _pointSize_initializers, _pointSize_extraInitializers);
    __esDecorate(null, null, _zOffset_decorators, { kind: "field", name: "zOffset", static: false, private: false, access: { has: (obj) => "zOffset" in obj, get: (obj) => obj.zOffset, set: (obj, value) => {
      obj.zOffset = value;
    } }, metadata: _metadata }, _zOffset_initializers, _zOffset_extraInitializers);
    __esDecorate(null, null, _zOffsetUnits_decorators, { kind: "field", name: "zOffsetUnits", static: false, private: false, access: { has: (obj) => "zOffsetUnits" in obj, get: (obj) => obj.zOffsetUnits, set: (obj, value) => {
      obj.zOffsetUnits = value;
    } }, metadata: _metadata }, _zOffsetUnits_initializers, _zOffsetUnits_extraInitializers);
    __esDecorate(null, null, __isVertexOutputInvariant_decorators, { kind: "field", name: "_isVertexOutputInvariant", static: false, private: false, access: { has: (obj) => "_isVertexOutputInvariant" in obj, get: (obj) => obj._isVertexOutputInvariant, set: (obj, value) => {
      obj._isVertexOutputInvariant = value;
    } }, metadata: _metadata }, __isVertexOutputInvariant_initializers, __isVertexOutputInvariant_extraInitializers);
    if (_metadata) Object.defineProperty(_a2, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
  })(), /**
   * Returns the triangle fill mode
   */
  _a2.TriangleFillMode = 0, /**
   * Returns the wireframe mode
   */
  _a2.WireFrameFillMode = 1, /**
   * Returns the point fill mode
   */
  _a2.PointFillMode = 2, /**
   * Returns the point list draw mode
   */
  _a2.PointListDrawMode = 3, /**
   * Returns the line list draw mode
   */
  _a2.LineListDrawMode = 4, /**
   * Returns the line loop draw mode
   */
  _a2.LineLoopDrawMode = 5, /**
   * Returns the line strip draw mode
   */
  _a2.LineStripDrawMode = 6, /**
   * Returns the triangle strip draw mode
   */
  _a2.TriangleStripDrawMode = 7, /**
   * Returns the triangle fan draw mode
   */
  _a2.TriangleFanDrawMode = 8, /**
   * Stores the clock-wise side orientation
   */
  _a2.ClockWiseSideOrientation = 0, /**
   * Stores the counter clock-wise side orientation
   */
  _a2.CounterClockWiseSideOrientation = 1, /**
   * The dirty image processing flag value
   */
  _a2.ImageProcessingDirtyFlag = 64, /**
   * The dirty texture flag value
   */
  _a2.TextureDirtyFlag = 1, /**
   * The dirty light flag value
   */
  _a2.LightDirtyFlag = 2, /**
   * The dirty fresnel flag value
   */
  _a2.FresnelDirtyFlag = 4, /**
   * The dirty attribute flag value
   */
  _a2.AttributesDirtyFlag = 8, /**
   * The dirty misc flag value
   */
  _a2.MiscDirtyFlag = 16, /**
   * The dirty prepass flag value
   */
  _a2.PrePassDirtyFlag = 32, /**
   * The all dirty flag value
   */
  _a2.AllDirtyFlag = 127, /**
   * MaterialTransparencyMode: No transparency mode, Alpha channel is not use.
   */
  _a2.MATERIAL_OPAQUE = 0, /**
   * MaterialTransparencyMode: Alpha Test mode, pixel are discarded below a certain threshold defined by the alpha cutoff value.
   */
  _a2.MATERIAL_ALPHATEST = 1, /**
   * MaterialTransparencyMode: Pixels are blended (according to the alpha mode) with the already drawn pixels in the current frame buffer.
   */
  _a2.MATERIAL_ALPHABLEND = 2, /**
   * MaterialTransparencyMode: Pixels are blended (according to the alpha mode) with the already drawn pixels in the current frame buffer.
   * They are also discarded below the alpha cutoff threshold to improve performances.
   */
  _a2.MATERIAL_ALPHATESTANDBLEND = 3, /**
   * The Whiteout method is used to blend normals.
   * Details of the algorithm can be found here: https://blog.selfshadow.com/publications/blending-in-detail/
   */
  _a2.MATERIAL_NORMALBLENDMETHOD_WHITEOUT = 0, /**
   * The Reoriented Normal Mapping method is used to blend normals.
   * Details of the algorithm can be found here: https://blog.selfshadow.com/publications/blending-in-detail/
   */
  _a2.MATERIAL_NORMALBLENDMETHOD_RNM = 1, /**
   * PBRMaterialLightFalloff Physical: light is falling off following the inverse squared distance law.
   */
  _a2.LIGHTFALLOFF_PHYSICAL = 0, /**
   * PBRMaterialLightFalloff gltf: light is falling off as described in the gltf moving to PBR document
   * to enhance interoperability with other engines.
   */
  _a2.LIGHTFALLOFF_GLTF = 1, /**
   * PBRMaterialLightFalloff Standard: light is falling off like in the standard material
   * to enhance interoperability with other materials.
   */
  _a2.LIGHTFALLOFF_STANDARD = 2, /**
   * Event observable which raises global events common to all materials (like MaterialPluginEvent.Created)
   */
  _a2.OnEventObservable = new Observable(), /**
   * If true, all materials will have their vertex output set to invariant (see the vertexOutputInvariant property).
   */
  _a2.ForceVertexOutputInvariant = false, _a2._AllDirtyCallBack = (defines) => defines.markAllAsDirty(), _a2._ImageProcessingDirtyCallBack = (defines) => defines.markAsImageProcessingDirty(), _a2._TextureDirtyCallBack = (defines) => defines.markAsTexturesDirty(), _a2._FresnelDirtyCallBack = (defines) => defines.markAsFresnelDirty(), _a2._MiscDirtyCallBack = (defines) => defines.markAsMiscDirty(), _a2._PrePassDirtyCallBack = (defines) => defines.markAsPrePassDirty(), _a2._LightsDirtyCallBack = (defines) => defines.markAsLightDirty(), _a2._AttributeDirtyCallBack = (defines) => defines.markAsAttributesDirty(), _a2._FresnelAndMiscDirtyCallBack = (defines) => {
    _a2._FresnelDirtyCallBack(defines);
    _a2._MiscDirtyCallBack(defines);
  }, _a2._TextureAndMiscDirtyCallBack = (defines) => {
    _a2._TextureDirtyCallBack(defines);
    _a2._MiscDirtyCallBack(defines);
  }, _a2._DirtyCallbackArray = [], _a2._RunDirtyCallBacks = (defines) => {
    for (const cb of _a2._DirtyCallbackArray) {
      cb(defines);
    }
  }, _a2;
})();
if (!Object.getOwnPropertyDescriptor(Material.prototype, "pluginManager")) {
  Object.defineProperty(Material.prototype, "pluginManager", _MissingSideEffectProperty("Material", "pluginManager"));
}

// node_modules/@babylonjs/core/Materials/materialHelper.geometryrendering.js
function _GetGeometryRenderingObjectId(mesh, provider, maxObjectId = 16777215) {
  const objectId = provider(mesh);
  if (!Number.isInteger(objectId) || objectId < 0 || objectId > maxObjectId) {
    throw new Error(`Invalid geometry object ID ${objectId} for mesh "${mesh.name}". Object IDs must be integers between 0 and 0x${maxObjectId.toString(16).toUpperCase()}.`);
  }
  return objectId;
}
function _GetGeometryRenderingMeshBlendTag(mesh, provider) {
  const tag = provider(mesh);
  if (!Number.isInteger(tag) || tag < 0 || tag > 255 || tag !== 0 && (tag & 63) === 0) {
    throw new Error(`Invalid geometry mesh-blending tag ${tag} for mesh "${mesh.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
  }
  return tag;
}
var GeometryRenderingTextureClearType;
(function(GeometryRenderingTextureClearType2) {
  GeometryRenderingTextureClearType2[GeometryRenderingTextureClearType2["Zero"] = 0] = "Zero";
  GeometryRenderingTextureClearType2[GeometryRenderingTextureClearType2["One"] = 1] = "One";
  GeometryRenderingTextureClearType2[GeometryRenderingTextureClearType2["MaxViewZ"] = 2] = "MaxViewZ";
  GeometryRenderingTextureClearType2[GeometryRenderingTextureClearType2["NoClear"] = 3] = "NoClear";
})(GeometryRenderingTextureClearType || (GeometryRenderingTextureClearType = {}));
var MaterialHelperGeometryRendering = class _MaterialHelperGeometryRendering {
  /**
   * Creates a new geometry rendering configuration.
   * @param renderPassId Render pass id the configuration is created for.
   * @returns The created configuration.
   */
  static CreateConfiguration(renderPassId) {
    _MaterialHelperGeometryRendering._Configurations[renderPassId] = {
      defines: {},
      previousWorldMatrices: {},
      previousViewProjection: Matrix.Zero(),
      currentViewProjection: Matrix.Zero(),
      previousBones: {},
      lastUpdateFrameId: -1,
      excludedSkinnedMesh: [],
      reverseCulling: false,
      objectIdIsRedFormat: false
    };
    return _MaterialHelperGeometryRendering._Configurations[renderPassId];
  }
  /**
   * Deletes a geometry rendering configuration.
   * @param renderPassId The render pass id of the configuration to delete.
   */
  static DeleteConfiguration(renderPassId) {
    delete _MaterialHelperGeometryRendering._Configurations[renderPassId];
  }
  /**
   * Gets a geometry rendering configuration.
   * @param renderPassId The render pass id of the configuration to get.
   * @returns The configuration.
   */
  static GetConfiguration(renderPassId) {
    return _MaterialHelperGeometryRendering._Configurations[renderPassId];
  }
  /** @internal */
  static _PrepareConfiguration(renderPassId, attachments, colorAttachments) {
    const configuration = _MaterialHelperGeometryRendering._Configurations[renderPassId];
    configuration._attachments = attachments;
    configuration._colorAttachments = colorAttachments;
    configuration._mrtCount = attachments.length;
    let defines = "#define PREPASS\n";
    for (const description of _MaterialHelperGeometryRendering.GeometryTextureDescriptions) {
      const index = configuration.defines[description.defineIndex];
      if (index !== void 0) {
        defines += `#define ${description.define}
#define ${description.defineIndex} ${index}
`;
      }
    }
    if (configuration.objectIdIsRedFormat) {
      defines += "#define PREPASS_OBJECT_ID_R8\n";
    }
    configuration._defines = defines + `#define SCENE_MRT_COUNT ${attachments.length}
`;
  }
  /** @internal */
  static _PrepareStringDefines(renderPassId, defines) {
    const configuration = _MaterialHelperGeometryRendering._Configurations[renderPassId];
    if (!(configuration == null ? void 0 : configuration._defines)) {
      return false;
    }
    defines.push(configuration._defines);
    return true;
  }
  /** @internal */
  static _BindAttachmentsForEffect(engine, effect) {
    const configuration = _MaterialHelperGeometryRendering._Configurations[engine.currentRenderPassId];
    if (!(configuration == null ? void 0 : configuration._attachments)) {
      return true;
    }
    engine.bindAttachments(effect._multiTarget ? configuration._attachments : configuration._colorAttachments);
    return effect._multiTarget || configuration.defines["PREPASS_COLOR_INDEX"] !== void 0;
  }
  /** @internal */
  static _RestoreAttachments(engine) {
    const configuration = _MaterialHelperGeometryRendering._Configurations[engine.currentRenderPassId];
    if (configuration == null ? void 0 : configuration._colorAttachments) {
      engine.bindAttachments(configuration._colorAttachments);
    }
  }
  /** @internal */
  static _BindColorAttachments(engine) {
    const configuration = _MaterialHelperGeometryRendering._Configurations[engine.currentRenderPassId];
    if (!(configuration == null ? void 0 : configuration._colorAttachments)) {
      return true;
    }
    engine.bindAttachments(configuration._colorAttachments);
    return configuration.defines["PREPASS_COLOR_INDEX"] !== void 0;
  }
  /** @internal */
  static _IsColorAttachmentEnabled(engine) {
    const configuration = _MaterialHelperGeometryRendering._Configurations[engine.currentRenderPassId];
    return !(configuration == null ? void 0 : configuration._colorAttachments) || configuration.defines["PREPASS_COLOR_INDEX"] !== void 0;
  }
  /** @internal */
  static _BindZeroAlphaDiscard(engine, effect) {
    const configuration = _MaterialHelperGeometryRendering._Configurations[engine.currentRenderPassId];
    if (!configuration) {
      return;
    }
    const alphaMode = engine.getAlphaMode();
    const discard = configuration.defines["PREPASS_COLOR_INDEX"] === void 0 || alphaMode === 2 || alphaMode === 1 || alphaMode === 17;
    effect.setFloat("geometryZeroAlphaDiscard", discard ? 1 : 0);
  }
  /**
   * Adds uniforms and samplers for geometry rendering.
   * @param uniforms The array of uniforms to add to.
   * @param _samplers The array of samplers to add to.
   */
  static AddUniformsAndSamplers(uniforms, _samplers) {
    uniforms.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag");
  }
  /**
   * Marks a list of meshes as dirty for geometry rendering.
   * @param renderPassId The render pass id the meshes are marked as dirty for.
   * @param meshes The list of meshes to mark as dirty.
   */
  static MarkAsDirty(renderPassId, meshes) {
    for (const mesh of meshes) {
      if (!mesh.subMeshes) {
        continue;
      }
      for (const subMesh of mesh.subMeshes) {
        subMesh._removeDrawWrapper(renderPassId);
      }
    }
  }
  /**
   * Prepares defines for geometry rendering.
   * @param renderPassId The render pass id the defines are prepared for.
   * @param mesh The mesh the defines are prepared for.
   * @param defines The defines to update according to the geometry rendering configuration.
   */
  static PrepareDefines(renderPassId, mesh, defines) {
    if (!defines._arePrePassDirty) {
      return;
    }
    const configuration = _MaterialHelperGeometryRendering._Configurations[renderPassId];
    if (!configuration) {
      return;
    }
    defines["PREPASS"] = true;
    let numMRT = 0;
    for (let i = 0; i < _MaterialHelperGeometryRendering.GeometryTextureDescriptions.length; i++) {
      const geometryTextureDescription = _MaterialHelperGeometryRendering.GeometryTextureDescriptions[i];
      const defineName = geometryTextureDescription.define;
      const defineIndex = geometryTextureDescription.defineIndex;
      const index = configuration.defines[defineIndex];
      if (index !== void 0) {
        defines[defineName] = true;
        defines[defineIndex] = index;
        numMRT++;
      } else {
        defines[defineName] = false;
        delete defines[defineIndex];
      }
    }
    defines["PREPASS_OBJECT_ID_R8"] = configuration.objectIdIsRedFormat;
    defines["SCENE_MRT_COUNT"] = configuration._mrtCount ?? numMRT;
    defines["BONES_VELOCITY_ENABLED"] = mesh.useBones && mesh.computeBonesUsingShaders && mesh.skeleton && !mesh.skeleton.isUsingTextureForMatrices && configuration.excludedSkinnedMesh.indexOf(mesh) === -1;
  }
  /**
   * @internal What a full bind of a mesh writes from the geometry rendering of a render pass besides its matrices, packed in a number:
   * the culling it reverses, the object ID and the mesh-blending tag (see Bind). Their setters and providers invalidate nothing, so a
   * draw recorded by a snapshot is compared to them
   * @param renderPassId the render pass of the draw
   * @param mesh the mesh of the draw
   * @returns the state, 0 without geometry rendering in the pass
   */
  static _GetRecordedDrawState(renderPassId, mesh) {
    const configuration = _MaterialHelperGeometryRendering._Configurations[renderPassId];
    if (!configuration) {
      return 0;
    }
    let state = configuration.reverseCulling ? 1 : 0;
    if (configuration.defines["PREPASS_OBJECT_ID_INDEX"] !== void 0) {
      state += 512 * (configuration.objectIdProvider ? configuration.objectIdProvider(mesh) : mesh.uniqueId);
    }
    if (configuration.defines["PREPASS_MESH_BLEND_TAG_INDEX"] !== void 0) {
      state += 2 * (configuration.meshBlendTagProvider ? configuration.meshBlendTagProvider(mesh) : mesh.meshBlendingTag);
    }
    return state;
  }
  /**
   * Binds geometry rendering data for a mesh.
   * @param renderPassId The render pass id the geometry rendering data is bound for.
   * @param effect The effect to bind the geometry rendering data to.
   * @param mesh The mesh to bind the geometry rendering data for.
   * @param world The world matrix of the mesh.
   * @param material The material of the mesh.
   */
  static Bind(renderPassId, effect, mesh, world, material) {
    const configuration = _MaterialHelperGeometryRendering._Configurations[renderPassId];
    if (!configuration) {
      return;
    }
    const scene = mesh.getScene();
    const engine = scene.getEngine();
    if (configuration.reverseCulling) {
      engine.setStateCullFaceType(scene._mirroredCameraPosition ? material.cullBackFaces : !material.cullBackFaces);
    }
    if (configuration.defines["PREPASS_OBJECT_ID_INDEX"] !== void 0) {
      const maxObjectId = configuration.objectIdIsRedFormat ? 255 : 16777215;
      let objectId = mesh.uniqueId;
      if (configuration.objectIdProvider) {
        objectId = _GetGeometryRenderingObjectId(mesh, configuration.objectIdProvider, maxObjectId);
      } else if (objectId > maxObjectId) {
        throw new Error(`Invalid geometry object ID ${objectId} for mesh "${mesh.name}". Object IDs must be integers between 0 and 0x${maxObjectId.toString(16).toUpperCase()}.`);
      }
      effect.setFloat("objectId", objectId);
    }
    if (configuration.defines["PREPASS_MESH_BLEND_TAG_INDEX"] !== void 0) {
      const meshBlendTag = configuration.meshBlendTagProvider ? _GetGeometryRenderingMeshBlendTag(mesh, configuration.meshBlendTagProvider) : mesh.meshBlendingTag;
      effect.setInt("meshBlendTag", meshBlendTag);
    }
    if (configuration.defines["PREPASS_VELOCITY_INDEX"] !== void 0 || configuration.defines["PREPASS_VELOCITY_LINEAR_INDEX"] !== void 0) {
      const currentWorldMatrices = configuration._currentWorldMatrices ?? (configuration._currentWorldMatrices = {});
      const worldMatrixFrameIds = configuration._worldMatrixFrameIds ?? (configuration._worldMatrixFrameIds = {});
      if (!currentWorldMatrices[mesh.uniqueId]) {
        currentWorldMatrices[mesh.uniqueId] = world.clone();
        configuration.previousWorldMatrices[mesh.uniqueId] = world.clone();
      }
      if (worldMatrixFrameIds[mesh.uniqueId] !== engine.frameId) {
        configuration.previousWorldMatrices[mesh.uniqueId].copyFrom(currentWorldMatrices[mesh.uniqueId]);
        worldMatrixFrameIds[mesh.uniqueId] = engine.frameId;
      }
      currentWorldMatrices[mesh.uniqueId].copyFrom(world);
      if (effect.shaderLanguage !== 1) {
        if (configuration.lastUpdateFrameId === -1) {
          configuration.lastUpdateFrameId = engine.frameId;
          configuration.previousViewProjection.copyFrom(scene.getTransformMatrix());
          configuration.currentViewProjection.copyFrom(scene.getTransformMatrix());
        } else if (configuration.currentViewProjection.updateFlag !== scene.getTransformMatrix().updateFlag) {
          configuration.lastUpdateFrameId = engine.frameId;
          configuration.previousViewProjection.copyFrom(configuration.currentViewProjection);
          configuration.currentViewProjection.copyFrom(scene.getTransformMatrix());
        } else if (configuration.lastUpdateFrameId !== engine.frameId) {
          configuration.lastUpdateFrameId = engine.frameId;
          configuration.previousViewProjection.copyFrom(configuration.currentViewProjection);
        }
        effect.setMatrix("previousViewProjection", configuration.previousViewProjection);
      }
      effect.setMatrix("previousWorld", configuration.previousWorldMatrices[mesh.uniqueId]);
      if (mesh.useBones && mesh.computeBonesUsingShaders && mesh.skeleton) {
        const skeleton = mesh.skeleton;
        if (!skeleton.isUsingTextureForMatrices || effect.getUniformIndex("boneTextureInfo") === -1) {
          const matrices = skeleton.getTransformMatrices(mesh);
          if (matrices) {
            if (!configuration.previousBones[mesh.uniqueId]) {
              configuration.previousBones[mesh.uniqueId] = matrices.slice();
            }
            effect.setMatrices("mPreviousBones", configuration.previousBones[mesh.uniqueId]);
            configuration.previousBones[mesh.uniqueId].set(matrices);
          }
        }
      }
    }
  }
};
MaterialHelperGeometryRendering.GeometryTextureDescriptions = [
  {
    type: 0,
    name: "IrradianceLegacy",
    clearType: 0,
    define: "PREPASS_IRRADIANCE_LEGACY",
    defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
  },
  {
    type: 1,
    name: "WorldPosition",
    clearType: 0,
    define: "PREPASS_POSITION",
    defineIndex: "PREPASS_POSITION_INDEX"
  },
  {
    type: 2,
    name: "Velocity",
    clearType: 0,
    define: "PREPASS_VELOCITY",
    defineIndex: "PREPASS_VELOCITY_INDEX"
  },
  {
    type: 3,
    name: "Reflectivity",
    clearType: 0,
    define: "PREPASS_REFLECTIVITY",
    defineIndex: "PREPASS_REFLECTIVITY_INDEX"
  },
  {
    type: 5,
    name: "ViewDepth",
    clearType: 2,
    define: "PREPASS_DEPTH",
    defineIndex: "PREPASS_DEPTH_INDEX"
  },
  {
    type: 6,
    name: "ViewNormal",
    clearType: 0,
    define: "PREPASS_NORMAL",
    defineIndex: "PREPASS_NORMAL_INDEX"
  },
  {
    type: 7,
    name: "AlbedoSqrt",
    clearType: 0,
    define: "PREPASS_ALBEDO_SQRT",
    defineIndex: "PREPASS_ALBEDO_SQRT_INDEX"
  },
  {
    type: 8,
    name: "WorldNormal",
    clearType: 0,
    define: "PREPASS_WORLD_NORMAL",
    defineIndex: "PREPASS_WORLD_NORMAL_INDEX"
  },
  {
    type: 9,
    name: "LocalPosition",
    clearType: 0,
    define: "PREPASS_LOCAL_POSITION",
    defineIndex: "PREPASS_LOCAL_POSITION_INDEX"
  },
  {
    type: 10,
    name: "ScreenDepth",
    clearType: 1,
    define: "PREPASS_SCREENSPACE_DEPTH",
    defineIndex: "PREPASS_SCREENSPACE_DEPTH_INDEX"
  },
  {
    type: 11,
    name: "LinearVelocity",
    clearType: 0,
    define: "PREPASS_VELOCITY_LINEAR",
    defineIndex: "PREPASS_VELOCITY_LINEAR_INDEX"
  },
  {
    type: 12,
    name: "Albedo",
    clearType: 0,
    define: "PREPASS_ALBEDO",
    defineIndex: "PREPASS_ALBEDO_INDEX"
  },
  {
    type: 13,
    name: "NormalizedViewDepth",
    clearType: 1,
    define: "PREPASS_NORMALIZED_VIEW_DEPTH",
    defineIndex: "PREPASS_NORMALIZED_VIEW_DEPTH_INDEX"
  },
  {
    type: 4,
    name: "Color",
    clearType: 3,
    define: "PREPASS_COLOR",
    defineIndex: "PREPASS_COLOR_INDEX"
  },
  {
    type: 14,
    name: "Irradiance",
    clearType: 0,
    define: "PREPASS_IRRADIANCE",
    defineIndex: "PREPASS_IRRADIANCE_INDEX"
  },
  {
    type: 15,
    name: "ObjectId",
    clearType: 0,
    define: "PREPASS_OBJECT_ID",
    defineIndex: "PREPASS_OBJECT_ID_INDEX"
  },
  {
    type: 16,
    name: "MeshBlendTag",
    clearType: 0,
    define: "PREPASS_MESH_BLEND_TAG",
    defineIndex: "PREPASS_MESH_BLEND_TAG_INDEX"
  }
];
MaterialHelperGeometryRendering._Configurations = {};

export {
  extractMinAndMax,
  SubMesh,
  AddClipPlaneUniforms,
  PrepareStringDefinesForClipPlanes,
  BindClipPlane,
  MaterialFlags,
  BindLogDepth,
  BindFogParameters,
  PrepareDefinesAndAttributesForMorphTargets,
  PrepareAttributesForMorphTargets,
  PushAttributesForInstances,
  BindMorphTargetParameters,
  BindSceneUniformBuffer,
  BindIBLParameters,
  PrepareDefinesForMergedUV,
  BindTextureMatrix,
  PrepareAttributesForBakedVertexAnimation,
  BindBonesParameters,
  BindLights,
  PrepareAttributesForBones,
  PrepareAttributesForInstances,
  HandleFallbacksForShadows,
  PrepareDefinesForMisc,
  AreLightsTexturesReady,
  PrepareDefinesForLights,
  PrepareDefinesForIBL,
  PrepareDefinesForFrameBoundValues,
  PrepareDefinesForAttributes,
  PrepareDefinesForMultiview,
  PrepareDefinesForOIT,
  PrepareDefinesForPrePass,
  PrepareUniformsAndSamplersForIBL,
  PrepareUniformsAndSamplersList,
  PrepareUniformLayoutForIBL,
  Material,
  MaterialHelperGeometryRendering
};
//# sourceMappingURL=chunk-T3V5AU56.js.map

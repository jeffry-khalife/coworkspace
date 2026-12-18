import {
  RegisterBaseTexturePolynomial
} from "./chunk-Q6VZ7BCW.js";
import {
  DDSTools
} from "./chunk-XA7LHDJY.js";
import "./chunk-FTG245GK.js";
import "./chunk-JVFAFLPM.js";
import "./chunk-TVUXHE7Y.js";
import {
  SphericalPolynomial
} from "./chunk-5NXU64OC.js";
import "./chunk-PXEBIAC5.js";
import "./chunk-KCQC2YEB.js";
import "./chunk-VISZN3LK.js";
import "./chunk-DP462GLJ.js";
import "./chunk-TYU74FDJ.js";
import "./chunk-UMKDY5ZP.js";
import "./chunk-LSWFJEHW.js";
import "./chunk-XBXJLRWF.js";
import "./chunk-4UFYTMEM.js";
import "./chunk-WPVXSF4J.js";
import "./chunk-CQA2PEIX.js";
import "./chunk-R6GHKRJR.js";
import "./chunk-FOGTJ4YI.js";
import "./chunk-ZGFFXCHB.js";
import "./chunk-GTXTX4WM.js";
import "./chunk-SEACPUNZ.js";
import "./chunk-TSQTL4GT.js";
import "./chunk-BNESNX3N.js";
import "./chunk-MNB6TJ3F.js";
import "./chunk-ACY3LDUS.js";
import "./chunk-UMQQ7LY7.js";
import "./chunk-LVK3OG4D.js";
import "./chunk-CBQDNU62.js";
import "./chunk-3OZ7LDJ4.js";
import "./chunk-LE65XVIS.js";
import "./chunk-LJXXSPUJ.js";
import "./chunk-7DCTF5BN.js";
import "./chunk-26X2H3EY.js";
import "./chunk-BBK2G3S5.js";
import "./chunk-KITXCBO2.js";
import "./chunk-PVI5UHGD.js";
import "./chunk-BUSYA2B4.js";

// node_modules/@babylonjs/core/Materials/Textures/Loaders/ddsTextureLoader.js
var _DDSTextureLoader = class {
  constructor() {
    this.supportCascades = true;
  }
  /**
   * Uploads the cube texture data to the WebGL texture. It has already been bound.
   * @param imgs contains the cube maps
   * @param texture defines the BabylonJS internal texture
   * @param createPolynomials will be true if polynomials have been requested
   * @param onLoad defines the callback to trigger once the texture is ready
   */
  loadCubeData(imgs, texture, createPolynomials, onLoad) {
    RegisterBaseTexturePolynomial();
    const engine = texture.getEngine();
    let info;
    let loadMipmap = false;
    let maxLevel = 1e3;
    if (Array.isArray(imgs)) {
      for (let index = 0; index < imgs.length; index++) {
        const data = imgs[index];
        info = DDSTools.GetDDSInfo(data);
        texture.width = info.width;
        texture.height = info.height;
        loadMipmap = (info.isRGB || info.isLuminance || info.mipmapCount > 1) && texture.generateMipMaps;
        engine._unpackFlipY(info.isCompressed);
        DDSTools.UploadDDSLevels(engine, texture, data, info, loadMipmap, 6, -1, index);
        if (!info.isFourCC && info.mipmapCount === 1) {
          engine.generateMipMapsForCubemap(texture);
        } else {
          maxLevel = info.mipmapCount - 1;
        }
      }
    } else {
      const data = imgs;
      info = DDSTools.GetDDSInfo(data);
      texture.width = info.width;
      texture.height = info.height;
      if (createPolynomials) {
        info.sphericalPolynomial = new SphericalPolynomial();
      }
      loadMipmap = (info.isRGB || info.isLuminance || info.mipmapCount > 1) && texture.generateMipMaps;
      engine._unpackFlipY(info.isCompressed);
      DDSTools.UploadDDSLevels(engine, texture, data, info, loadMipmap, 6);
      if (!info.isFourCC && info.mipmapCount === 1) {
        engine.generateMipMapsForCubemap(texture, false);
      } else {
        maxLevel = info.mipmapCount - 1;
      }
    }
    if (info == null ? void 0 : info.sphericalPolynomial) {
      texture._sphericalPolynomial = info.sphericalPolynomial;
    } else if (!createPolynomials && texture._isPrefiltered) {
      texture._sphericalPolynomial = texture._sphericalPolynomial ?? new SphericalPolynomial();
    }
    engine._setCubeMapTextureParams(texture, loadMipmap, maxLevel);
    texture.isReady = true;
    texture.onLoadedObservable.notifyObservers(texture);
    texture.onLoadedObservable.clear();
    if (onLoad) {
      onLoad({ isDDS: true, width: texture.width, info, data: imgs, texture });
    }
  }
  /**
   * Uploads the 2D texture data to the WebGL texture. It has already been bound once in the callback.
   * @param data contains the texture data
   * @param texture defines the BabylonJS internal texture
   * @param callback defines the method to call once ready to upload
   */
  loadData(data, texture, callback) {
    const info = DDSTools.GetDDSInfo(data);
    const loadMipmap = (info.isRGB || info.isLuminance || info.mipmapCount > 1) && texture.generateMipMaps && Math.max(info.width, info.height) >> info.mipmapCount - 1 === 1;
    callback(info.width, info.height, loadMipmap, info.isFourCC, () => {
      DDSTools.UploadDDSLevels(texture.getEngine(), texture, data, info, loadMipmap, 1);
    });
  }
};
export {
  _DDSTextureLoader
};
//# sourceMappingURL=ddsTextureLoader-JGFPBLFV.js.map

import {
  helperFunctionsWGSL
} from "./chunk-4QFHVSM6.js";
import {
  ShaderStore
} from "./chunk-SEACPUNZ.js";
import "./chunk-BUSYA2B4.js";

// node_modules/@babylonjs/core/ShadersWGSL/rgbdDecode.fragment.js
var name = "rgbdDecodePixelShader";
var shader = `varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(textureSampler,textureSamplerSampler,input.vUV)),1.0);}`;
if (!ShaderStore.ShadersStoreWGSL[name]) {
  ShaderStore.ShadersStoreWGSL[name] = shader;
}
var includes = [helperFunctionsWGSL];
for (const inc of includes) {
  if (!ShaderStore.IncludesShadersStoreWGSL[inc.name]) {
    ShaderStore.IncludesShadersStoreWGSL[inc.name] = inc.shader;
  }
}
var rgbdDecodePixelShaderWGSL = { name, shader };
export {
  rgbdDecodePixelShaderWGSL
};
//# sourceMappingURL=rgbdDecode.fragment-7MGCIKAC.js.map

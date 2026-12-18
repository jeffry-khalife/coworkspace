import {
  bakedVertexAnimationDeclarationWGSL,
  bakedVertexAnimationWGSL,
  bonesDeclarationWGSL,
  bonesVertexWGSL,
  clipPlaneVertexDeclarationWGSL,
  clipPlaneVertexWGSL,
  fogVertexDeclarationWGSL,
  fogVertexWGSL,
  instancesDeclarationWGSL,
  instancesVertexWGSL,
  vertexColorMixingWGSL
} from "./chunk-LEMOEVH6.js";
import {
  ShaderStore
} from "./chunk-SEACPUNZ.js";
import "./chunk-BUSYA2B4.js";

// node_modules/@babylonjs/core/ShadersWGSL/color.vertex.js
var name = "colorVertexShader";
var shader = `attribute position: vec3f;
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#ifdef FOG
uniform view: mat4x4f;
#endif
#include<instancesDeclaration>
uniform viewProjection: mat4x4f;
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(vertexInputs.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;
#include<clipPlaneVertex>
#include<fogVertex>
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}`;
if (!ShaderStore.ShadersStoreWGSL[name]) {
  ShaderStore.ShadersStoreWGSL[name] = shader;
}
var includes = [bonesDeclarationWGSL, bakedVertexAnimationDeclarationWGSL, clipPlaneVertexDeclarationWGSL, fogVertexDeclarationWGSL, instancesDeclarationWGSL, instancesVertexWGSL, bonesVertexWGSL, bakedVertexAnimationWGSL, clipPlaneVertexWGSL, fogVertexWGSL, vertexColorMixingWGSL];
for (const inc of includes) {
  if (!ShaderStore.IncludesShadersStoreWGSL[inc.name]) {
    ShaderStore.IncludesShadersStoreWGSL[inc.name] = inc.shader;
  }
}
var colorVertexShaderWGSL = { name, shader };
export {
  colorVertexShaderWGSL
};
//# sourceMappingURL=color.vertex-B5UP3EFJ.js.map

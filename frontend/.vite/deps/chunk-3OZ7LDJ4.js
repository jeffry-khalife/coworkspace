// node_modules/@babylonjs/core/Misc/devTools.js
var WarnedMap = {};
function _WarnImport(name, warnOnce = false) {
  if (warnOnce && WarnedMap[name]) {
    return;
  }
  WarnedMap[name] = true;
  return `${name} needs to be imported before as it contains a side-effect required by your code.`;
}
var _StubWarnedMap = {};
var _MissingSideEffectWarningsEnabled = false;
var _MissingSideEffectWarningsSuppressionDepth = 0;
function _MissingSideEffect(className, methodName, warn = false) {
  const stub = function() {
    if ((warn || _MissingSideEffectWarningsEnabled) && _MissingSideEffectWarningsSuppressionDepth === 0) {
      const key = `${className}.${methodName}`;
      if (!_StubWarnedMap[key]) {
        _StubWarnedMap[key] = true;
        console.warn(`[Babylon.js] ${key}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`);
      }
    }
  };
  stub.__isSideEffectStub = true;
  return stub;
}
function _IsSideEffectImplemented(fn) {
  if (!fn) {
    return false;
  }
  return !fn.__isSideEffectStub;
}
function _MissingSideEffectProperty(className, propName) {
  const get = function() {
    return void 0;
  };
  get.__isSideEffectStub = true;
  const set = function(value) {
    Object.defineProperty(this, propName, {
      value,
      writable: true,
      configurable: true,
      enumerable: true
    });
  };
  set.__isSideEffectStub = true;
  return {
    get,
    set,
    configurable: true,
    enumerable: true
  };
}

export {
  _WarnImport,
  _MissingSideEffect,
  _IsSideEffectImplemented,
  _MissingSideEffectProperty
};
//# sourceMappingURL=chunk-3OZ7LDJ4.js.map

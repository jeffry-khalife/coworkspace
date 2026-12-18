import {
  Vector2
} from "./chunk-LJXXSPUJ.js";

// node_modules/@babylonjs/core/Events/pointerEvents.js
var PointerEventTypes = class {
};
PointerEventTypes.POINTERDOWN = 1;
PointerEventTypes.POINTERUP = 2;
PointerEventTypes.POINTERMOVE = 4;
PointerEventTypes.POINTERWHEEL = 8;
PointerEventTypes.POINTERPICK = 16;
PointerEventTypes.POINTERTAP = 32;
PointerEventTypes.POINTERDOUBLETAP = 64;
var PointerInfoBase = class {
  /**
   * Instantiates the base class of pointers info.
   * @param type Defines the type of event (PointerEventTypes)
   * @param event Defines the related dom event
   */
  constructor(type, event) {
    this.type = type;
    this.event = event;
  }
};
var PointerInfoPre = class extends PointerInfoBase {
  /**
   * Instantiates a PointerInfoPre to store pointer related info to the onPrePointerObservable event.
   * @param type Defines the type of event (PointerEventTypes)
   * @param event Defines the related dom event
   * @param localX Defines the local x coordinates of the pointer when the event occured
   * @param localY Defines the local y coordinates of the pointer when the event occured
   */
  constructor(type, event, localX, localY) {
    super(type, event);
    this.ray = null;
    this.originalPickingInfo = null;
    this.skipOnPointerObservable = false;
    this.localPosition = new Vector2(localX, localY);
  }
};
var PointerInfo = class extends PointerInfoBase {
  /**
   * Defines the picking info associated with this PointerInfo object (if applicable)
   */
  get pickInfo() {
    if (!this._pickInfo) {
      this._generatePickInfo();
    }
    return this._pickInfo;
  }
  /**
   * Instantiates a PointerInfo to store pointer related info to the onPointerObservable event.
   * @param type Defines the type of event (PointerEventTypes)
   * @param event Defines the related dom event
   * @param pickInfo Defines the picking info associated to the info (if any)
   * @param pickInfoSource Defines the InputManager or pick factory to use if there is no pickInfo
   */
  constructor(type, event, pickInfo, pickInfoSource = null) {
    super(type, event);
    this._pickInfo = pickInfo;
    this._pickInfoSource = pickInfoSource;
  }
  /**
   * Generates the picking info if needed
   */
  /** @internal */
  _generatePickInfo() {
    const source = this._pickInfoSource;
    if (typeof source === "function") {
      this._pickInfoSource = null;
      this._pickInfo = source();
    } else if (source) {
      this._pickInfo = source._pickMove(this.event);
      source._setRayOnPointerInfo(this._pickInfo, this.event);
      this._pickInfoSource = null;
    }
  }
};

export {
  PointerEventTypes,
  PointerInfoBase,
  PointerInfoPre,
  PointerInfo
};
//# sourceMappingURL=chunk-RDA5LO6I.js.map

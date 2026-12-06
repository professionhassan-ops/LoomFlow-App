import React from 'react';
import ReactDOM from 'react-dom';
import * as THREE from 'three';
import { loadStoredState, scheduleSave, getLoadError } from './storage.js';

if (typeof window !== 'undefined') {
  window.React = React;
  window.ReactDOM = ReactDOM;
  window.createPortal = ReactDOM.createPortal;
  window.THREE = THREE;
}

var App = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // react-globals:react
  var require_react = __commonJS({
    "react-globals:react"(exports, module) {
      module.exports = window.React;
    }
  });

  // <stdin>
  var stdin_exports = {};
  __export(stdin_exports, {
    DEFAULT_SETTINGS: () => DEFAULT_SETTINGS,
    RAW_SHADE_DEFAULT: () => RAW_SHADE_DEFAULT,
    STORAGE_KEY: () => STORAGE_KEY,
    compareBankStatementDesc: () => compareBankStatementDesc,
    compareChronoAsc: () => compareChronoAsc,
    computeLoomFlowState: () => computeLoomFlowState,
    default: () => App,
    formatLocalDate: () => formatLocalDate,
    generateIndustrialRef: () => generateIndustrialRef,
    getMonthBounds: () => getMonthBounds,
    getMonthKeyFromDate: () => getMonthKeyFromDate,
    getRelativeDate: () => getRelativeDate,
    makePoolKey: () => makePoolKey,
    normalizeShade: () => normalizeShade,
    roundKg: () => roundKg,
    roundRs: () => roundRs,
    runLiveIntegrityAudit: () => runLiveIntegrityAudit
  });
  var import_react3 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var import_react2 = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/shared/src/utils.js
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var toCamelCase = (string) => string.replace(
    /^([A-Z])|[\s-_]+(\w)/g,
    (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
  );
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
  }).join(" ").trim();
  var hasA11yProp = (props) => {
    for (const prop in props) {
      if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
        return true;
      }
    }
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var import_react = __toESM(require_react());

  // node_modules/lucide-react/dist/esm/defaultAttributes.js
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react.forwardRef)(
    (_a, ref) => {
      var _b = _a, {
        color = "currentColor",
        size = 24,
        strokeWidth = 2,
        absoluteStrokeWidth,
        className = "",
        children,
        iconNode
      } = _b, rest = __objRest(_b, [
        "color",
        "size",
        "strokeWidth",
        "absoluteStrokeWidth",
        "className",
        "children",
        "iconNode"
      ]);
      return (0, import_react.createElement)(
        "svg",
        __spreadValues(__spreadValues(__spreadProps(__spreadValues({
          ref
        }, defaultAttributes), {
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: mergeClasses("lucide", className)
        }), !children && !hasA11yProp(rest) && { "aria-hidden": "true" }), rest),
        [
          ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react2.forwardRef)(
      (_a, ref) => {
        var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
        return (0, import_react2.createElement)(Icon, __spreadValues({
          ref,
          iconNode,
          className: mergeClasses(
            `lucide-${toKebabCase(toPascalCase(iconName))}`,
            `lucide-${iconName}`,
            className
          )
        }, props));
      }
    );
    Component.displayName = toPascalCase(iconName);
    return Component;
  };

  // node_modules/lucide-react/dist/esm/icons/arrow-down-left.js
  var __iconNode = [
    ["path", { d: "M17 7 7 17", key: "15tmo1" }],
    ["path", { d: "M17 17H7V7", key: "1org7z" }]
  ];
  var ArrowDownLeft = createLucideIcon("arrow-down-left", __iconNode);

  // node_modules/lucide-react/dist/esm/icons/arrow-up-right.js
  var __iconNode2 = [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ];
  var ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode2);

  // node_modules/lucide-react/dist/esm/icons/ban.js
  var __iconNode3 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
  ];
  var Ban = createLucideIcon("ban", __iconNode3);

  // node_modules/lucide-react/dist/esm/icons/building-2.js
  var __iconNode4 = [
    ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
    ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
    ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
    ["path", { d: "M10 6h4", key: "1itunk" }],
    ["path", { d: "M10 10h4", key: "tcdvrf" }],
    ["path", { d: "M10 14h4", key: "kelpxr" }],
    ["path", { d: "M10 18h4", key: "1ulq68" }]
  ];
  var Building2 = createLucideIcon("building-2", __iconNode4);

  // node_modules/lucide-react/dist/esm/icons/check.js
  var __iconNode5 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
  var Check = createLucideIcon("check", __iconNode5);

  // node_modules/lucide-react/dist/esm/icons/circle-alert.js
  var __iconNode6 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ];
  var CircleAlert = createLucideIcon("circle-alert", __iconNode6);

  // node_modules/lucide-react/dist/esm/icons/circle-check.js
  var __iconNode7 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ];
  var CircleCheck = createLucideIcon("circle-check", __iconNode7);

  // node_modules/lucide-react/dist/esm/icons/clipboard-list.js
  var __iconNode8 = [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ],
    ["path", { d: "M12 11h4", key: "1jrz19" }],
    ["path", { d: "M12 16h4", key: "n85exb" }],
    ["path", { d: "M8 11h.01", key: "1dfujw" }],
    ["path", { d: "M8 16h.01", key: "18s6g9" }]
  ];
  var ClipboardList = createLucideIcon("clipboard-list", __iconNode8);

  // node_modules/lucide-react/dist/esm/icons/clock.js
  var __iconNode9 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
  ];
  var Clock = createLucideIcon("clock", __iconNode9);

  // node_modules/lucide-react/dist/esm/icons/cog.js
  var __iconNode10 = [
    ["path", { d: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", key: "sobvz5" }],
    ["path", { d: "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z", key: "11i496" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 22v-2", key: "1osdcq" }],
    ["path", { d: "m17 20.66-1-1.73", key: "eq3orb" }],
    ["path", { d: "M11 10.27 7 3.34", key: "16pf9h" }],
    ["path", { d: "m20.66 17-1.73-1", key: "sg0v6f" }],
    ["path", { d: "m3.34 7 1.73 1", key: "1ulond" }],
    ["path", { d: "M14 12h8", key: "4f43i9" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "m20.66 7-1.73 1", key: "1ow05n" }],
    ["path", { d: "m3.34 17 1.73-1", key: "nuk764" }],
    ["path", { d: "m17 3.34-1 1.73", key: "2wel8s" }],
    ["path", { d: "m11 13.73-4 6.93", key: "794ttg" }]
  ];
  var Cog = createLucideIcon("cog", __iconNode10);

  // node_modules/lucide-react/dist/esm/icons/copy.js
  var __iconNode11 = [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ];
  var Copy = createLucideIcon("copy", __iconNode11);

  // node_modules/lucide-react/dist/esm/icons/download.js
  var __iconNode12 = [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ];
  var Download = createLucideIcon("download", __iconNode12);

  // node_modules/lucide-react/dist/esm/icons/ellipsis-vertical.js
  var __iconNode13 = [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ];
  var EllipsisVertical = createLucideIcon("ellipsis-vertical", __iconNode13);

  // node_modules/lucide-react/dist/esm/icons/eye.js
  var __iconNode14 = [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ];
  var Eye = createLucideIcon("eye", __iconNode14);

  // node_modules/lucide-react/dist/esm/icons/factory.js
  var __iconNode15 = [
    ["path", { d: "M12 16h.01", key: "1drbdi" }],
    ["path", { d: "M16 16h.01", key: "1f9h7w" }],
    [
      "path",
      {
        d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",
        key: "1iv0i2"
      }
    ],
    ["path", { d: "M8 16h.01", key: "18s6g9" }]
  ];
  var Factory = createLucideIcon("factory", __iconNode15);

  // node_modules/lucide-react/dist/esm/icons/file-text.js
  var __iconNode16 = [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ];
  var FileText = createLucideIcon("file-text", __iconNode16);

  // node_modules/lucide-react/dist/esm/icons/flask-conical.js
  var __iconNode17 = [
    [
      "path",
      {
        d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",
        key: "18mbvz"
      }
    ],
    ["path", { d: "M6.453 15h11.094", key: "3shlmq" }],
    ["path", { d: "M8.5 2h7", key: "csnxdl" }]
  ];
  var FlaskConical = createLucideIcon("flask-conical", __iconNode17);

  // node_modules/lucide-react/dist/esm/icons/globe.js
  var __iconNode18 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ];
  var Globe = createLucideIcon("globe", __iconNode18);

  // node_modules/lucide-react/dist/esm/icons/history.js
  var __iconNode19 = [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ];
  var History = createLucideIcon("history", __iconNode19);

  // node_modules/lucide-react/dist/esm/icons/layers.js
  var __iconNode20 = [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
        key: "zw3jo"
      }
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
        key: "1wduqc"
      }
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
        key: "kqbvx6"
      }
    ]
  ];
  var Layers = createLucideIcon("layers", __iconNode20);

  // node_modules/lucide-react/dist/esm/icons/layout-dashboard.js
  var __iconNode21 = [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
  ];
  var LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode21);

  // node_modules/lucide-react/dist/esm/icons/lock-open.js
  var __iconNode22 = [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ];
  var LockOpen = createLucideIcon("lock-open", __iconNode22);

  // node_modules/lucide-react/dist/esm/icons/lock.js
  var __iconNode23 = [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ];
  var Lock = createLucideIcon("lock", __iconNode23);

  // node_modules/lucide-react/dist/esm/icons/log-out.js
  var __iconNode24 = [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ];
  var LogOut = createLucideIcon("log-out", __iconNode24);

  // node_modules/lucide-react/dist/esm/icons/package.js
  var __iconNode25 = [
    [
      "path",
      {
        d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
        key: "1a0edw"
      }
    ],
    ["path", { d: "M12 22V12", key: "d0xqtd" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
  ];
  var Package = createLucideIcon("package", __iconNode25);

  // node_modules/lucide-react/dist/esm/icons/pen-line.js
  var __iconNode26 = [
    ["path", { d: "M12 20h9", key: "t2du7b" }],
    [
      "path",
      {
        d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
        key: "1ykcvy"
      }
    ]
  ];
  var PenLine = createLucideIcon("pen-line", __iconNode26);

  // node_modules/lucide-react/dist/esm/icons/plus.js
  var __iconNode27 = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ];
  var Plus = createLucideIcon("plus", __iconNode27);

  // node_modules/lucide-react/dist/esm/icons/printer.js
  var __iconNode28 = [
    [
      "path",
      {
        d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
        key: "143wyd"
      }
    ],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
    ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
  ];
  var Printer = createLucideIcon("printer", __iconNode28);

  // node_modules/lucide-react/dist/esm/icons/receipt.js
  var __iconNode29 = [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
    ["path", { d: "M12 17.5v-11", key: "1jc1ny" }]
  ];
  var Receipt = createLucideIcon("receipt", __iconNode29);

  // node_modules/lucide-react/dist/esm/icons/refresh-cw.js
  var __iconNode30 = [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ];
  var RefreshCw = createLucideIcon("refresh-cw", __iconNode30);

  // node_modules/lucide-react/dist/esm/icons/rotate-ccw.js
  var __iconNode31 = [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ];
  var RotateCcw = createLucideIcon("rotate-ccw", __iconNode31);

  // node_modules/lucide-react/dist/esm/icons/scale.js
  var __iconNode32 = [
    ["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "7g6ntu" }],
    ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "ijws7r" }],
    ["path", { d: "M7 21h10", key: "1b0cd5" }],
    ["path", { d: "M12 3v18", key: "108xh3" }],
    ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2", key: "3gwbw2" }]
  ];
  var Scale = createLucideIcon("scale", __iconNode32);

  // node_modules/lucide-react/dist/esm/icons/search.js
  var __iconNode33 = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ];
  var Search = createLucideIcon("search", __iconNode33);

  // node_modules/lucide-react/dist/esm/icons/settings.js
  var __iconNode34 = [
    [
      "path",
      {
        d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        key: "1qme2f"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ];
  var Settings = createLucideIcon("settings", __iconNode34);

  // node_modules/lucide-react/dist/esm/icons/shield-alert.js
  var __iconNode35 = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M12 8v4", key: "1got3b" }],
    ["path", { d: "M12 16h.01", key: "1drbdi" }]
  ];
  var ShieldAlert = createLucideIcon("shield-alert", __iconNode35);

  // node_modules/lucide-react/dist/esm/icons/shield-check.js
  var __iconNode36 = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ];
  var ShieldCheck = createLucideIcon("shield-check", __iconNode36);

  // node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js
  var __iconNode37 = [
    ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
    ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
    ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
    ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
    ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
    ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
    ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
    ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
    ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
  ];
  var SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode37);

  // node_modules/lucide-react/dist/esm/icons/smartphone.js
  var __iconNode38 = [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }]
  ];
  var Smartphone = createLucideIcon("smartphone", __iconNode38);

  // node_modules/lucide-react/dist/esm/icons/trash-2.js
  var __iconNode39 = [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
  ];
  var Trash2 = createLucideIcon("trash-2", __iconNode39);

  // node_modules/lucide-react/dist/esm/icons/trending-down.js
  var __iconNode40 = [
    ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
    ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
  ];
  var TrendingDown = createLucideIcon("trending-down", __iconNode40);

  // node_modules/lucide-react/dist/esm/icons/trending-up.js
  var __iconNode41 = [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ];
  var TrendingUp = createLucideIcon("trending-up", __iconNode41);

  // node_modules/lucide-react/dist/esm/icons/upload.js
  var __iconNode42 = [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ];
  var Upload = createLucideIcon("upload", __iconNode42);

  // node_modules/lucide-react/dist/esm/icons/users.js
  var __iconNode43 = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ];
  var Users = createLucideIcon("users", __iconNode43);

  // node_modules/lucide-react/dist/esm/icons/wallet.js
  var __iconNode44 = [
    [
      "path",
      {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
        key: "18etb6"
      }
    ],
    ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
  ];
  var Wallet = createLucideIcon("wallet", __iconNode44);

  // node_modules/lucide-react/dist/esm/icons/x.js
  var __iconNode45 = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ];
  var X = createLucideIcon("x", __iconNode45);

  // <stdin>
  var STORAGE_KEY = "loomflow_velvet_erp_v4_state";
  var RAW_SHADE_DEFAULT = "Un-dyed / Raw";
  var DEFAULT_SETTINGS = {
    standardConeWeight: 2,
    defaultDyeingRatePerKg: 185,
    dyeingBillBasis: "sentKg",
    // 'sentKg' | 'returnedKg'
    dyeingWastageWarnPct: 4.5,
    machineWastageWarnPct: 4
  };
  var roundKg = (val) => {
    const n = Number(val);
    if (!Number.isFinite(n))
      return 0;
    return Math.round(n * 100) / 100;
  };
  var roundRs = (val) => {
    const n = Number(val);
    if (!Number.isFinite(n))
      return 0;
    return Math.round(n);
  };
  var normalizeShade = (shade, stage = "raw") => {
    const trimmed = (shade || "").trim();
    if (trimmed)
      return trimmed;
    return stage === "raw" ? RAW_SHADE_DEFAULT : "Standard Shade";
  };
  var makePoolKey = (skuId, shade, stage = "raw") => {
    const s = normalizeShade(shade, stage);
    return `${skuId}::${s.toLowerCase()}`;
  };
  var formatLocalDate = (dateObj = /* @__PURE__ */ new Date()) => {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
    if (Number.isNaN(d.getTime()))
      return "2026-01-01";
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  var getRelativeDate = (daysAgo = 0) => {
    const d = /* @__PURE__ */ new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - Number(daysAgo || 0));
    return formatLocalDate(d);
  };
  var getMonthBounds = (monthsAgo = 0) => {
    const now = /* @__PURE__ */ new Date();
    const year = now.getFullYear();
    const month = now.getMonth() - Number(monthsAgo || 0);
    const start = new Date(year, month, 1, 12, 0, 0);
    const end = new Date(year, month + 1, 0, 12, 0, 0);
    return {
      startStr: formatLocalDate(start),
      endStr: formatLocalDate(end),
      monthKey: formatLocalDate(start).slice(0, 7),
      label: start.toLocaleString("en-US", { month: "short", year: "numeric" })
    };
  };
  var getMonthKeyFromDate = (dateStr) => {
    if (!dateStr || typeof dateStr !== "string")
      return "";
    return dateStr.slice(0, 7);
  };
  var generateIndustrialRef = (seqNumber, dateStr = getRelativeDate(0)) => {
    const cleanDate = (dateStr || getRelativeDate(0)).replace(/-/g, "");
    const yymmdd = cleanDate.length >= 8 ? cleanDate.slice(2, 8) : "261128";
    const code = String(Number(seqNumber) || 1).padStart(4, "0");
    return `LF-${yymmdd}-${code}`;
  };
  var compareChronoAsc = (a, b) => {
    const dateCmp = (a.date || "").localeCompare(b.date || "");
    if (dateCmp !== 0)
      return dateCmp;
    const createdCmp = (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0);
    if (createdCmp !== 0)
      return createdCmp;
    return (Number(a.seq) || 0) - (Number(b.seq) || 0);
  };
  var compareBankStatementDesc = (a, b) => -compareChronoAsc(a, b);
  function computeLoomFlowState({
    skus = [],
    dyeingBatches = [],
    customers = [],
    suppliers = [],
    transactions = [],
    expenses = [],
    settings = DEFAULT_SETTINGS
  }) {
    const activeTx = (transactions || []).filter((tx) => !tx.voided);
    const activeExpenses = (expenses || []).filter((ex) => !ex.voided);
    const activeBatches = (dyeingBatches || []).filter((b) => !b.voided);
    const skuNameById = {};
    (skus || []).forEach((s) => {
      skuNameById[s.id] = s.name;
    });
    const poolMap = {};
    const ensurePool = (skuId, skuName, rawShade, defaultStage = "raw") => {
      const shadeLabel = normalizeShade(rawShade, defaultStage);
      const key = makePoolKey(skuId, shadeLabel, defaultStage);
      if (!poolMap[key]) {
        poolMap[key] = {
          poolKey: key,
          skuId,
          skuName: skuName || skuNameById[skuId] || "Velvet SKU",
          shade: shadeLabel,
          rawKg: 0,
          rawCones: 0,
          rawCostPool: 0,
          dyedFactoryKg: 0,
          dyedFactoryCones: 0,
          dyedCostPool: 0,
          finishedKg: 0,
          finishedCones: 0,
          finishedCostPool: 0
        };
      }
      return poolMap[key];
    };
    (skus || []).forEach((s) => {
      ensurePool(s.id, s.name, RAW_SHADE_DEFAULT, "raw");
    });
    const batchRemovedRawCostMap = {};
    const txSnapshotCosts = {};
    const negativeStockViolations = [];
    const chronoTx = [...activeTx].sort(compareChronoAsc);
    chronoTx.forEach((tx) => {
      if (!tx.skuId)
        return;
      const stageHint = tx.stockStage || (tx.type === "DYEING_RECEIVE" ? "dyed" : tx.type === "SALE" || tx.type === "SALES_RETURN" ? "finished" : "raw");
      const st = ensurePool(tx.skuId, tx.skuName, tx.shade, stageHint);
      const kg = roundKg(tx.qtyKg || 0);
      const cones = roundRs(tx.qtyCones || 0);
      if (tx.type === "OPENING_STOCK") {
        const stage = tx.stockStage || "raw";
        const unitCost = Number(tx.costRateAtEntry) || 0;
        const poolAmt = roundRs(kg * unitCost);
        txSnapshotCosts[tx.id] = unitCost;
        if (stage === "raw") {
          st.rawKg = roundKg(st.rawKg + kg);
          st.rawCones += cones;
          st.rawCostPool = roundRs(st.rawCostPool + poolAmt);
        } else if (stage === "dyed") {
          st.dyedFactoryKg = roundKg(st.dyedFactoryKg + kg);
          st.dyedFactoryCones += cones;
          st.dyedCostPool = roundRs(st.dyedCostPool + poolAmt);
        } else if (stage === "finished") {
          st.finishedKg = roundKg(st.finishedKg + kg);
          st.finishedCones += cones;
          st.finishedCostPool = roundRs(st.finishedCostPool + poolAmt);
        }
      } else if (tx.type === "PURCHASE") {
        const rate = Number(tx.rateApplied) || 0;
        const amt = roundRs(tx.totalAmount || kg * rate);
        txSnapshotCosts[tx.id] = rate;
        st.rawKg = roundKg(st.rawKg + kg);
        st.rawCones += cones;
        st.rawCostPool = roundRs(st.rawCostPool + amt);
      } else if (tx.type === "DYEING_SEND") {
        const rawPool = ensurePool(tx.skuId, tx.skuName, tx.rawShade || RAW_SHADE_DEFAULT, "raw");
        const avgRate = rawPool.rawKg > 0 ? rawPool.rawCostPool / rawPool.rawKg : Number(tx.rawCostSnapshot) || 0;
        const removedRawCost = roundRs(kg * avgRate);
        if (tx.batchId) {
          batchRemovedRawCostMap[tx.batchId] = removedRawCost;
        }
        txSnapshotCosts[tx.id] = roundRs(avgRate);
        rawPool.rawKg = roundKg(rawPool.rawKg - kg);
        rawPool.rawCones -= cones;
        rawPool.rawCostPool = Math.max(0, roundRs(rawPool.rawCostPool - removedRawCost));
      } else if (tx.type === "DYEING_RECEIVE") {
        const dyedPool = ensurePool(tx.skuId, tx.skuName, tx.shade, "dyed");
        const recordedRemovedRawCost = tx.batchId && batchRemovedRawCostMap[tx.batchId] !== void 0 ? batchRemovedRawCostMap[tx.batchId] : roundRs((Number(tx.sentKgSnapshot) || kg) * (Number(tx.rawCostSnapshot) || 0));
        const billAmt = roundRs(tx.totalAmount || 0);
        const batchTotalLanded = roundRs(recordedRemovedRawCost + billAmt);
        txSnapshotCosts[tx.id] = kg > 0 ? roundRs(batchTotalLanded / kg) : 0;
        dyedPool.dyedFactoryKg = roundKg(dyedPool.dyedFactoryKg + kg);
        dyedPool.dyedFactoryCones += cones;
        dyedPool.dyedCostPool = roundRs(dyedPool.dyedCostPool + batchTotalLanded);
      } else if (tx.type === "VELVET_PRODUCTION") {
        const src = tx.sourceStockType === "raw" ? "raw" : "dyed";
        const inKg = roundKg(tx.inputKg || 0);
        const inCones = roundRs(tx.inputCones || 0);
        if (src === "raw") {
          const rawPool = ensurePool(tx.skuId, tx.skuName, tx.shade || RAW_SHADE_DEFAULT, "raw");
          const avgRaw = rawPool.rawKg > 0 ? rawPool.rawCostPool / rawPool.rawKg : 0;
          const transferredCost = roundRs(inKg * avgRaw);
          txSnapshotCosts[tx.id] = kg > 0 ? roundRs(transferredCost / kg) : 0;
          rawPool.rawKg = roundKg(rawPool.rawKg - inKg);
          rawPool.rawCones -= inCones;
          rawPool.rawCostPool = Math.max(0, roundRs(rawPool.rawCostPool - transferredCost));
          const finTarget = (tx.outputShade || "").trim() ? ensurePool(tx.skuId, tx.skuName, tx.outputShade, "finished") : rawPool;
          finTarget.finishedKg = roundKg(finTarget.finishedKg + kg);
          finTarget.finishedCones += cones;
          finTarget.finishedCostPool = roundRs(finTarget.finishedCostPool + transferredCost);
        } else {
          const dyedPool = ensurePool(tx.skuId, tx.skuName, tx.shade, "dyed");
          const avgDyed = dyedPool.dyedFactoryKg > 0 ? dyedPool.dyedCostPool / dyedPool.dyedFactoryKg : 0;
          const transferredCost = roundRs(inKg * avgDyed);
          txSnapshotCosts[tx.id] = kg > 0 ? roundRs(transferredCost / kg) : 0;
          dyedPool.dyedFactoryKg = roundKg(dyedPool.dyedFactoryKg - inKg);
          dyedPool.dyedFactoryCones -= inCones;
          dyedPool.dyedCostPool = Math.max(0, roundRs(dyedPool.dyedCostPool - transferredCost));
          const finTarget = (tx.outputShade || "").trim() ? ensurePool(tx.skuId, tx.skuName, tx.outputShade, "finished") : dyedPool;
          finTarget.finishedKg = roundKg(finTarget.finishedKg + kg);
          finTarget.finishedCones += cones;
          finTarget.finishedCostPool = roundRs(finTarget.finishedCostPool + transferredCost);
        }
      } else if (tx.type === "SALE") {
        const finPool = ensurePool(tx.skuId, tx.skuName, tx.shade, "finished");
        const asOfCostRate = finPool.finishedKg > 0 && finPool.finishedCostPool > 0 ? roundRs(finPool.finishedCostPool / finPool.finishedKg) : Number(tx.costRateAtSale) || 0;
        txSnapshotCosts[tx.id] = asOfCostRate;
        const cogsRemoved = roundRs(kg * asOfCostRate);
        finPool.finishedKg = roundKg(finPool.finishedKg - kg);
        finPool.finishedCones -= cones;
        finPool.finishedCostPool = Math.max(0, roundRs(finPool.finishedCostPool - cogsRemoved));
      } else if (tx.type === "SALES_RETURN") {
        const finPool = ensurePool(tx.skuId, tx.skuName, tx.shade, "finished");
        const costRate = Number(tx.costRateSnapshot) || (finPool.finishedKg > 0 && finPool.finishedCostPool > 0 ? roundRs(finPool.finishedCostPool / finPool.finishedKg) : 0);
        txSnapshotCosts[tx.id] = costRate;
        const restoredCost = roundRs(kg * costRate);
        finPool.finishedKg = roundKg(finPool.finishedKg + kg);
        finPool.finishedCones += cones;
        finPool.finishedCostPool = roundRs(finPool.finishedCostPool + restoredCost);
      } else if (tx.type === "STOCK_ADJUSTMENT") {
        const stage = tx.stockStage || "finished";
        const targetPool = ensurePool(tx.skuId, tx.skuName, tx.shade, stage);
        const deltaKg = roundKg(tx.deltaKg || 0);
        const deltaCones = roundRs(tx.deltaCones || 0);
        if (stage === "raw") {
          const rate = targetPool.rawKg > 0 ? targetPool.rawCostPool / targetPool.rawKg : Number(tx.unitCostSnapshot) || 0;
          txSnapshotCosts[tx.id] = roundRs(rate);
          targetPool.rawKg = roundKg(targetPool.rawKg + deltaKg);
          targetPool.rawCones += deltaCones;
          targetPool.rawCostPool = Math.max(0, roundRs(targetPool.rawCostPool + deltaKg * rate));
        } else if (stage === "dyed") {
          const rate = targetPool.dyedFactoryKg > 0 ? targetPool.dyedCostPool / targetPool.dyedFactoryKg : Number(tx.unitCostSnapshot) || 0;
          txSnapshotCosts[tx.id] = roundRs(rate);
          targetPool.dyedFactoryKg = roundKg(targetPool.dyedFactoryKg + deltaKg);
          targetPool.dyedFactoryCones += deltaCones;
          targetPool.dyedCostPool = Math.max(
            0,
            roundRs(targetPool.dyedCostPool + deltaKg * rate)
          );
        } else {
          const rate = targetPool.finishedKg > 0 ? targetPool.finishedCostPool / targetPool.finishedKg : Number(tx.unitCostSnapshot) || 0;
          txSnapshotCosts[tx.id] = roundRs(rate);
          targetPool.finishedKg = roundKg(targetPool.finishedKg + deltaKg);
          targetPool.finishedCones += deltaCones;
          targetPool.finishedCostPool = Math.max(
            0,
            roundRs(targetPool.finishedCostPool + deltaKg * rate)
          );
        }
      } else if (tx.type === "STOCK_RATE_REVALUATION") {
        const stage = tx.stockStage || "finished";
        const targetPool = ensurePool(tx.skuId, tx.skuName, tx.shade, stage);
        const newRate = Math.max(0, roundRs(tx.newRatePerKg || 0));
        txSnapshotCosts[tx.id] = newRate;
        if (stage === "raw") {
          targetPool.rawCostPool = roundRs(targetPool.rawKg * newRate);
        } else if (stage === "dyed") {
          targetPool.dyedCostPool = roundRs(targetPool.dyedFactoryKg * newRate);
        } else {
          targetPool.finishedCostPool = roundRs(targetPool.finishedKg * newRate);
        }
      }
      Object.values(poolMap).forEach((p) => {
        if (p.rawKg < -1e-3 || p.rawCones < 0 || p.dyedFactoryKg < -1e-3 || p.dyedFactoryCones < 0 || p.finishedKg < -1e-3 || p.finishedCones < 0) {
          negativeStockViolations.push({
            ref: tx.ref,
            skuName: `${p.skuName} (${p.shade})`,
            rawKg: p.rawKg,
            dyedFactoryKg: p.dyedFactoryKg,
            finishedKg: p.finishedKg
          });
        }
      });
    });
    const derivedStockPools = Object.values(poolMap).map((p) => {
      const avgRawRatePerKg = p.rawKg > 0 && p.rawCostPool > 0 ? roundRs(p.rawCostPool / p.rawKg) : 0;
      const avgDyedCostPerKg = p.dyedFactoryKg > 0 && p.dyedCostPool > 0 ? roundRs(p.dyedCostPool / p.dyedFactoryKg) : 0;
      const avgFinishedCostPerKg = p.finishedKg > 0 && p.finishedCostPool > 0 ? roundRs(p.finishedCostPool / p.finishedKg) : 0;
      return __spreadProps(__spreadValues({}, p), {
        rawKg: roundKg(p.rawKg),
        dyedFactoryKg: roundKg(p.dyedFactoryKg),
        finishedKg: roundKg(p.finishedKg),
        avgRawRatePerKg,
        avgDyedCostPerKg,
        avgFinishedCostPerKg
      });
    });
    const customerAllocations = {};
    const txAllocationNotes = {};
    const saleSettledByMap = {};
    const derivedCustomers = (customers || []).map((c) => {
      const openingBal = roundRs(c.openingBalance || 0);
      const custSales = activeTx.filter((tx) => tx.type === "SALE" && tx.customerId === c.id).sort(compareChronoAsc);
      const custReturns = activeTx.filter((tx) => tx.type === "SALES_RETURN" && tx.customerId === c.id).sort(compareChronoAsc);
      const custReceipts = activeTx.filter((tx) => tx.type === "RECEIPT" && tx.customerId === c.id).sort(compareChronoAsc);
      const totalSalesAmt = custSales.reduce((s, tx) => s + roundRs(tx.totalAmount || 0), 0);
      const totalReturnsAmt = custReturns.reduce((s, tx) => s + roundRs(tx.totalAmount || 0), 0);
      const totalReceiptsAmt = custReceipts.reduce((s, tx) => s + roundRs(tx.totalAmount || 0), 0);
      const netBalance = roundRs(openingBal + totalSalesAmt - totalReturnsAmt - totalReceiptsAmt);
      const salePaidMap = {};
      custSales.forEach((s) => {
        salePaidMap[s.id] = 0;
      });
      let remainingOpeningDue = Math.max(0, openingBal);
      const allCredits = [...custReceipts, ...custReturns].sort(compareChronoAsc);
      allCredits.forEach((creditTx) => {
        let amt = Math.max(0, roundRs(creditTx.totalAmount || 0));
        const parts = [];
        if (creditTx.linkedChallanRef) {
          const targetSale = custSales.find((s) => s.ref === creditTx.linkedChallanRef);
          if (targetSale) {
            const remainingOnSale = Math.max(
              0,
              roundRs(targetSale.totalAmount || 0) - salePaidMap[targetSale.id]
            );
            const appliedDirect = Math.min(amt, remainingOnSale);
            if (appliedDirect > 0) {
              salePaidMap[targetSale.id] += appliedDirect;
              amt -= appliedDirect;
              parts.push(`Settled ${targetSale.ref} (Rs. ${appliedDirect.toLocaleString()})`);
              saleSettledByMap[targetSale.ref] = [
                ...saleSettledByMap[targetSale.ref] || [],
                { ref: creditTx.ref, amount: appliedDirect }
              ];
            }
          }
        }
        if (amt > 0 && remainingOpeningDue > 0) {
          const appliedOpening = Math.min(remainingOpeningDue, amt);
          remainingOpeningDue -= appliedOpening;
          amt -= appliedOpening;
          parts.push(`Applied to Opening Balance (Rs. ${appliedOpening.toLocaleString()})`);
        }
        if (amt > 0) {
          custSales.forEach((sale) => {
            if (amt <= 0)
              return;
            const remainingOnSale = Math.max(
              0,
              roundRs(sale.totalAmount || 0) - salePaidMap[sale.id]
            );
            if (remainingOnSale > 0) {
              const fifoApplied = Math.min(remainingOnSale, amt);
              salePaidMap[sale.id] += fifoApplied;
              amt -= fifoApplied;
              parts.push(`Settled ${sale.ref} (Rs. ${fifoApplied.toLocaleString()})`);
              saleSettledByMap[sale.ref] = [
                ...saleSettledByMap[sale.ref] || [],
                { ref: creditTx.ref, amount: fifoApplied }
              ];
            }
          });
        }
        if (amt > 0) {
          parts.push(`Advance Credit (Rs. ${amt.toLocaleString()})`);
        }
        txAllocationNotes[creditTx.id] = parts.length > 0 ? parts.join(" \u2022 ") : "Recorded on Party Account";
      });
      custSales.forEach((sale) => {
        customerAllocations[sale.id] = salePaidMap[sale.id];
      });
      return __spreadProps(__spreadValues({}, c), {
        openingBalance: openingBal,
        currentBalance: netBalance,
        totalSalesAmt,
        totalPaymentsAmt: totalReceiptsAmt,
        totalReturnsAmt
      });
    });
    const supplierBillAllocations = {};
    const billSettledByMap = {};
    const derivedSuppliers = (suppliers || []).map((sup) => {
      const openingPayable = roundRs(sup.openingPayable || 0);
      const billsList = activeTx.filter(
        (tx) => (tx.type === "PURCHASE" || tx.type === "DYEING_RECEIVE") && (tx.supplierId === sup.id || tx.partyName === sup.name)
      ).sort(compareChronoAsc);
      const paymentsList = activeTx.filter(
        (tx) => tx.type === "SUPPLIER_PAYMENT" && (tx.supplierId === sup.id || tx.partyName === sup.name)
      ).sort(compareChronoAsc);
      const totalBilled = billsList.reduce((s, tx) => s + roundRs(tx.totalAmount || 0), 0);
      const totalPaid = paymentsList.reduce((s, tx) => s + roundRs(tx.totalAmount || 0), 0);
      const payableBalance = roundRs(openingPayable + totalBilled - totalPaid);
      const billPaidMap = {};
      billsList.forEach((b) => {
        billPaidMap[b.id] = 0;
      });
      let remainingOpeningPayable = Math.max(0, openingPayable);
      paymentsList.forEach((payTx) => {
        let amt = Math.max(0, roundRs(payTx.totalAmount || 0));
        const parts = [];
        if (payTx.linkedChallanRef) {
          const targetBill = billsList.find((b) => b.ref === payTx.linkedChallanRef);
          if (targetBill) {
            const remBill = Math.max(
              0,
              roundRs(targetBill.totalAmount || 0) - billPaidMap[targetBill.id]
            );
            const appliedDirect = Math.min(amt, remBill);
            if (appliedDirect > 0) {
              billPaidMap[targetBill.id] += appliedDirect;
              amt -= appliedDirect;
              parts.push(`Settled ${targetBill.ref} (Rs. ${appliedDirect.toLocaleString()})`);
              billSettledByMap[targetBill.ref] = [
                ...billSettledByMap[targetBill.ref] || [],
                { ref: payTx.ref, amount: appliedDirect }
              ];
            }
          }
        }
        if (amt > 0 && remainingOpeningPayable > 0) {
          const appliedOpen = Math.min(remainingOpeningPayable, amt);
          remainingOpeningPayable -= appliedOpen;
          amt -= appliedOpen;
          parts.push(`Applied to Opening Payable (Rs. ${appliedOpen.toLocaleString()})`);
        }
        if (amt > 0) {
          billsList.forEach((bill) => {
            if (amt <= 0)
              return;
            const remBill = Math.max(0, roundRs(bill.totalAmount || 0) - billPaidMap[bill.id]);
            if (remBill > 0) {
              const fifoApplied = Math.min(remBill, amt);
              billPaidMap[bill.id] += fifoApplied;
              amt -= fifoApplied;
              parts.push(`Settled ${bill.ref} (Rs. ${fifoApplied.toLocaleString()})`);
              billSettledByMap[bill.ref] = [
                ...billSettledByMap[bill.ref] || [],
                { ref: payTx.ref, amount: fifoApplied }
              ];
            }
          });
        }
        if (amt > 0) {
          parts.push(`Advance Paid to Mill/Supplier (Rs. ${amt.toLocaleString()})`);
        }
        txAllocationNotes[payTx.id] = parts.length > 0 ? parts.join(" \u2022 ") : "Paid to Supplier / Mill";
      });
      billsList.forEach((bill) => {
        supplierBillAllocations[bill.id] = billPaidMap[bill.id];
      });
      return __spreadProps(__spreadValues({}, sup), {
        openingPayable,
        totalBilled,
        totalPaid,
        payableBalance
      });
    });
    const rawKg = roundKg(derivedStockPools.reduce((s, x) => s + x.rawKg, 0));
    const rawCones = roundRs(derivedStockPools.reduce((s, x) => s + x.rawCones, 0));
    const inProcessBatches = activeBatches.filter((b) => b.status === "in_process");
    const outDyeingKg = roundKg(inProcessBatches.reduce((s, b) => s + (Number(b.sentKg) || 0), 0));
    const outDyeingCones = roundRs(
      inProcessBatches.reduce((s, b) => s + (Number(b.sentCones) || 0), 0)
    );
    const dyedFactoryKg = roundKg(derivedStockPools.reduce((s, x) => s + x.dyedFactoryKg, 0));
    const dyedFactoryCones = roundRs(derivedStockPools.reduce((s, x) => s + x.dyedFactoryCones, 0));
    const finishedKg = roundKg(derivedStockPools.reduce((s, x) => s + x.finishedKg, 0));
    const finishedCones = roundRs(derivedStockPools.reduce((s, x) => s + x.finishedCones, 0));
    const totalCustomerDues = roundRs(
      derivedCustomers.reduce((s, c) => s + (c.currentBalance > 0 ? c.currentBalance : 0), 0)
    );
    const totalCustomerAdvances = roundRs(
      derivedCustomers.reduce((s, c) => s + (c.currentBalance < 0 ? Math.abs(c.currentBalance) : 0), 0)
    );
    const totalPayables = roundRs(
      derivedSuppliers.reduce((s, sp) => s + (sp.payableBalance > 0 ? sp.payableBalance : 0), 0)
    );
    const totalCashIn = roundRs(
      activeTx.filter((tx) => tx.type === "RECEIPT").reduce((s, tx) => s + roundRs(tx.totalAmount || 0), 0)
    );
    const totalSupplierPaymentsOut = roundRs(
      activeTx.filter((tx) => tx.type === "SUPPLIER_PAYMENT").reduce((s, tx) => s + roundRs(tx.totalAmount || 0), 0)
    );
    const totalOperatingExpensesOut = roundRs(
      activeExpenses.reduce((s, ex) => s + roundRs(ex.amount || 0), 0)
    );
    const totalCashOut = roundRs(totalSupplierPaymentsOut + totalOperatingExpensesOut);
    const computeRangePL = (startStr, endStr) => {
      const rangeSales = activeTx.filter(
        (tx) => tx.type === "SALE" && tx.date >= startStr && tx.date <= endStr
      );
      const rangeReturns = activeTx.filter(
        (tx) => tx.type === "SALES_RETURN" && tx.date >= startStr && tx.date <= endStr
      );
      const rangeAdjustments = activeTx.filter(
        (tx) => tx.type === "STOCK_ADJUSTMENT" && tx.date >= startStr && tx.date <= endStr
      );
      const rangeExpenses = activeExpenses.filter(
        (ex) => ex.date >= startStr && ex.date <= endStr
      );
      const grossRevenue = roundRs(
        rangeSales.reduce((s, tx) => s + roundRs(tx.totalAmount || 0), 0)
      );
      const returnRevenue = roundRs(
        rangeReturns.reduce((s, tx) => s + roundRs(tx.totalAmount || 0), 0)
      );
      const revenue = roundRs(grossRevenue - returnRevenue);
      const grossCogs = roundRs(
        rangeSales.reduce((s, tx) => {
          var _a;
          const rate = (_a = txSnapshotCosts[tx.id]) != null ? _a : Number(tx.costRateAtSale) || 0;
          return s + roundRs((Number(tx.qtyKg) || 0) * rate);
        }, 0)
      );
      const returnCogs = roundRs(
        rangeReturns.reduce((s, tx) => {
          var _a;
          const rate = (_a = txSnapshotCosts[tx.id]) != null ? _a : Number(tx.costRateSnapshot) || 0;
          return s + roundRs((Number(tx.qtyKg) || 0) * rate);
        }, 0)
      );
      const cogs = roundRs(grossCogs - returnCogs);
      const lossAndAdjustments = roundRs(
        rangeAdjustments.reduce((s, tx) => {
          var _a;
          if ((Number(tx.deltaKg) || 0) >= 0)
            return s;
          const rate = (_a = txSnapshotCosts[tx.id]) != null ? _a : Number(tx.unitCostSnapshot) || 0;
          return s + roundRs(Math.abs(Number(tx.deltaKg) || 0) * rate);
        }, 0)
      );
      const grossProfit = roundRs(revenue - cogs - lossAndAdjustments);
      const coneCost = roundRs(
        activeTx.filter((tx) => tx.type === "VELVET_PRODUCTION" && tx.date >= startStr && tx.date <= endStr).reduce((s, tx) => s + roundRs(Number(tx.coneCost) || 0), 0)
      );
      const operatingExpenses = roundRs(
        rangeExpenses.reduce((s, ex) => s + roundRs(ex.amount || 0), 0) + coneCost
      );
      const netProfit = roundRs(grossProfit - operatingExpenses);
      const expByCategory = {
        labour: 0,
        electricity: 0,
        machine: 0,
        rent: 0,
        other: 0
      };
      rangeExpenses.forEach((ex) => {
        const cat = expByCategory[ex.category] !== void 0 ? ex.category : "other";
        expByCategory[cat] = roundRs(expByCategory[cat] + (Number(ex.amount) || 0));
      });
      return {
        revenue,
        cogs,
        lossAndAdjustments,
        grossProfit,
        operatingExpenses,
        coneCost,
        netProfit,
        expByCategory
      };
    };
    const m0 = getMonthBounds(0);
    const m1 = getMonthBounds(1);
    const m2 = getMonthBounds(2);
    const thisMonthPL = computeRangePL(m0.startStr, m0.endStr);
    const lastMonthPL = computeRangePL(m1.startStr, m1.endStr);
    const threeMonthBreakdown = [
      __spreadValues(__spreadValues({}, m2), computeRangePL(m2.startStr, m2.endStr)),
      __spreadValues(__spreadValues({}, m1), computeRangePL(m1.startStr, m1.endStr)),
      __spreadValues(__spreadValues({}, m0), computeRangePL(m0.startStr, m0.endStr))
    ];
    const threeMonthTotal = threeMonthBreakdown.reduce(
      (acc, m) => ({
        revenue: roundRs(acc.revenue + m.revenue),
        cogs: roundRs(acc.cogs + m.cogs),
        lossAndAdjustments: roundRs(acc.lossAndAdjustments + m.lossAndAdjustments),
        grossProfit: roundRs(acc.grossProfit + m.grossProfit),
        operatingExpenses: roundRs(acc.operatingExpenses + m.operatingExpenses),
        netProfit: roundRs(acc.netProfit + m.netProfit),
        coneCost: roundRs((acc.coneCost || 0) + (m.coneCost || 0)),
        expByCategory: {
          labour: roundRs(acc.expByCategory.labour + m.expByCategory.labour),
          electricity: roundRs(acc.expByCategory.electricity + m.expByCategory.electricity),
          machine: roundRs(acc.expByCategory.machine + m.expByCategory.machine),
          rent: roundRs(acc.expByCategory.rent + m.expByCategory.rent),
          other: roundRs(acc.expByCategory.other + m.expByCategory.other)
        }
      }),
      {
        revenue: 0,
        cogs: 0,
        lossAndAdjustments: 0,
        grossProfit: 0,
        operatingExpenses: 0,
        netProfit: 0,
        expByCategory: { labour: 0, electricity: 0, machine: 0, rent: 0, other: 0 }
      }
    );
    return {
      derivedStockPools,
      derivedCustomers,
      derivedSuppliers,
      customerAllocations,
      supplierBillAllocations,
      txAllocationNotes,
      saleSettledByMap,
      billSettledByMap,
      batchRemovedRawCostMap,
      negativeStockViolations,
      rawKg,
      rawCones,
      outDyeingKg,
      outDyeingCones,
      dyedFactoryKg,
      dyedFactoryCones,
      finishedKg,
      finishedCones,
      totalCustomerDues,
      totalCustomerAdvances,
      totalPayables,
      totalCashIn,
      totalCashOut,
      thisMonthPL,
      lastMonthPL,
      threeMonthBreakdown,
      threeMonthTotal,
      computeRangePL
    };
  }
  function runLiveIntegrityAudit(state, derived) {
    const checks = [];
    const negPools = derived.derivedStockPools.filter(
      (s) => s.rawKg < -1e-3 || s.rawCones < 0 || s.dyedFactoryKg < -1e-3 || s.dyedFactoryCones < 0 || s.finishedKg < -1e-3 || s.finishedCones < 0
    );
    checks.push({
      id: "no-negative-stock",
      label: "Zero Negative Stock Across All 4 Stages & Shades",
      passed: negPools.length === 0 && derived.negativeStockViolations.length === 0,
      detail: negPools.length === 0 ? `All ${derived.derivedStockPools.length} SKU/Shade pools verified >= 0 kg` : `Negative stock on ${negPools.map((x) => `${x.skuName} (${x.shade})`).join(", ")}`
    });
    const sumPositiveCust = roundRs(
      derived.derivedCustomers.reduce((s, c) => s + (c.currentBalance > 0 ? c.currentBalance : 0), 0)
    );
    checks.push({
      id: "party-dues-sum",
      label: "Total Party Dues == Sum of Positive Balances",
      passed: roundRs(derived.totalCustomerDues) === sumPositiveCust,
      detail: `Rs. ${derived.totalCustomerDues.toLocaleString()} vs Rs. ${sumPositiveCust.toLocaleString()}`
    });
    const sumPositiveSup = roundRs(
      derived.derivedSuppliers.reduce((s, sp) => s + (sp.payableBalance > 0 ? sp.payableBalance : 0), 0)
    );
    checks.push({
      id: "supplier-payables-sum",
      label: "Total Supplier/Mill Payables == Sum of Positive Balances",
      passed: roundRs(derived.totalPayables) === sumPositiveSup,
      detail: `Rs. ${derived.totalPayables.toLocaleString()} vs Rs. ${sumPositiveSup.toLocaleString()}`
    });
    const allRefs = [
      ...(state.transactions || []).map((t) => t.ref),
      ...(state.expenses || []).map((e) => e.ref)
    ].filter(Boolean);
    const uniqueRefs = new Set(allRefs);
    const duplicates = allRefs.filter((item, index) => allRefs.indexOf(item) !== index);
    checks.push({
      id: "unique-refs",
      label: "100% Unique LF- Reference IDs Across All Entries",
      passed: allRefs.length === uniqueRefs.size,
      detail: allRefs.length === uniqueRefs.size ? `${allRefs.length} unique references verified` : `Duplicate refs: ${[...new Set(duplicates)].join(", ")}`
    });
    return {
      allPassed: checks.every((c) => c.passed),
      checks
    };
  }
  var formatPKR = (amount) => {
    const num = roundRs(amount);
    return `Rs. ${num.toLocaleString("en-PK", { maximumFractionDigits: 0 })}`;
  };
  var formatCustomerBalanceText = (balance, isUr = false) => {
    const num = roundRs(balance);
    if (num < 0) {
      const absStr = formatPKR(Math.abs(num));
      return isUr ? `${absStr} (\u0627\u06CC\u0688\u0648\u0627\u0646\u0633 / Advance)` : `${absStr} (Advance)`;
    }
    return formatPKR(num);
  };
  var formatNum = (num) => {
    const val = Number(num) || 0;
    return val.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  };
  var formatPakistaniWords = (val) => {
    const num = Math.abs(roundRs(val));
    if (!num || Number.isNaN(num) || num <= 0)
      return null;
    if (num >= 1e7) {
      const crores = (num / 1e7).toFixed(2).replace(/\.00$/, "");
      return { en: `${crores} Crore`, ur: `${crores} \u06A9\u0631\u0648\u0691 \u0631\u0648\u067E\u06D2` };
    }
    if (num >= 1e5) {
      const lacs = (num / 1e5).toFixed(2).replace(/\.00$/, "");
      return { en: `${lacs} Lac`, ur: `${lacs} \u0644\u0627\u06A9\u06BE \u0631\u0648\u067E\u06D2` };
    }
    if (num >= 1e3) {
      const thousands = (num / 1e3).toFixed(2).replace(/\.00$/, "");
      return { en: `${thousands} Thousand`, ur: `${thousands} \u06C1\u0632\u0627\u0631 \u0631\u0648\u067E\u06D2` };
    }
    return {
      en: `${num.toLocaleString("en-PK")} Rupees`,
      ur: `${num.toLocaleString("en-PK")} \u0631\u0648\u067E\u06D2`
    };
  };
  var TRANSLATIONS = {
    en: {
      appName: "LoomFlow ERP",
      appSubtitle: "Velvet Mota Dhaga & Cone Manufacturing",
      installApp: "Install App",
      installGuideTitle: "Install on Windows, iOS & Android",
      installGuideDesc: "Add LoomFlow ERP to your device home screen or desktop for instant full-screen app access.",
      navDashboard: "Dashboard",
      navInventory: "4-Stage Stock & Velvet",
      navTransactions: "All Transactions",
      navExpenses: "Expenses & P&L",
      navCustomers: "Parties & Mills",
      navSettings: "Settings & Audit",
      signOut: "Lock Session",
      adminLoginTitle: "Factory Portal Sign In",
      adminLoginSubtitle: "Authenticate with your Owner or Munshi credentials to access Velvet Mota Dhaga manufacturing, dyeing mills, and ledgers.",
      emailLabel: "Username / Email",
      passwordLabel: "Password / PIN",
      signInBtn: "Sign In to Factory Portal",
      stage1Title: "1. Raw Dhaga Stock",
      stage1Sub: "Un-dyed Supplier Stock",
      stage2Title: "2. At Dyeing Mills",
      stage2Sub: "Out for Color Dyeing",
      stage3Title: "3. Dyed in Factory",
      stage3Sub: "Dyed Stock Ready for Machine",
      stage4Title: "4. Finished Velvet Cones",
      stage4Sub: "Ready for Party Sale",
      kpiThisMonthPL: "This Month Net P&L",
      kpiThreeMonthPL: "3-Month Net P&L",
      kpiReceivables: "Party Dues (Receivable)",
      kpiCustomerAdvances: "Party Advances (Credit)",
      kpiPayables: "Supplier / Mill Payables",
      kgUnit: "kg",
      conesUnit: "Cones",
      quickActions: "4-Stage Factory Operations",
      actPurchaseRaw: "1. Buy Raw Dhaga",
      actSendDyeing: "2. Send to Dyeing Mill",
      actVelvetMachine: "3. Make Velvet Cones",
      actNewSale: "4. Party Velvet Sale",
      actAddExpense: "Record Expense",
      actOpeningStock: "Opening Stock",
      actStockAdjustment: "Stock Adjustment",
      actSalesReturn: "Sales Return",
      actSupplierPayment: "Pay Supplier / Mill",
      tabStage1Raw: "1. Raw Un-dyed",
      tabStage2Dyeing: "2. Dyeing Mills",
      tabStage3DyedFactory: "3. Dyed in Factory",
      tabStage4Finished: "4. Finished Velvet Cones",
      skuName: "Velvet Dhaga Grade / SKU",
      shadeLabel: "Shade / Color",
      supplierName: "Yarn Supplier Name",
      rawQty: "Raw Stock",
      avgRawRate: "Avg Raw Rate",
      dyedFactoryQty: "Dyed Stock in Factory",
      avgDyedCost: "Dyed Landed Cost",
      finishedQty: "Finished Velvet Ready",
      landedCost: "Final Velvet Cost/kg",
      receiveBatch: "Receive from Dyeing Mill",
      editBatch: "Edit Batch",
      convertToVelvet: "Process on Velvet Machine",
      useRawOnMachine: "Use Raw on Velvet Machine",
      inProcess: "At Dyeing Mill",
      returned: "Arrived in Factory",
      wastage: "Wastage",
      vendorMill: "Dyeing Mill / Vendor",
      dateSent: "Date Sent",
      sentQty: "Sent Qty",
      dyeingRate: "Dyeing Rate/kg",
      expectedReturn: "Expected Return",
      actualReturned: "Arrived in Factory",
      machineId: "Velvet Machine # / Operator",
      sourceStockType: "Source Dhaga Stock",
      sourceRawOption: "Stage 1: Raw / Un-dyed Dhaga (No Dyeing)",
      sourceDyedOption: "Stage 3: Dyed Dhaga in Factory",
      inputKgLabel: "Input Dhaga Weight (kg)",
      outputVelvetKg: "Output Velvet Cones (kg)",
      outputVelvetCones: "Output Velvet Cones (Qty)",
      invHistoryTitle: "Raw Purchases, Dyeing Mills, Revaluations, Adjustments & Velvet Machine History",
      allTxTitle: "Complete Bank-Statement & Factory Ledger",
      allTxSub: "Newest entries at top \u2022 Cash IN = Party Receipts only \u2022 Cash OUT = Supplier/Mill Payments & Expenses only",
      filterAll: "All Activity",
      filterCashIn: "Cash IN (Receipts)",
      filterCashOut: "Cash OUT (Payments & Exp)",
      filterPurchases: "Raw Purchases",
      filterDyeing: "Dyeing Mills",
      filterVelvet: "Velvet Machines",
      filterSales: "Party Sales",
      filterExpenses: "Expenses",
      filterVoided: "Voided Records",
      cashInBadge: "Cash IN (Receipt)",
      cashOutBadge: "Cash OUT (Paid)",
      creditBillBadge: "Credit Bill / Invoice",
      internalBadge: "Factory Process",
      voidBadge: "VOIDED",
      paymentPendingBadge: "Payment Pending",
      paymentPartialBadge: "Partial Paid",
      paymentPaidBadge: "Paid",
      pnlEngineTitle: "Profit & Loss (P&L) Statement",
      thisMonth: "This Month",
      lastMonth: "Last Month",
      threeMonths: "3-Month Consolidated",
      customRange: "Custom Range",
      fromDate: "From",
      toDate: "To",
      revenue: "Sales Revenue",
      cogs: "Material + Dyeing + Machine",
      lossAndAdjustments: "Production Loss & Adjustments",
      grossProfit: "Gross Profit",
      operatingExpenses: "Factory Operating Expenses",
      netProfit: "Net Profit / Loss",
      monthBreakdown: "3-Month Performance Breakdown",
      expenseLedger: "Factory Expense Register",
      catLabour: "Labour & Velvet Machine Wages",
      catElectricity: "Electricity / WAPDA Bill",
      catMachine: "Velvet Machine Parts & Repair",
      catRent: "Land / Factory Rent",
      catOther: "Transport, Loading & Misc",
      paymentMode: "Payment Mode",
      addCustomer: "Add Party",
      addSupplier: "Add Supplier / Mill",
      recordPayment: "Receive Party Payment",
      customRates: "Party Rate Card",
      ledgerHistory: "Party Ledger & Challans",
      supplierLedgerTitle: "Supplier & Dyeing Mill Payable Ledger",
      businessName: "Party / Firm Name",
      contactPerson: "Contact Person",
      phone: "Phone",
      cityAddress: "City / Market Address",
      openingBalance: "Opening Balance",
      currentBalance: "Net Balance",
      ratePerKg: "Rate / kg",
      ratePerCone: "Rate / Cone",
      saveRate: "Save Party Rate",
      viewChallan: "Print Challan / Voucher",
      printChallan: "Print / Save PDF",
      voidBtn: "Void",
      submit: "Confirm & Save",
      cancel: "Cancel",
      date: "Date",
      notes: "Notes / Reference",
      amount: "Amount (PKR)",
      selectSku: "Select Velvet Dhaga Grade / SKU",
      newSkuOption: "+ Create New Velvet Dhaga Grade",
      newSkuPlaceholder: "e.g., Velvet Mota Dhaga 2/20 Pile",
      weightKg: "Total Weight (kg)",
      conesCount: "Total Cones / Bags",
      selectCustomer: "Select Party",
      paidNow: "Immediate Payment Received (PKR)",
      balanceDue: "Balance Added to Ledger",
      seedDataTitle: "Sample Pakistani Velvet Mota Dhaga Dataset (Owner Only)",
      seedDataDesc: "Auto-downloads a JSON backup first, then loads realistic Faisalabad/Lahore Velvet Mota Dhaga suppliers, dyeing mills, velvet machine runs, and Parties.",
      loadSampleBtn: "Backup & Reload Sample Data",
      clearDataTitle: "Danger Zone: Clear All Data (Owner Only)",
      clearDataDesc: "Downloads a JSON backup automatically first, then wipes all records to start fresh.",
      clearDataBtn: "Backup & Clear All Data",
      confirmResetText: "An automatic JSON backup will download first. Are you sure you want to wipe all records?",
      confirmSeedText: "An automatic JSON backup will download first. Are you sure you want to replace current data with the sample dataset?",
      yesReset: "Download Backup & Wipe",
      yesSeed: "Download Backup & Reload Sample",
      recentTransactions: "Recent Bank-Statement Activity",
      noRecords: "No records found for this view."
    },
    ur: {
      appName: "\u0644\u0648\u0645 \u0641\u0644\u0648 \u0627\u06CC \u0622\u0631 \u067E\u06CC",
      appSubtitle: "\u0648\u06CC\u0644\u0648\u0679 \u0645\u0648\u0679\u0627 \u062F\u06BE\u0627\u06AF\u06C1 \u0627\u0648\u0631 \u06A9\u0648\u0646 \u0645\u06CC\u0646\u0648\u0641\u06CC\u06A9\u0686\u0631\u0646\u06AF",
      installApp: "\u0627\u06CC\u067E \u0627\u0646\u0633\u0679\u0627\u0644 \u06A9\u0631\u06CC\u06BA",
      installGuideTitle: "\u0648\u0646\u0688\u0648\u0632\u060C \u0622\u0626\u06CC \u0641\u0648\u0646 \u0627\u0648\u0631 \u0627\u06CC\u0646\u0688\u0631\u0627\u0626\u06CC\u0688 \u067E\u0631 \u0627\u0646\u0633\u0679\u0627\u0644 \u06A9\u0631\u06CC\u06BA",
      installGuideDesc: "\u0641\u0648\u0631\u06CC \u0631\u0633\u0627\u0626\u06CC \u06A9\u06D2 \u0644\u06CC\u06D2 \u0627\u0633 \u0627\u06CC\u067E \u06A9\u0648 \u0627\u067E\u0646\u06D2 \u0645\u0648\u0628\u0627\u0626\u0644 \u06A9\u06CC \u06C1\u0648\u0645 \u0627\u0633\u06A9\u0631\u06CC\u0646 \u06CC\u0627 \u06A9\u0645\u067E\u06CC\u0648\u0679\u0631 \u0688\u06CC\u0633\u06A9 \u0679\u0627\u067E \u067E\u0631 \u0634\u0627\u0645\u0644 \u06A9\u0631\u06CC\u06BA\u06D4",
      navDashboard: "\u0688\u06CC\u0634 \u0628\u0648\u0631\u0688",
      navInventory: "4 \u0645\u0631\u0627\u062D\u0644 \u0627\u0633\u0679\u0627\u06A9 \u0627\u0648\u0631 \u0648\u06CC\u0644\u0648\u0679",
      navTransactions: "\u062A\u0645\u0627\u0645 \u0644\u06CC\u0646 \u062F\u06CC\u0646",
      navExpenses: "\u0627\u062E\u0631\u0627\u062C\u0627\u062A \u0627\u0648\u0631 \u0646\u0641\u0639 \u0646\u0642\u0635\u0627\u0646",
      navCustomers: "\u067E\u0627\u0631\u0679\u06CC\u0632 \u0627\u0648\u0631 \u0645\u0644\u0632 \u06A9\u06BE\u0627\u062A\u06C1",
      navSettings: "\u0633\u06CC\u0679\u0646\u06AF\u0632 \u0627\u0648\u0631 \u0622\u0688\u0679",
      signOut: "\u0633\u06CC\u0634\u0646 \u0644\u0627\u06A9 \u06A9\u0631\u06CC\u06BA",
      adminLoginTitle: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u067E\u0648\u0631\u0679\u0644 \u0644\u0627\u06AF \u0627\u0646",
      adminLoginSubtitle: "\u0627\u0648\u0646\u0631 \u06CC\u0627 \u0645\u0646\u0634\u06CC \u0627\u06CC \u0645\u06CC\u0644 \u0627\u0648\u0631 \u067E\u0627\u0633 \u0648\u0631\u0688 \u062F\u0631\u062C \u06A9\u0631 \u06A9\u06D2 \u0648\u06CC\u0644\u0648\u0679 \u0645\u0648\u0679\u0627 \u062F\u06BE\u0627\u06AF\u06C1 \u0641\u06CC\u06A9\u0679\u0631\u06CC \u067E\u0648\u0631\u0679\u0644 \u06A9\u06BE\u0648\u0644\u06CC\u06BA\u06D4",
      emailLabel: "\u0622\u067E\u0631\u06CC\u0679\u0631 \u0627\u06CC \u0645\u06CC\u0644",
      passwordLabel: "\u067E\u0627\u0633 \u0648\u0631\u0688 / \u067E\u0646",
      signInBtn: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u067E\u0648\u0631\u0679\u0644 \u0645\u06CC\u06BA \u062F\u0627\u062E\u0644 \u06C1\u0648\u06BA",
      stage1Title: "1. \u06A9\u0686\u0627 \u062F\u06BE\u0627\u06AF\u06C1 \u0627\u0633\u0679\u0627\u06A9",
      stage1Sub: "\u0633\u067E\u0644\u0627\u0626\u0631 \u0633\u06D2 \u062E\u0631\u06CC\u062F\u0627 \u06AF\u06CC\u0627 \u0627\u064E\u0646 \u0688\u0627\u0626\u06CC\u0688",
      stage2Title: "2. \u0688\u0627\u0626\u0646\u06AF \u0645\u0644\u0632 \u0645\u06CC\u06BA \u0645\u0627\u0644",
      stage2Sub: "\u0631\u0646\u06AF\u0627\u0626\u06CC \u06A9\u06D2 \u0644\u06CC\u06D2 \u0628\u06BE\u06CC\u062C\u0627 \u06AF\u06CC\u0627",
      stage3Title: "3. \u0641\u06CC\u06A9\u0679\u0631\u06CC \u0645\u06CC\u06BA \u0631\u0646\u06AF\u0627 \u062F\u06BE\u0627\u06AF\u06C1",
      stage3Sub: "\u0648\u06CC\u0644\u0648\u0679 \u0645\u0634\u06CC\u0646 \u06A9\u06D2 \u0644\u06CC\u06D2 \u062A\u06CC\u0627\u0631",
      stage4Title: "4. \u062A\u06CC\u0627\u0631 \u0648\u06CC\u0644\u0648\u0679 \u06A9\u0648\u0646\u0632",
      stage4Sub: "\u067E\u0627\u0631\u0679\u06CC\u0632 \u0641\u0631\u0648\u062E\u062A \u06A9\u06D2 \u0644\u06CC\u06D2 \u062A\u06CC\u0627\u0631",
      kpiThisMonthPL: "\u0627\u0633 \u0645\u0627\u06C1 \u06A9\u0627 \u062E\u0627\u0644\u0635 \u0646\u0641\u0639/\u0646\u0642\u0635\u0627\u0646",
      kpiThreeMonthPL: "3 \u0645\u0627\u06C1 \u06A9\u0627 \u062E\u0627\u0644\u0635 \u0646\u0641\u0639/\u0646\u0642\u0635\u0627\u0646",
      kpiReceivables: "\u067E\u0627\u0631\u0679\u06CC\u0632 \u06A9\u06D2 \u0630\u0645\u06C1 \u0628\u0642\u0627\u06CC\u0627 (Dues)",
      kpiCustomerAdvances: "\u067E\u0627\u0631\u0679\u06CC \u0627\u06CC\u0688\u0648\u0627\u0646\u0633 (\u06A9\u0631\u06CC\u0688\u0679)",
      kpiPayables: "\u0633\u067E\u0644\u0627\u0626\u0631\u0632 / \u0645\u0644\u0632 \u06A9\u06D2 \u0648\u0627\u062C\u0628 \u0627\u0644\u0627\u062F\u0627",
      kgUnit: "\u06A9\u0644\u0648\u06AF\u0631\u0627\u0645",
      conesUnit: "\u06A9\u0648\u0646\u0632",
      quickActions: "\u0641\u0648\u0631\u06CC \u0641\u06CC\u06A9\u0679\u0631\u06CC \u0622\u067E\u0631\u06CC\u0634\u0646\u0632",
      actPurchaseRaw: "1. \u06A9\u0686\u0627 \u062F\u06BE\u0627\u06AF\u06C1 \u062E\u0631\u06CC\u062F\u06CC\u06BA",
      actSendDyeing: "2. \u0688\u0627\u0626\u0646\u06AF \u0645\u0644 \u0628\u06BE\u06CC\u062C\u06CC\u06BA",
      actVelvetMachine: "3. \u0648\u06CC\u0644\u0648\u0679 \u06A9\u0648\u0646\u0632 \u0628\u0646\u0627\u0626\u06CC\u06BA",
      actNewSale: "4. \u067E\u0627\u0631\u0679\u06CC \u0633\u06CC\u0644 / \u0686\u0627\u0644\u0627\u0646",
      actAddExpense: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u062E\u0631\u0686\u06C1 \u0644\u06A9\u06BE\u06CC\u06BA",
      actOpeningStock: "\u0627\u0648\u067E\u0646\u0646\u06AF \u0627\u0633\u0679\u0627\u06A9",
      actStockAdjustment: "\u0627\u0633\u0679\u0627\u06A9 \u0627\u06CC\u0688\u062C\u0633\u0679\u0645\u0646\u0679",
      actSalesReturn: "\u0633\u06CC\u0644\u0632 \u0631\u06CC\u0679\u0631\u0646",
      actSupplierPayment: "\u0633\u067E\u0644\u0627\u0626\u0631 / \u0645\u0644 \u0627\u062F\u0627\u0626\u06CC\u06AF\u06CC",
      tabStage1Raw: "1. \u06A9\u0686\u0627 \u062F\u06BE\u0627\u06AF\u06C1",
      tabStage2Dyeing: "2. \u0688\u0627\u0626\u0646\u06AF \u0645\u0644\u0632",
      tabStage3DyedFactory: "3. \u0641\u06CC\u06A9\u0679\u0631\u06CC \u0645\u06CC\u06BA \u0688\u0627\u0626\u06CC\u0688",
      tabStage4Finished: "4. \u062A\u06CC\u0627\u0631 \u0648\u06CC\u0644\u0648\u0679 \u06A9\u0648\u0646\u0632",
      skuName: "\u0648\u06CC\u0644\u0648\u0679 \u062F\u06BE\u0627\u06AF\u06D2 \u06A9\u06CC \u0642\u0633\u0645",
      shadeLabel: "\u0634\u06CC\u0688 / \u0631\u0646\u06AF",
      supplierName: "\u0633\u067E\u0644\u0627\u0626\u0631 \u06A9\u0627 \u0646\u0627\u0645",
      rawQty: "\u06A9\u0686\u0627 \u0627\u0633\u0679\u0627\u06A9",
      avgRawRate: "\u0627\u0648\u0633\u0637 \u062E\u0631\u06CC\u062F \u0631\u06CC\u0679",
      dyedFactoryQty: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u0645\u06CC\u06BA \u0631\u0646\u06AF\u0627 \u062F\u06BE\u0627\u06AF\u06C1",
      avgDyedCost: "\u0688\u0627\u0626\u06CC\u0688 \u0644\u0627\u06AF\u062A \u0641\u06CC \u06A9\u0644\u0648",
      finishedQty: "\u062A\u06CC\u0627\u0631 \u0648\u06CC\u0644\u0648\u0679 \u06A9\u0648\u0646\u0632",
      landedCost: "\u062D\u062A\u0645\u06CC \u0648\u06CC\u0644\u0648\u0679 \u0644\u0627\u06AF\u062A/\u06A9\u0644\u0648",
      receiveBatch: "\u0688\u0627\u0626\u0646\u06AF \u0645\u0644 \u0633\u06D2 \u0648\u0627\u067E\u0633 \u0648\u0635\u0648\u0644 \u06A9\u0631\u06CC\u06BA",
      editBatch: "\u0628\u06CC\u0686 \u0627\u06CC\u0688\u0679 \u06A9\u0631\u06CC\u06BA",
      convertToVelvet: "\u0648\u06CC\u0644\u0648\u0679 \u0645\u0634\u06CC\u0646 \u067E\u0631 \u0686\u0644\u0627\u0626\u06CC\u06BA",
      useRawOnMachine: "\u06A9\u0686\u0627 \u062F\u06BE\u0627\u06AF\u06C1 \u0645\u0634\u06CC\u0646 \u067E\u0631 \u0686\u0644\u0627\u0626\u06CC\u06BA",
      inProcess: "\u0688\u0627\u0626\u0646\u06AF \u0645\u0644 \u0645\u06CC\u06BA \u06C1\u06D2",
      returned: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u067E\u06C1\u0646\u0686 \u06AF\u06CC\u0627",
      wastage: "\u0648\u06CC\u0633\u0679\u06CC\u062C / \u06A9\u0645\u06CC",
      vendorMill: "\u0688\u0627\u0626\u0646\u06AF \u0645\u0644 \u06A9\u0627 \u0646\u0627\u0645",
      dateSent: "\u0628\u06BE\u06CC\u062C\u0646\u06D2 \u06A9\u06CC \u062A\u0627\u0631\u06CC\u062E",
      sentQty: "\u0628\u06BE\u06CC\u062C\u0627 \u06AF\u06CC\u0627 \u0648\u0632\u0646",
      dyeingRate: "\u0688\u0627\u0626\u0646\u06AF \u0631\u06CC\u0679 \u0641\u06CC \u06A9\u0644\u0648",
      expectedReturn: "\u0645\u062A\u0648\u0642\u0639 \u0648\u0627\u067E\u0633\u06CC",
      actualReturned: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u0645\u06CC\u06BA \u0645\u0648\u0635\u0648\u0644",
      machineId: "\u0648\u06CC\u0644\u0648\u0679 \u0645\u0634\u06CC\u0646 \u0646\u0645\u0628\u0631 / \u0622\u067E\u0631\u06CC\u0679\u0631",
      sourceStockType: "\u062F\u06BE\u0627\u06AF\u06D2 \u06A9\u0627 \u0633\u0648\u0631\u0633 \u0627\u0633\u0679\u0627\u06A9",
      sourceRawOption: "\u0645\u0631\u062D\u0644\u06C1 1: \u06A9\u0686\u0627 / \u0627\u064E\u0646 \u0688\u0627\u0626\u06CC\u0688 \u062F\u06BE\u0627\u06AF\u06C1 (\u0628\u063A\u06CC\u0631 \u0688\u0627\u0626\u0646\u06AF)",
      sourceDyedOption: "\u0645\u0631\u062D\u0644\u06C1 3: \u0641\u06CC\u06A9\u0679\u0631\u06CC \u0645\u06CC\u06BA \u0631\u0646\u06AF\u0627 \u06C1\u0648\u0627 \u062F\u06BE\u0627\u06AF\u06C1",
      inputKgLabel: "\u0645\u0634\u06CC\u0646 \u0645\u06CC\u06BA \u0688\u0627\u0644\u0627 \u06AF\u06CC\u0627 \u0648\u0632\u0646 (\u06A9\u0644\u0648)",
      outputVelvetKg: "\u062A\u06CC\u0627\u0631 \u0648\u06CC\u0644\u0648\u0679 \u0648\u0632\u0646 (\u06A9\u0644\u0648)",
      outputVelvetCones: "\u062A\u06CC\u0627\u0631 \u0648\u06CC\u0644\u0648\u0679 \u06A9\u0648\u0646\u0632 \u062A\u0639\u062F\u0627\u062F",
      invHistoryTitle: "\u06A9\u0686\u0627 \u062F\u06BE\u0627\u06AF\u06C1 \u062E\u0631\u06CC\u062F\u0627\u0631\u06CC\u060C \u0688\u0627\u0626\u0646\u06AF\u060C \u0648\u06CC\u0644\u06CC\u0648\u0627\u06CC\u0634\u0646\u060C \u0627\u06CC\u0688\u062C\u0633\u0679\u0645\u0646\u0679 \u0627\u0648\u0631 \u0648\u06CC\u0644\u0648\u0679 \u0645\u0634\u06CC\u0646 \u0644\u06CC\u0646 \u062F\u06CC\u0646",
      allTxTitle: "\u0645\u06A9\u0645\u0644 \u0628\u06CC\u0646\u06A9 \u0627\u0633\u0679\u06CC\u0679\u0645\u0646\u0679 \u0627\u0648\u0631 \u0641\u06CC\u06A9\u0679\u0631\u06CC \u06A9\u06BE\u0627\u062A\u06C1",
      allTxSub: "\u0646\u0626\u06CC \u0627\u0646\u0679\u0631\u06CC \u0627\u0648\u067E\u0631 \u2022 \u06A9\u06CC\u0634 \u0627\u0650\u0646 \u0635\u0631\u0641 \u067E\u0627\u0631\u0679\u06CC \u0648\u0635\u0648\u0644\u06CC \u2022 \u06A9\u06CC\u0634 \u0622\u0624\u0679 \u0635\u0631\u0641 \u0633\u067E\u0644\u0627\u0626\u0631/\u0645\u0644 \u0627\u062F\u0627\u0626\u06CC\u06AF\u06CC \u0627\u0648\u0631 \u0627\u062E\u0631\u0627\u062C\u0627\u062A",
      filterAll: "\u062A\u0645\u0627\u0645 \u0631\u06CC\u06A9\u0627\u0631\u0688",
      filterCashIn: "\u06A9\u06CC\u0634 \u0627\u0650\u0646 (\u0648\u0635\u0648\u0644\u06CC)",
      filterCashOut: "\u06A9\u06CC\u0634 \u0622\u0624\u0679 (\u0627\u062F\u0627\u0626\u06CC\u06AF\u06CC \u0648 \u0627\u062E\u0631\u0627\u062C\u0627\u062A)",
      filterPurchases: "\u06A9\u0686\u0627 \u062F\u06BE\u0627\u06AF\u06C1 \u062E\u0631\u06CC\u062F",
      filterDyeing: "\u0688\u0627\u0626\u0646\u06AF \u0645\u0644\u0632",
      filterVelvet: "\u0648\u06CC\u0644\u0648\u0679 \u0645\u0634\u06CC\u0646",
      filterSales: "\u067E\u0627\u0631\u0679\u06CC\u0632 \u0641\u0631\u0648\u062E\u062A",
      filterExpenses: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u0627\u062E\u0631\u0627\u062C\u0627\u062A",
      filterVoided: "\u0645\u0646\u0633\u0648\u062E / \u0648\u0627\u0626\u0688 \u0634\u062F\u06C1",
      cashInBadge: "\u06A9\u06CC\u0634 \u0627\u0650\u0646 (\u0648\u0635\u0648\u0644\u06CC)",
      cashOutBadge: "\u06A9\u06CC\u0634 \u0622\u0624\u0679 (\u0627\u062F\u0627\u0626\u06CC\u06AF\u06CC)",
      creditBillBadge: "\u0628\u0644 / \u0686\u0627\u0644\u0627\u0646 \u0627\u0646\u0648\u0627\u0626\u0633",
      internalBadge: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u067E\u0631\u0627\u0633\u06CC\u0633",
      voidBadge: "\u0648\u0627\u0626\u0688 \u0634\u062F\u06C1",
      paymentPendingBadge: "\u0627\u062F\u0627\u0626\u06CC\u06AF\u06CC \u0628\u0627\u0642\u06CC",
      paymentPartialBadge: "\u062C\u0632\u0648\u06CC \u0627\u062F\u0627\u0626\u06CC\u06AF\u06CC",
      paymentPaidBadge: "\u0627\u062F\u0627 \u0634\u062F\u06C1",
      pnlEngineTitle: "\u0646\u0641\u0639 \u0648 \u0646\u0642\u0635\u0627\u0646 (P&L) \u0631\u067E\u0648\u0631\u0679",
      thisMonth: "\u06CC\u06C1 \u0645\u06C1\u06CC\u0646\u06C1 (This Month)",
      lastMonth: "\u067E\u0686\u06BE\u0644\u0627 \u0645\u06C1\u06CC\u0646\u06C1",
      threeMonths: "3 \u0645\u0627\u06C1 \u06A9\u0627 \u0645\u062C\u0645\u0648\u0639\u06CC \u062D\u0633\u0627\u0628",
      customRange: "\u0645\u062E\u0635\u0648\u0635 \u062A\u0627\u0631\u06CC\u062E\u06CC\u06BA",
      fromDate: "\u062A\u0627\u0631\u06CC\u062E \u0633\u06D2",
      toDate: "\u062A\u0627\u0631\u06CC\u062E \u062A\u06A9",
      revenue: "\u06A9\u0644 \u0641\u0631\u0648\u062E\u062A (Revenue)",
      cogs: "\u0645\u0648\u0627\u062F + \u0688\u0627\u0626\u0646\u06AF + \u0645\u0634\u06CC\u0646 (COGS)",
      lossAndAdjustments: "\u067E\u0631\u0648\u0688\u06A9\u0634\u0646 \u0644\u0627\u0633 \u0627\u0648\u0631 \u0627\u06CC\u0688\u062C\u0633\u0679\u0645\u0646\u0679",
      grossProfit: "\u0645\u062C\u0645\u0648\u0639\u06CC \u0645\u0646\u0627\u0641\u0639 (Gross Profit)",
      operatingExpenses: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u06A9\u06D2 \u0627\u062E\u0631\u0627\u062C\u0627\u062A",
      netProfit: "\u062E\u0627\u0644\u0635 \u0646\u0641\u0639 / \u0646\u0642\u0635\u0627\u0646",
      monthBreakdown: "3 \u0645\u0627\u06C1 \u06A9\u06CC \u0645\u0627\u06C1\u0627\u0646\u06C1 \u06A9\u0627\u0631\u06A9\u0631\u062F\u06AF\u06CC",
      expenseLedger: "\u0641\u06CC\u06A9\u0679\u0631\u06CC \u0627\u062E\u0631\u0627\u062C\u0627\u062A \u06A9\u0627 \u0631\u062C\u0633\u0679\u0631",
      catLabour: "\u0644\u06CC\u0628\u0631 \u0627\u0648\u0631 \u0648\u06CC\u0644\u0648\u0679 \u0645\u0634\u06CC\u0646 \u0645\u0632\u062F\u0648\u0631\u06CC",
      catElectricity: "\u0628\u062C\u0644\u06CC / \u0648\u0627\u067E\u0688\u0627 \u0628\u0644",
      catMachine: "\u0648\u06CC\u0644\u0648\u0679 \u0645\u0634\u06CC\u0646\u0631\u06CC \u067E\u0627\u0631\u0679\u0633 \u0627\u0648\u0631 \u0645\u0631\u0645\u062A",
      catRent: "\u0641\u06CC\u06A9\u0679\u0631\u06CC / \u062C\u06AF\u06C1 \u06A9\u0627 \u06A9\u0631\u0627\u06CC\u06C1",
      catOther: "\u06A9\u0631\u0627\u06CC\u06C1 \u0628\u0627\u0631\u0628\u0631\u062F\u0627\u0631\u06CC \u0627\u0648\u0631 \u0645\u062A\u0641\u0631\u0642",
      paymentMode: "\u0627\u062F\u0627\u0626\u06CC\u06AF\u06CC \u06A9\u0627 \u0637\u0631\u06CC\u0642\u06C1",
      addCustomer: "\u0646\u0626\u06CC \u067E\u0627\u0631\u0679\u06CC \u0634\u0627\u0645\u0644 \u06A9\u0631\u06CC\u06BA",
      addSupplier: "\u0633\u067E\u0644\u0627\u0626\u0631 / \u0645\u0644 \u0634\u0627\u0645\u0644 \u06A9\u0631\u06CC\u06BA",
      recordPayment: "\u067E\u0627\u0631\u0679\u06CC \u0631\u0642\u0645 \u0648\u0635\u0648\u0644\u06CC \u0644\u06A9\u06BE\u06CC\u06BA",
      customRates: "\u067E\u0627\u0631\u0679\u06CC \u0631\u06CC\u0679 \u0644\u0633\u0679",
      ledgerHistory: "\u067E\u0627\u0631\u0679\u06CC\u0632 \u06A9\u06BE\u0627\u062A\u06C1 \u0627\u0648\u0631 \u0686\u0627\u0644\u0627\u0646",
      supplierLedgerTitle: "\u0633\u067E\u0644\u0627\u0626\u0631 \u0627\u0648\u0631 \u0688\u0627\u0626\u0646\u06AF \u0645\u0644 \u0648\u0627\u062C\u0628 \u0627\u0644\u0627\u062F\u0627 \u06A9\u06BE\u0627\u062A\u06C1",
      businessName: "\u067E\u0627\u0631\u0679\u06CC / \u0641\u0631\u0645 \u06A9\u0627 \u0646\u0627\u0645",
      contactPerson: "\u0631\u0627\u0628\u0637\u06C1 \u06A9\u0627\u0631 \u06A9\u0627 \u0646\u0627\u0645",
      phone: "\u0641\u0648\u0646 \u0646\u0645\u0628\u0631",
      cityAddress: "\u0634\u06C1\u0631 / \u0645\u0627\u0631\u06A9\u06CC\u0679 \u067E\u062A\u06C1",
      openingBalance: "\u0633\u0627\u0628\u0642\u06C1 \u0628\u0642\u0627\u06CC\u0627",
      currentBalance: "\u0645\u0648\u062C\u0648\u062F\u06C1 \u0628\u06CC\u0644\u0646\u0633",
      ratePerKg: "\u0631\u06CC\u0679 \u0641\u06CC \u06A9\u0644\u0648",
      ratePerCone: "\u0631\u06CC\u0679 \u0641\u06CC \u06A9\u0648\u0646",
      saveRate: "\u0631\u06CC\u0679 \u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA",
      viewChallan: "\u067E\u0631\u0646\u0679 \u0686\u0627\u0644\u0627\u0646 / \u0648\u0627\u0624\u0686\u0631",
      printChallan: "\u067E\u0631\u0646\u0679 / \u067E\u06CC \u0688\u06CC \u0627\u06CC\u0641",
      voidBtn: "\u0648\u0627\u0626\u0688 (Void)",
      submit: "\u0645\u062D\u0641\u0648\u0638 \u06A9\u0631\u06CC\u06BA",
      cancel: "\u0645\u0646\u0633\u0648\u062E",
      date: "\u062A\u0627\u0631\u06CC\u062E",
      notes: "\u062A\u0641\u0635\u06CC\u0644 / \u0646\u0648\u0679",
      amount: "\u0631\u0642\u0645 (\u0631\u0648\u067E\u06D2)",
      selectSku: "\u0648\u06CC\u0644\u0648\u0679 \u062F\u06BE\u0627\u06AF\u06D2 \u06A9\u06CC \u0642\u0633\u0645 \u0645\u0646\u062A\u062E\u0628 \u06A9\u0631\u06CC\u06BA",
      newSkuOption: "+ \u0646\u0626\u06CC \u0642\u0633\u0645 \u0634\u0627\u0645\u0644 \u06A9\u0631\u06CC\u06BA",
      newSkuPlaceholder: "\u0645\u062B\u0644\u0627\u064B \u0648\u06CC\u0644\u0648\u0679 \u0645\u0648\u0679\u0627 \u062F\u06BE\u0627\u06AF\u06C1 2/20",
      weightKg: "\u06A9\u0644 \u0648\u0632\u0646 (\u06A9\u0644\u0648\u06AF\u0631\u0627\u0645)",
      conesCount: "\u06A9\u0644 \u06A9\u0648\u0646\u0632 / \u0628\u06CC\u06AF\u0632",
      selectCustomer: "\u067E\u0627\u0631\u0679\u06CC \u0645\u0646\u062A\u062E\u0628 \u06A9\u0631\u06CC\u06BA",
      paidNow: "\u0646\u0642\u062F \u0648\u0635\u0648\u0644 \u0634\u062F\u06C1 \u0631\u0642\u0645 (\u0631\u0648\u067E\u06D2)",
      balanceDue: "\u06A9\u06BE\u0627\u062A\u06D2 \u0645\u06CC\u06BA \u0634\u0627\u0645\u0644 \u0628\u0642\u0627\u06CC\u0627",
      seedDataTitle: "\u0646\u0645\u0648\u0646\u06C1 \u0688\u06CC\u0679\u0627 (\u0635\u0631\u0641 \u0627\u0648\u0646\u0631 \u06A9\u06D2 \u0644\u06CC\u06D2)",
      seedDataDesc: "\u067E\u06C1\u0644\u06D2 \u062E\u0648\u062F\u06A9\u0627\u0631 JSON \u0628\u06CC\u06A9 \u0627\u067E \u0688\u0627\u0624\u0646 \u0644\u0648\u0688 \u06C1\u0648\u06AF\u0627\u060C \u067E\u06BE\u0631 \u0646\u0645\u0648\u0646\u06C1 \u0641\u06CC\u06A9\u0679\u0631\u06CC \u0688\u06CC\u0679\u0627 \u0644\u0648\u0688 \u06C1\u0648\u06AF\u0627\u06D4",
      loadSampleBtn: "\u0628\u06CC\u06A9 \u0627\u067E \u0627\u0648\u0631 \u0646\u0645\u0648\u0646\u06C1 \u0688\u06CC\u0679\u0627 \u0644\u0648\u0688 \u06A9\u0631\u06CC\u06BA",
      clearDataTitle: "\u0688\u06CC\u0646\u062C\u0631 \u0632\u0648\u0646: \u062A\u0645\u0627\u0645 \u0688\u06CC\u0679\u0627 \u0635\u0627\u0641 \u06A9\u0631\u06CC\u06BA (\u0635\u0631\u0641 \u0627\u0648\u0646\u0631)",
      clearDataDesc: "\u067E\u06C1\u0644\u06D2 \u062E\u0648\u062F\u06A9\u0627\u0631 JSON \u0628\u06CC\u06A9 \u0627\u067E \u0688\u0627\u0624\u0646 \u0644\u0648\u0688 \u06C1\u0648\u06AF\u0627\u060C \u067E\u06BE\u0631 \u062A\u0645\u0627\u0645 \u0631\u06CC\u06A9\u0627\u0631\u0688 \u0635\u0627\u0641 \u06C1\u0648\u06BA \u06AF\u06D2\u06D4",
      clearDataBtn: "\u0628\u06CC\u06A9 \u0627\u067E \u0644\u06CC\u06BA \u0627\u0648\u0631 \u0688\u06CC\u0679\u0627 \u0635\u0627\u0641 \u06A9\u0631\u06CC\u06BA",
      confirmResetText: "\u067E\u06C1\u0644\u06D2 \u062E\u0648\u062F\u06A9\u0627\u0631 JSON \u0628\u06CC\u06A9 \u0627\u067E \u0688\u0627\u0624\u0646 \u0644\u0648\u0688 \u06C1\u0648\u06AF\u0627\u06D4 \u06A9\u06CC\u0627 \u0622\u067E \u0648\u0627\u0642\u0639\u06CC \u062A\u0645\u0627\u0645 \u0631\u06CC\u06A9\u0627\u0631\u0688 \u0635\u0627\u0641 \u06A9\u0631\u0646\u0627 \u0686\u0627\u06C1\u062A\u06D2 \u06C1\u06CC\u06BA\u061F",
      confirmSeedText: "\u067E\u06C1\u0644\u06D2 \u062E\u0648\u062F\u06A9\u0627\u0631 JSON \u0628\u06CC\u06A9 \u0627\u067E \u0688\u0627\u0624\u0646 \u0644\u0648\u0688 \u06C1\u0648\u06AF\u0627\u06D4 \u06A9\u06CC\u0627 \u0622\u067E \u0648\u0627\u0642\u0639\u06CC \u0646\u0645\u0648\u0646\u06C1 \u0688\u06CC\u0679\u0627 \u0644\u0648\u0688 \u06A9\u0631\u0646\u0627 \u0686\u0627\u06C1\u062A\u06D2 \u06C1\u06CC\u06BA\u061F",
      yesReset: "\u0628\u06CC\u06A9 \u0627\u067E \u0688\u0627\u0624\u0646 \u0644\u0648\u0688 \u0627\u0648\u0631 \u0631\u06CC \u0633\u06CC\u0679",
      yesSeed: "\u0628\u06CC\u06A9 \u0627\u067E \u0688\u0627\u0624\u0646 \u0644\u0648\u0688 \u0627\u0648\u0631 \u0644\u0648\u0688 \u06A9\u0631\u06CC\u06BA",
      recentTransactions: "\u062D\u0627\u0644\u06CC\u06C1 \u0628\u06CC\u0646\u06A9 \u0627\u0633\u0679\u06CC\u0679\u0645\u0646\u0679 \u0644\u06CC\u0646 \u062F\u06CC\u0646",
      noRecords: "\u06A9\u0648\u0626\u06CC \u0631\u06CC\u06A9\u0627\u0631\u0688 \u0645\u0648\u062C\u0648\u062F \u0646\u06C1\u06CC\u06BA \u06C1\u06D2\u06D4"
    }
  };
  function EntryFlowBadge({ item, t }) {
    if (item.voided) {
      return /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-slate-200 text-slate-600 border border-slate-300 line-through" }, /* @__PURE__ */ import_react3.default.createElement(Ban, { className: "w-3 h-3" }), t.voidBadge);
    }
    if (item.type === "RECEIPT") {
      return /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200" }, /* @__PURE__ */ import_react3.default.createElement(ArrowDownLeft, { className: "w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" }), t.cashInBadge);
    }
    if (item.type === "SUPPLIER_PAYMENT" || item.type === "EXPENSE") {
      return /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200" }, /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-3.5 h-3.5 text-rose-600 stroke-[2.5]" }), t.cashOutBadge);
    }
    if (["SALE", "PURCHASE", "DYEING_RECEIVE", "SALES_RETURN"].includes(item.type)) {
      return /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-900 border border-amber-200" }, /* @__PURE__ */ import_react3.default.createElement(FileText, { className: "w-3.5 h-3.5 text-amber-600" }), t.creditBillBadge);
    }
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800 border border-indigo-200" }, /* @__PURE__ */ import_react3.default.createElement(Cog, { className: "w-3.5 h-3.5 text-indigo-600" }), t.internalBadge);
  }
  function PaymentStatusBadge({ status, voided = false, t }) {
    if (voided) {
      return /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-slate-200 text-slate-600 border border-slate-300 line-through" }, /* @__PURE__ */ import_react3.default.createElement(Ban, { className: "w-3 h-3" }), t.voidBadge);
    }
    if (status === "pending") {
      return /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300" }, /* @__PURE__ */ import_react3.default.createElement(Clock, { className: "w-3.5 h-3.5 text-amber-600 stroke-[2.5]" }), t.paymentPendingBadge);
    }
    if (status === "partial") {
      return /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-yellow-100 text-yellow-900 border border-yellow-300" }, /* @__PURE__ */ import_react3.default.createElement(Clock, { className: "w-3.5 h-3.5 text-yellow-700 stroke-[2.5]" }), t.paymentPartialBadge);
    }
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600" }), t.paymentPaidBadge);
  }
  function RefBadge({ refNo, copiedRef, onCopy }) {
    if (!refNo)
      return null;
    const isCopied = copiedRef === refNo;
    return /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        onClick: () => onCopy(refNo),
        title: "Copy Industrial Reference",
        className: "inline-flex items-center gap-1 font-mono text-xs font-extrabold text-slate-900 bg-slate-100 hover:bg-amber-100 px-2 py-0.5 rounded-lg border border-slate-200/80 transition"
      },
      /* @__PURE__ */ import_react3.default.createElement("span", null, refNo),
      isCopied ? /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-3 h-3 text-emerald-600" }) : /* @__PURE__ */ import_react3.default.createElement(Copy, { className: "w-3 h-3 text-slate-400" })
    );
  }
  function LtrNumberInput(_a) {
    var _b = _a, { className = "" } = _b, props = __objRest(_b, ["className"]);
    return /* @__PURE__ */ import_react3.default.createElement(
      "input",
      __spreadValues({
        type: "number",
        dir: "ltr",
        style: { unicodeBidi: "plaintext" },
        className: `text-left ${className}`
      }, props)
    );
  }
  function AmountInput({
    label,
    value,
    onChange,
    placeholder,
    required = false,
    min,
    max,
    step,
    className = ""
  }) {
    const words = (0, import_react3.useMemo)(() => formatPakistaniWords(value), [value]);
    return /* @__PURE__ */ import_react3.default.createElement("div", null, label && /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, label), /* @__PURE__ */ import_react3.default.createElement(
      LtrNumberInput,
      {
        required,
        min,
        max,
        step,
        placeholder,
        value,
        onChange,
        className: `w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 border border-transparent focus:bg-white focus:border-slate-900 text-sm font-bold text-slate-900 outline-none transition ${className}`
      }
    ), words && /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        dir: "ltr",
        className: "mt-1.5 px-3 py-1 rounded-xl bg-amber-50 border border-amber-200/80 inline-flex flex-wrap items-center gap-2 text-[11px] font-bold text-amber-900"
      },
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-500" }),
      /* @__PURE__ */ import_react3.default.createElement("span", null, "Rs. ", roundRs(value).toLocaleString("en-PK")),
      /* @__PURE__ */ import_react3.default.createElement("span", null, "\u2192"),
      /* @__PURE__ */ import_react3.default.createElement("span", null, words.en),
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-amber-700" }, "(", words.ur, ")")
    ));
  }
  function RowActionsMenu({ actions = [], label = "Actions" }) {
    const [open, setOpen] = (0, import_react3.useState)(false);
    const menuRef = (0, import_react3.useRef)(null);
    (0, import_react3.useEffect)(() => {
      if (!open)
        return;
      const handleOutside = (e) => {
        if (menuRef.current && !menuRef.current.contains(e.target)) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", handleOutside);
      return () => document.removeEventListener("mousedown", handleOutside);
    }, [open]);
    const visibleActions = actions.filter(Boolean);
    if (visibleActions.length === 0)
      return null;
    return /* @__PURE__ */ import_react3.default.createElement("div", { ref: menuRef, className: "relative inline-block text-start" }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        onClick: (e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        },
        className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/90 text-slate-800 text-xs font-bold border border-slate-200/70 transition"
      },
      /* @__PURE__ */ import_react3.default.createElement("span", null, label),
      /* @__PURE__ */ import_react3.default.createElement(EllipsisVertical, { className: "w-3.5 h-3.5 text-slate-500" })
    ), open && /* @__PURE__ */ import_react3.default.createElement("div", { className: "absolute end-0 mt-1.5 w-48 rounded-2xl bg-white shadow-xl border border-slate-200/90 py-1.5 z-40 animate-modalPop" }, visibleActions.map((act, idx) => {
      const Icon2 = act.icon;
      return /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          key: idx,
          type: "button",
          onClick: (e) => {
            e.stopPropagation();
            setOpen(false);
            act.onClick();
          },
          className: `w-full px-3.5 py-2.5 text-start text-xs font-bold flex items-center gap-2 transition ${act.danger ? "text-rose-600 hover:bg-rose-50" : "text-slate-700 hover:bg-slate-50"}`
        },
        Icon2 && /* @__PURE__ */ import_react3.default.createElement(Icon2, { className: "w-3.5 h-3.5 shrink-0" }),
        /* @__PURE__ */ import_react3.default.createElement("span", null, act.label)
      );
    })));
  }
  var buildSeedDataset = () => {
    const now = Date.now();
    const skus = [
      { id: "sku-mota-220", name: "Velvet Mota Dhaga 2/20 Super Pile" },
      { id: "sku-chenille-300", name: "Chenille Velvet Mota Pile 300D/96F" },
      { id: "sku-soft-4ply", name: "Soft Velvet Mota Dhaga 4-Ply Cone" }
    ];
    const suppliers = [
      {
        id: "sup-fsl-yarn",
        name: "Faisalabad Yarn Traders",
        contactPerson: "Chaudhry Bilal",
        phone: "0300-7612301",
        cityAddress: "Samundari Road, Faisalabad",
        openingPayable: 85e3
      },
      {
        id: "sup-sitara-dye",
        name: "Sitara Dyeing & Bleaching Mills",
        contactPerson: "Rana Saeed",
        phone: "0321-8604411",
        cityAddress: "Sargodha Road, Faisalabad",
        openingPayable: 0
      },
      {
        id: "sup-crescent-dye",
        name: "Crescent Yarn Dyeing House",
        contactPerson: "Malik Zafar",
        phone: "0333-4198820",
        cityAddress: "Bund Road, Lahore",
        openingPayable: 0
      }
    ];
    const refBatch101 = generateIndustrialRef(1013, getRelativeDate(3));
    const refBatch102 = generateIndustrialRef(1007, getRelativeDate(14));
    const dyeingBatches = [
      {
        id: "batch-101",
        ref: refBatch101,
        skuId: "sku-mota-220",
        skuName: "Velvet Mota Dhaga 2/20 Super Pile",
        supplierId: "sup-sitara-dye",
        vendorName: "Sitara Dyeing & Bleaching Mills",
        shade: "Royal Maroon #402",
        dateSent: getRelativeDate(3),
        sentKg: 600,
        sentCones: 300,
        dyeingRatePerKg: 185,
        rawCostSnapshot: 940,
        expectedReturnDate: getRelativeDate(-2),
        status: "in_process",
        returnedKg: 0,
        returnedCones: 0,
        wastagePct: 0,
        voided: false,
        createdAt: now - 3 * 864e5
      },
      {
        id: "batch-102",
        ref: refBatch102,
        skuId: "sku-chenille-300",
        skuName: "Chenille Velvet Mota Pile 300D/96F",
        supplierId: "sup-crescent-dye",
        vendorName: "Crescent Yarn Dyeing House",
        shade: "Emerald Bottle Green #118",
        dateSent: getRelativeDate(14),
        sentKg: 450,
        sentCones: 225,
        dyeingRatePerKg: 210,
        rawCostSnapshot: 1090,
        expectedReturnDate: getRelativeDate(8),
        status: "returned",
        returnedKg: 434,
        returnedCones: 217,
        wastagePct: 3.56,
        voided: false,
        createdAt: now - 14 * 864e5
      }
    ];
    const customers = [
      {
        id: "cust-albarkat",
        businessName: "Al-Barkat Velvet Weaving Mills",
        contactPerson: "Haji Muhammad Tariq",
        phone: "0300-8661420",
        cityAddress: "Sargodha Road, Faisalabad",
        openingBalance: 12e4,
        customRates: {
          "sku-mota-220": { ratePerKg: 1420, ratePerCone: 2840 },
          "sku-chenille-300": { ratePerKg: 1620, ratePerCone: 3240 }
        }
      },
      {
        id: "cust-madina",
        businessName: "Madina Power Looms & Fabrics",
        contactPerson: "Sheikh Kamran",
        phone: "0321-4459812",
        cityAddress: "Azam Cloth Market, Lahore",
        openingBalance: 5e4,
        customRates: {
          "sku-mota-220": { ratePerKg: 1440, ratePerCone: 2880 },
          "sku-soft-4ply": { ratePerKg: 1260, ratePerCone: 2520 }
        }
      },
      {
        id: "cust-chenab",
        businessName: "Chenab Upholstery & Velvet Works",
        contactPerson: "Mian Usman Ghani",
        phone: "0333-6510922",
        cityAddress: "Jhang Road, Faisalabad",
        openingBalance: 0,
        customRates: {
          "sku-chenille-300": { ratePerKg: 1650, ratePerCone: 3300 }
        }
      }
    ];
    const refSale1001 = generateIndustrialRef(1001, getRelativeDate(65));
    const refSale1003 = generateIndustrialRef(1003, getRelativeDate(38));
    const refSale1005 = generateIndustrialRef(1005, getRelativeDate(32));
    const refPurch1008 = generateIndustrialRef(1008, getRelativeDate(9));
    const refSale1015 = generateIndustrialRef(1015, getRelativeDate(1));
    const transactions = [
      {
        id: "tx-0991",
        seq: 991,
        ref: generateIndustrialRef(991, getRelativeDate(75)),
        type: "OPENING_STOCK",
        stockStage: "raw",
        shade: RAW_SHADE_DEFAULT,
        date: getRelativeDate(75),
        skuId: "sku-mota-220",
        skuName: "Velvet Mota Dhaga 2/20 Super Pile",
        qtyKg: 1500,
        qtyCones: 750,
        costRateAtEntry: 940,
        totalAmount: 0,
        notes: "Opening Raw Mota Dhaga Stock",
        voided: false,
        createdAt: now - 75 * 864e5 + 100
      },
      {
        id: "tx-0992",
        seq: 992,
        ref: generateIndustrialRef(992, getRelativeDate(75)),
        type: "OPENING_STOCK",
        stockStage: "finished",
        shade: "Royal Maroon #402",
        date: getRelativeDate(75),
        skuId: "sku-mota-220",
        skuName: "Velvet Mota Dhaga 2/20 Super Pile",
        qtyKg: 800,
        qtyCones: 400,
        costRateAtEntry: 1210,
        totalAmount: 0,
        notes: "Opening Finished Velvet Cones (Royal Maroon #402)",
        voided: false,
        createdAt: now - 75 * 864e5 + 200
      },
      {
        id: "tx-0993",
        seq: 993,
        ref: generateIndustrialRef(993, getRelativeDate(75)),
        type: "OPENING_STOCK",
        stockStage: "finished",
        shade: "Emerald Bottle Green #118",
        date: getRelativeDate(75),
        skuId: "sku-chenille-300",
        skuName: "Chenille Velvet Mota Pile 300D/96F",
        qtyKg: 1200,
        qtyCones: 600,
        costRateAtEntry: 1395,
        totalAmount: 0,
        notes: "Opening Finished Chenille Velvet Cones",
        voided: false,
        createdAt: now - 75 * 864e5 + 300
      },
      {
        id: "tx-0994",
        seq: 994,
        ref: generateIndustrialRef(994, getRelativeDate(75)),
        type: "OPENING_STOCK",
        stockStage: "finished",
        shade: "Jet Black #901",
        date: getRelativeDate(75),
        skuId: "sku-soft-4ply",
        skuName: "Soft Velvet Mota Dhaga 4-Ply Cone",
        qtyKg: 1200,
        qtyCones: 600,
        costRateAtEntry: 1060,
        totalAmount: 0,
        notes: "Opening Finished Soft Velvet Cones (Jet Black #901)",
        voided: false,
        createdAt: now - 75 * 864e5 + 400
      },
      {
        id: "tx-0995",
        seq: 995,
        ref: generateIndustrialRef(995, getRelativeDate(75)),
        type: "OPENING_STOCK",
        stockStage: "raw",
        shade: RAW_SHADE_DEFAULT,
        date: getRelativeDate(75),
        skuId: "sku-chenille-300",
        skuName: "Chenille Velvet Mota Pile 300D/96F",
        qtyKg: 1430,
        qtyCones: 715,
        costRateAtEntry: 1090,
        totalAmount: 0,
        notes: "Opening Raw Chenille Dhaga Stock",
        voided: false,
        createdAt: now - 75 * 864e5 + 500
      },
      {
        id: "tx-0996",
        seq: 996,
        ref: generateIndustrialRef(996, getRelativeDate(75)),
        type: "OPENING_STOCK",
        stockStage: "raw",
        shade: RAW_SHADE_DEFAULT,
        date: getRelativeDate(75),
        skuId: "sku-soft-4ply",
        skuName: "Soft Velvet Mota Dhaga 4-Ply Cone",
        qtyKg: 1140,
        qtyCones: 570,
        costRateAtEntry: 810,
        totalAmount: 0,
        notes: "Opening Raw Soft 4-Ply Stock",
        voided: false,
        createdAt: now - 75 * 864e5 + 600
      },
      {
        id: "tx-1001",
        seq: 1001,
        ref: refSale1001,
        type: "SALE",
        date: getRelativeDate(65),
        customerId: "cust-chenab",
        customerName: "Chenab Upholstery & Velvet Works",
        skuId: "sku-chenille-300",
        skuName: "Chenille Velvet Mota Pile 300D/96F",
        shade: "Emerald Bottle Green #118",
        qtyKg: 480,
        qtyCones: 240,
        rateApplied: 1650,
        costRateAtSale: 1395,
        totalAmount: 792e3,
        notes: "Sofa velvet batch order (Emerald Bottle Green #118)",
        voided: false,
        createdAt: now - 65 * 864e5 + 1e3
      },
      {
        id: "tx-1002",
        seq: 1002,
        ref: generateIndustrialRef(1002, getRelativeDate(65)),
        type: "RECEIPT",
        linkedChallanRef: refSale1001,
        date: getRelativeDate(65),
        customerId: "cust-chenab",
        customerName: "Chenab Upholstery & Velvet Works",
        totalAmount: 792e3,
        paymentMode: "Bank Transfer (HBL)",
        notes: `Full receipt against ${refSale1001}`,
        voided: false,
        createdAt: now - 65 * 864e5 + 1100
      },
      {
        id: "tx-1003",
        seq: 1003,
        ref: refSale1003,
        type: "SALE",
        date: getRelativeDate(38),
        customerId: "cust-madina",
        customerName: "Madina Power Looms & Fabrics",
        skuId: "sku-soft-4ply",
        skuName: "Soft Velvet Mota Dhaga 4-Ply Cone",
        shade: "Jet Black #901",
        qtyKg: 500,
        qtyCones: 250,
        rateApplied: 1260,
        costRateAtSale: 1060,
        totalAmount: 63e4,
        notes: "Lahore transport via Bilal Daewoo Cargo (Jet Black #901)",
        voided: false,
        createdAt: now - 38 * 864e5 + 2e3
      },
      {
        id: "tx-1004",
        seq: 1004,
        ref: generateIndustrialRef(1004, getRelativeDate(38)),
        type: "RECEIPT",
        linkedChallanRef: refSale1003,
        date: getRelativeDate(38),
        customerId: "cust-madina",
        customerName: "Madina Power Looms & Fabrics",
        totalAmount: 63e4,
        paymentMode: "Bank Transfer (Meezan)",
        notes: `Full receipt against ${refSale1003}`,
        voided: false,
        createdAt: now - 38 * 864e5 + 2100
      },
      {
        id: "tx-1005",
        seq: 1005,
        ref: refSale1005,
        type: "SALE",
        date: getRelativeDate(32),
        customerId: "cust-albarkat",
        customerName: "Al-Barkat Velvet Weaving Mills",
        skuId: "sku-chenille-300",
        skuName: "Chenille Velvet Mota Pile 300D/96F",
        shade: "Emerald Bottle Green #118",
        qtyKg: 420,
        qtyCones: 210,
        rateApplied: 1620,
        costRateAtSale: 1395,
        totalAmount: 680400,
        notes: "Monthly loom contract supply",
        voided: false,
        createdAt: now - 32 * 864e5 + 3e3
      },
      {
        id: "tx-1006",
        seq: 1006,
        ref: generateIndustrialRef(1006, getRelativeDate(32)),
        type: "RECEIPT",
        linkedChallanRef: refSale1005,
        date: getRelativeDate(32),
        customerId: "cust-albarkat",
        customerName: "Al-Barkat Velvet Weaving Mills",
        totalAmount: 680400,
        paymentMode: "Cheque",
        notes: `Full receipt against ${refSale1005}`,
        voided: false,
        createdAt: now - 32 * 864e5 + 3100
      },
      {
        id: "tx-1007",
        seq: 1007,
        ref: refBatch102,
        type: "DYEING_SEND",
        date: getRelativeDate(14),
        batchId: "batch-102",
        supplierId: "sup-crescent-dye",
        partyName: "Crescent Yarn Dyeing House",
        skuId: "sku-chenille-300",
        skuName: "Chenille Velvet Mota Pile 300D/96F",
        shade: "Emerald Bottle Green #118",
        qtyKg: 450,
        qtyCones: 225,
        rateApplied: 210,
        rawCostSnapshot: 1090,
        totalAmount: 0,
        notes: "Sent to Dyeing Mill \u2022 Shade: Emerald Bottle Green #118",
        voided: false,
        createdAt: now - 14 * 864e5 + 4e3
      },
      {
        id: "tx-1008",
        seq: 1008,
        ref: refPurch1008,
        type: "PURCHASE",
        date: getRelativeDate(9),
        supplierId: "sup-fsl-yarn",
        partyName: "Faisalabad Yarn Traders",
        skuId: "sku-mota-220",
        skuName: "Velvet Mota Dhaga 2/20 Super Pile",
        shade: RAW_SHADE_DEFAULT,
        qtyKg: 800,
        qtyCones: 400,
        rateApplied: 940,
        totalAmount: 752e3,
        notes: "Raw un-dyed Mota Dhaga lot #14",
        voided: false,
        createdAt: now - 9 * 864e5 + 5e3
      },
      {
        id: "tx-1009",
        seq: 1009,
        ref: generateIndustrialRef(1009, getRelativeDate(9)),
        type: "SUPPLIER_PAYMENT",
        linkedChallanRef: refPurch1008,
        date: getRelativeDate(9),
        supplierId: "sup-fsl-yarn",
        partyName: "Faisalabad Yarn Traders",
        totalAmount: 5e5,
        paymentMode: "Bank Transfer",
        notes: `Partial payment against ${refPurch1008}`,
        voided: false,
        createdAt: now - 9 * 864e5 + 5100
      },
      {
        id: "tx-1010",
        seq: 1010,
        ref: generateIndustrialRef(1010, getRelativeDate(6)),
        type: "RECEIPT",
        date: getRelativeDate(6),
        customerId: "cust-madina",
        customerName: "Madina Power Looms & Fabrics",
        totalAmount: 18e4,
        paymentMode: "Bank Transfer (Meezan)",
        notes: "On-account clearing received (creates advance)",
        voided: false,
        createdAt: now - 6 * 864e5 + 6e3
      },
      {
        id: "tx-1011",
        seq: 1011,
        ref: generateIndustrialRef(1011, getRelativeDate(5)),
        type: "DYEING_RECEIVE",
        date: getRelativeDate(5),
        batchId: "batch-102",
        supplierId: "sup-crescent-dye",
        partyName: "Crescent Yarn Dyeing House",
        skuId: "sku-chenille-300",
        skuName: "Chenille Velvet Mota Pile 300D/96F",
        shade: "Emerald Bottle Green #118",
        qtyKg: 434,
        qtyCones: 217,
        sentKgSnapshot: 450,
        rawCostSnapshot: 1090,
        rateApplied: 210,
        totalAmount: 94500,
        notes: "Dyed Dhaga arrived in Factory \u2022 Shade: Emerald Bottle Green #118 (3.56% wastage)",
        voided: false,
        createdAt: now - 5 * 864e5 + 7e3
      },
      {
        id: "tx-1012",
        seq: 1012,
        ref: generateIndustrialRef(1012, getRelativeDate(4)),
        type: "VELVET_PRODUCTION",
        date: getRelativeDate(4),
        skuId: "sku-mota-220",
        skuName: "Velvet Mota Dhaga 2/20 Super Pile",
        shade: RAW_SHADE_DEFAULT,
        sourceStockType: "raw",
        machineId: "Velvet Cone Machine #02 (Ustad Akram)",
        inputKg: 50,
        inputCones: 25,
        qtyKg: 48.5,
        qtyCones: 24,
        wastagePct: 3,
        totalAmount: 0,
        notes: "Converted Direct Raw Mota Dhaga into Finished Un-dyed Velvet Cones",
        voided: false,
        createdAt: now - 4 * 864e5 + 8e3
      },
      {
        id: "tx-1013",
        seq: 1013,
        ref: refBatch101,
        type: "DYEING_SEND",
        date: getRelativeDate(3),
        batchId: "batch-101",
        supplierId: "sup-sitara-dye",
        partyName: "Sitara Dyeing & Bleaching Mills",
        skuId: "sku-mota-220",
        skuName: "Velvet Mota Dhaga 2/20 Super Pile",
        shade: "Royal Maroon #402",
        qtyKg: 600,
        qtyCones: 300,
        rateApplied: 185,
        rawCostSnapshot: 940,
        totalAmount: 0,
        notes: "Sent to Dyeing Mill \u2022 Shade: Royal Maroon #402",
        voided: false,
        createdAt: now - 3 * 864e5 + 9e3
      },
      {
        id: "tx-1014",
        seq: 1014,
        ref: generateIndustrialRef(1014, getRelativeDate(2)),
        type: "SALE",
        date: getRelativeDate(2),
        customerId: "cust-madina",
        customerName: "Madina Power Looms & Fabrics",
        skuId: "sku-mota-220",
        skuName: "Velvet Mota Dhaga 2/20 Super Pile",
        shade: "Royal Maroon #402",
        qtyKg: 55,
        qtyCones: 28,
        rateApplied: 1450,
        costRateAtSale: 1210,
        totalAmount: 79750,
        notes: "Credit challan - adjusted against Madina credit balance",
        voided: false,
        createdAt: now - 2 * 864e5 + 1e4
      },
      {
        id: "tx-1015",
        seq: 1015,
        ref: refSale1015,
        type: "SALE",
        date: getRelativeDate(1),
        customerId: "cust-albarkat",
        customerName: "Al-Barkat Velvet Weaving Mills",
        skuId: "sku-mota-220",
        skuName: "Velvet Mota Dhaga 2/20 Super Pile",
        shade: "Royal Maroon #402",
        qtyKg: 250,
        qtyCones: 125,
        rateApplied: 1420,
        costRateAtSale: 1210,
        totalAmount: 355e3,
        notes: "Partial advance received via linked receipt",
        voided: false,
        createdAt: now - 1 * 864e5 + 11e3
      },
      {
        id: "tx-1016",
        seq: 1016,
        ref: generateIndustrialRef(1016, getRelativeDate(1)),
        type: "RECEIPT",
        linkedChallanRef: refSale1015,
        date: getRelativeDate(1),
        customerId: "cust-albarkat",
        customerName: "Al-Barkat Velvet Weaving Mills",
        totalAmount: 148e3,
        paymentMode: "Cash",
        notes: `Partial receipt against ${refSale1015}`,
        voided: false,
        createdAt: now - 1 * 864e5 + 11100
      }
    ];
    const expenses = [
      {
        id: "exp-1",
        seq: 1017,
        ref: generateIndustrialRef(1017, getRelativeDate(4)),
        date: getRelativeDate(4),
        category: "labour",
        amount: 48e3,
        paymentMode: "Cash",
        notes: "Velvet cone winding & packing operators wages",
        voided: false,
        createdAt: now - 4 * 864e5 + 12e3
      },
      {
        id: "exp-2",
        seq: 1018,
        ref: generateIndustrialRef(1018, getRelativeDate(11)),
        date: getRelativeDate(11),
        category: "other",
        amount: 14500,
        paymentMode: "JazzCash / EasyPaisa",
        notes: "Loader rickshaw & dyeing mill freight",
        voided: false,
        createdAt: now - 11 * 864e5 + 13e3
      },
      {
        id: "exp-3",
        seq: 1019,
        ref: generateIndustrialRef(1019, getRelativeDate(33)),
        date: getRelativeDate(33),
        category: "electricity",
        amount: 64e3,
        paymentMode: "Bank Transfer",
        notes: "FESCO Industrial Meter Bill - Last Month",
        voided: false,
        createdAt: now - 33 * 864e5 + 14e3
      },
      {
        id: "exp-4",
        seq: 1020,
        ref: generateIndustrialRef(1020, getRelativeDate(35)),
        date: getRelativeDate(35),
        category: "labour",
        amount: 52e3,
        paymentMode: "Cash",
        notes: "Velvet machine operators monthly salary",
        voided: false,
        createdAt: now - 35 * 864e5 + 15e3
      },
      {
        id: "exp-5",
        seq: 1021,
        ref: generateIndustrialRef(1021, getRelativeDate(40)),
        date: getRelativeDate(40),
        category: "rent",
        amount: 35e3,
        paymentMode: "Cheque",
        notes: "Factory shed & godown monthly rent",
        voided: false,
        createdAt: now - 40 * 864e5 + 16e3
      },
      {
        id: "exp-6",
        seq: 1022,
        ref: generateIndustrialRef(1022, getRelativeDate(64)),
        date: getRelativeDate(64),
        category: "machine",
        amount: 28500,
        paymentMode: "Cash",
        notes: "Velvet cone winding spindle bearings & cutters",
        voided: false,
        createdAt: now - 64 * 864e5 + 17e3
      },
      {
        id: "exp-7",
        seq: 1023,
        ref: generateIndustrialRef(1023, getRelativeDate(68)),
        date: getRelativeDate(68),
        category: "electricity",
        amount: 59e3,
        paymentMode: "Bank Transfer",
        notes: "FESCO Industrial Meter Bill",
        voided: false,
        createdAt: now - 68 * 864e5 + 18e3
      },
      {
        id: "exp-8",
        seq: 1024,
        ref: generateIndustrialRef(1024, getRelativeDate(70)),
        date: getRelativeDate(70),
        category: "rent",
        amount: 35e3,
        paymentMode: "Cheque",
        notes: "Factory shed & godown monthly rent",
        voided: false,
        createdAt: now - 70 * 864e5 + 19e3
      }
    ];
    const auditLog = [
      {
        id: "aud-seed-1",
        timestamp: new Date(now - 864e5).toISOString(),
        actorRole: "OWNER",
        action: "SEED_INIT",
        ref: "LF-SEED-0001",
        detail: "Initialized LoomFlow Velvet Mota Dhaga ERP with shade-split stock & Party ledgers"
      }
    ];
    return {
      skus,
      suppliers,
      dyeingBatches,
      customers,
      transactions,
      expenses,
      auditLog,
      closedMonths: [],
      settings: __spreadValues({}, DEFAULT_SETTINGS),
      nextSeq: 1025
    };
  };
  const AUTH_INPUT = "w-full px-4 py-3 rounded-2xl bg-slate-100/80 border border-transparent focus:bg-white focus:border-slate-900 outline-none text-sm font-semibold transition";
  const SET_INPUT = "w-full px-3.5 py-2.5 rounded-xl bg-slate-100 font-bold outline-none";
  const AUTH_LABEL = "block text-xs font-semibold text-slate-600 mb-1.5";
  const AUTH_LIGHT_BTN = "px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center gap-1.5 disabled:opacity-50";
  const AUTH_DARK_BTN = "px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-50";
  function RecoveryKeyView({ keyValue }) {
    const h = import_react3.default.createElement;
    const api = window.desktopDB.auth;
    const [note, setNote] = (0, import_react3.useState)(null);
    const act = async (fn, okText) => {
      const r = await fn();
      setNote(r && r.ok ? { text: okText } : { bad: true, text: r && r.error || "Action failed." });
    };
    const copy = async () => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(keyValue);
        ok = true;
      } catch (_) {
      }
      setNote(ok ? { text: "Recovery key copied." } : { bad: true, text: "Could not copy - select the key and copy it manually." });
    };
    return h("div", { className: "space-y-3" }, h("div", { className: "rounded-2xl bg-slate-900 text-amber-400 text-center font-mono font-extrabold text-xl sm:text-2xl tracking-widest py-5 select-all" }, keyValue), h("div", { className: "flex flex-wrap gap-2" }, h("button", { type: "button", onClick: copy, className: AUTH_LIGHT_BTN }, h(Copy, { className: "w-4 h-4" }), "Copy"), h("button", { type: "button", onClick: () => act(() => api.printKey(keyValue), "Print dialog opened."), className: AUTH_LIGHT_BTN }, h(Printer, { className: "w-4 h-4" }), "Print"), h("button", { type: "button", onClick: () => act(() => api.emailKey(keyValue), "Email draft opened."), className: AUTH_LIGHT_BTN }, h(FileText, { className: "w-4 h-4" }), "Email Copy")), note && h("p", { className: `text-xs font-bold ${note.bad ? "text-rose-600" : "text-emerald-600"}` }, note.text));
  }
  // The audit trail is append-only (SQLite triggers keep it that way across wipe / import / restore),
  // so the on-screen list must only ever GROW: merge by id, newest first, never replace.
  function mergeAuditEntries(prev, incoming) {
    const have = new Set((prev || []).map((x) => x && x.id));
    const add = (incoming || []).filter((x) => x && x.id != null && !have.has(x.id));
    if (!add.length) return prev || [];
    return [...(prev || []), ...add].sort((a, b) => String(b.timestamp || "").localeCompare(String(a.timestamp || "")));
  }
  function PwInput(props) {
    const h = import_react3.default.createElement;
    const { className, style, value, ...rest } = props;
    const [show, setShow] = (0, import_react3.useState)(false);
    const wrapRef = (0, import_react3.useRef)(null);
    const hasValue = String(value == null ? "" : value).length > 0;
    const visible = show && hasValue; // re-masks itself whenever the field is emptied
    (0, import_react3.useEffect)(() => {
      const form = wrapRef.current && wrapRef.current.closest("form");
      if (!form) return void 0;
      const mask = () => setShow(false);
      form.addEventListener("submit", mask, true); // submitting always re-masks
      return () => form.removeEventListener("submit", mask, true);
    }, []);
    (0, import_react3.useEffect)(() => {
      if (!show) return void 0;
      const mask = () => setShow(false); // switching to another window re-masks too
      window.addEventListener("blur", mask);
      return () => window.removeEventListener("blur", mask);
    }, [show]);
    const eye = visible ? h("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, h("path", { d: "M9.88 9.88a3 3 0 1 0 4.24 4.24" }), h("path", { d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" }), h("path", { d: "M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" }), h("line", { x1: 2, y1: 2, x2: 22, y2: 22 })) : h("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, h("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" }), h("circle", { cx: 12, cy: 12, r: 3 }));
    return h(
      "div",
      {
        ref: wrapRef,
        className: "relative",
        onBlur: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setShow(false); } // leaving the field re-masks
      },
      h("input", {
        ...rest,
        value,
        type: visible ? "text" : "password",
        autoComplete: "off",
        autoCapitalize: "none",
        autoCorrect: "off",
        spellCheck: false,
        className,
        style: hasValue ? { ...style, paddingRight: "2.5rem" } : style,
        onKeyDown: (e) => { if (e.key === "Escape" && show) { e.stopPropagation(); setShow(false); } if (rest.onKeyDown) rest.onKeyDown(e); }
      }),
      hasValue && h(
        "button",
        {
          type: "button",
          "aria-label": visible ? "Hide password" : "Show password",
          "aria-pressed": visible,
          title: visible ? "Hide password" : "Show password",
          onMouseDown: (e) => e.preventDefault(), // keep focus in the input while toggling
          onClick: () => setShow((v) => !v),
          className: "absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 transition"
        },
        eye
      )
    );
  }
  function RecoveryKeyDialog({ keyValue, onClose }) {
    const h = import_react3.default.createElement;
    const [saved, setSaved] = (0, import_react3.useState)(false);
    return h("div", { className: "fixed inset-0 z-[140] bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 animate-overlayFade" }, h("div", { className: "bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4 animate-modalPop" }, h("div", { className: "w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center" }, h(ShieldCheck, { className: "w-6 h-6" })), h("h3", { className: "font-bold text-xl text-slate-900" }, "Save Your Recovery Key"), h("p", { className: "text-sm text-slate-500 leading-relaxed" }, "If the owner password is ever forgotten, this key is the only way to reset it without losing data. Only a secure hash is stored, so it cannot be shown again - print it or write it down now and keep it somewhere safe."), h(RecoveryKeyView, { keyValue }), h("label", { className: "flex items-start gap-2 text-xs font-semibold text-slate-700 cursor-pointer" }, h("input", { type: "checkbox", checked: saved, onChange: (e) => setSaved(e.target.checked), className: "mt-0.5" }), "I have saved this key in a safe place."), h("button", { type: "button", disabled: !saved, onClick: onClose, className: "w-full py-3 rounded-2xl bg-slate-900 text-white text-sm font-semibold disabled:opacity-40" }, "Done")));
  }
  function AccountPanel({ onAudit, onKey }) {
    const h = import_react3.default.createElement;
    const api = window.desktopDB && window.desktopDB.auth;
    const [info, setInfo] = (0, import_react3.useState)(null);
    const [cur, setCur] = (0, import_react3.useState)("");
    const [uname, setUname] = (0, import_react3.useState)("");
    const [np, setNp] = (0, import_react3.useState)("");
    const [cp, setCp] = (0, import_react3.useState)("");
    const [email, setEmail] = (0, import_react3.useState)("");
    const [busy, setBusy] = (0, import_react3.useState)(false);
    const [msg, setMsg] = (0, import_react3.useState)(null);
    const refresh = () => api.ownerInfo().then((i) => {
      if (i && i.ok) {
        setInfo(i);
        setUname(i.username);
        setEmail(i.recoveryEmail || "");
      }
    }).catch(() => {
    });
    (0, import_react3.useEffect)(() => {
      if (api) refresh();
    }, []);
    if (!api) return null;
    const run = async (fn, okText) => {
      setBusy(true);
      setMsg(null);
      try {
        const r = await fn();
        if (r && r.ok) {
          setMsg({ text: okText(r) });
          setCur("");
          setNp("");
          setCp("");
        } else setMsg({ bad: true, text: r && r.error || "Operation failed." });
        setBusy(false);
        refresh();
        return r;
      } catch (err) {
        setMsg({ bad: true, text: String(err && err.message || err) });
        setBusy(false);
      }
    };
    const needCur = () => {
      if (!cur) {
        setMsg({ bad: true, text: "Enter your current password first." });
        return true;
      }
      return false;
    };
    const saveLogin = async () => {
      if (needCur()) return;
      if (np && np !== cp) return setMsg({ bad: true, text: "New password and confirmation do not match." });
      const r = await run(() => api.changeCredentials({ currentPassword: cur, newUsername: uname, newPassword: np, confirmPassword: cp }), (x) => x.passwordChanged ? "Owner username and password updated. Use them next time you sign in." : "Owner username updated.");
    };
    const saveEmail = async () => {
      if (needCur()) return;
      const r = await run(() => api.setRecoveryEmail({ currentPassword: cur, email }), (x) => x.email ? "Recovery email saved." : "Recovery email removed.");
    };
    const makeKey = async () => {
      if (info && info.hasRecoveryKey) {
        if (needCur()) return;
        if (!window.confirm("Generate a NEW recovery key? The old key will stop working immediately.")) return;
      }
      const r = await run(() => api.regenerateKey({ currentPassword: cur }), () => "New recovery key generated.");
      if (r && r.ok) {
        onKey(r.key);
      }
    };
    const rule = "border-t border-slate-100 pt-4 space-y-3";
    return h("div", { className: "bg-white rounded-3xl p-6 border border-slate-200/70 shadow-2xs space-y-4" }, h("div", null, h("h4", { className: "font-bold text-sm text-slate-900" }, "Owner Login & Password Recovery"), h("p", { className: "text-xs text-slate-500 mt-1 leading-relaxed" }, "Change the owner username/password, set a recovery email and manage the offline Master Recovery Key. Passwords are stored only as salted hashes.")), info && info.usingDefaultPassword && h("p", { className: "text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-2xl p-3" }, "You are still using the default owner password. Please change it below."), h("div", null, h("label", { className: AUTH_LABEL }, "Current password (required for any change)"), h(PwInput, { value: cur, onChange: (e) => setCur(e.target.value), placeholder: "Enter current password", className: SET_INPUT })), h("div", { className: rule }, h("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3" }, h("div", null, h("label", { className: AUTH_LABEL }, "Owner username"), h("input", { type: "text", value: uname, onChange: (e) => setUname(e.target.value), className: SET_INPUT })), h("div", null, h("label", { className: AUTH_LABEL }, "New password"), h(PwInput, { value: np, onChange: (e) => setNp(e.target.value), placeholder: "Leave blank to keep", className: SET_INPUT })), h("div", null, h("label", { className: AUTH_LABEL }, "Confirm new password"), h(PwInput, { value: cp, onChange: (e) => setCp(e.target.value), placeholder: "Repeat new password", className: SET_INPUT }))), h("button", { type: "button", disabled: busy, onClick: saveLogin, className: AUTH_DARK_BTN }, h(Lock, { className: "w-4 h-4 text-amber-400" }), "Update Username / Password")), h("div", { className: rule }, h("div", null, h("label", { className: AUTH_LABEL }, "Recovery email (checked together with the recovery key)"), h("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "owner@example.com", className: SET_INPUT })), h("button", { type: "button", disabled: busy, onClick: saveEmail, className: AUTH_LIGHT_BTN }, "Save Recovery Email")), h("div", { className: rule }, h("p", { className: "text-xs text-slate-500 leading-relaxed" }, info && info.hasRecoveryKey ? `Master Recovery Key created ${new Date(info.recoveryKeyCreatedAt).toLocaleString()}. For security only its hash is stored, so it cannot be displayed again - generate a new one if it is lost.` : "No Master Recovery Key yet. Generate one so the password can be reset offline."), h("button", { type: "button", disabled: busy, onClick: makeKey, className: AUTH_LIGHT_BTN }, h(RefreshCw, { className: "w-4 h-4" }), info && info.hasRecoveryKey ? "Regenerate Recovery Key" : "Generate Recovery Key")), msg && h("p", { className: `text-xs font-bold ${msg.bad ? "text-rose-600" : "text-emerald-600"}` }, msg.text));
  }
  function ForgotPasswordCard({ onBack }) {
    const h = import_react3.default.createElement;
    const api = window.desktopDB.auth;
    const [step, setStep] = (0, import_react3.useState)("verify");
    const [key, setKey] = (0, import_react3.useState)("");
    const [email, setEmail] = (0, import_react3.useState)("");
    const [token, setToken] = (0, import_react3.useState)("");
    const [uname, setUname] = (0, import_react3.useState)("");
    const [np, setNp] = (0, import_react3.useState)("");
    const [cp, setCp] = (0, import_react3.useState)("");
    const [newKey, setNewKey] = (0, import_react3.useState)("");
    const [saved, setSaved] = (0, import_react3.useState)(false);
    const [err, setErr] = (0, import_react3.useState)("");
    const [busy, setBusy] = (0, import_react3.useState)(false);
    const verify = async (e) => {
      e.preventDefault();
      setBusy(true);
      setErr("");
      const r = await api.recoverVerify({ key, email });
      setBusy(false);
      if (r && r.ok) {
        setToken(r.token);
        setUname(r.username);
        setStep("reset");
      } else setErr(r && r.error || "Verification failed.");
    };
    const reset = async (e) => {
      e.preventDefault();
      if (np !== cp) return setErr("New password and confirmation do not match.");
      setBusy(true);
      setErr("");
      const r = await api.recoverReset({ token, newUsername: uname, newPassword: np, confirmPassword: cp });
      setBusy(false);
      if (r && r.ok) {
        setNewKey(r.key);
        setStep("done");
      } else setErr(r && r.error || "Could not reset the password.");
    };
    const errBox = err && h("div", { className: "mb-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-start gap-2" }, h(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), h("span", null, err));
    const submit = (label) => h("button", { type: "submit", disabled: busy, className: "w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-md shadow-slate-900/10 transition active:scale-[0.99] disabled:opacity-60" }, label);
    const back = h("button", { type: "button", onClick: onBack, className: "w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-900 transition mt-4" }, "Back to Sign In");
    return h("div", { className: "max-w-md w-full mx-auto my-auto bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(15,23,42,0.06)] border border-white" }, h("div", { className: "w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5" }, h(ShieldCheck, { className: "w-6 h-6" })), h("h1", { className: "text-2xl font-bold tracking-tight text-slate-900 mb-1.5" }, "Reset Owner Password"), h("p", { className: "text-sm text-slate-500 leading-relaxed mb-6" }, step === "verify" ? "Enter the Master Recovery Key you saved. Your factory data is not affected." : step === "reset" ? "Recovery key accepted. Choose a new owner password." : "Password updated. Your old recovery key has been retired."), errBox, step === "verify" && h("form", { onSubmit: verify, className: "space-y-4" }, h("div", null, h("label", { className: AUTH_LABEL }, "Master Recovery Key"), h("input", { type: "text", required: true, autoComplete: "off", spellCheck: false, placeholder: "XXXX-XXXX-XXXX-XXXX", value: key, onChange: (e) => setKey(e.target.value.toUpperCase()), className: `${AUTH_INPUT} font-mono tracking-widest` })), h("div", null, h("label", { className: AUTH_LABEL }, "Recovery email (if you set one)"), h("input", { type: "email", placeholder: "owner@example.com", value: email, onChange: (e) => setEmail(e.target.value), className: AUTH_INPUT })), submit("Verify Recovery Key")), step === "reset" && h("form", { onSubmit: reset, className: "space-y-4" }, h("div", null, h("label", { className: AUTH_LABEL }, "Owner username"), h("input", { type: "text", required: true, value: uname, onChange: (e) => setUname(e.target.value), className: AUTH_INPUT })), h("div", null, h("label", { className: AUTH_LABEL }, "New password"), h(PwInput, { required: true, placeholder: "Enter new password", value: np, onChange: (e) => setNp(e.target.value), className: AUTH_INPUT })), h("div", null, h("label", { className: AUTH_LABEL }, "Confirm new password"), h(PwInput, { required: true, placeholder: "Repeat new password", value: cp, onChange: (e) => setCp(e.target.value), className: AUTH_INPUT })), submit("Set New Password")), step === "done" && h("div", { className: "space-y-4" }, h("p", { className: "text-xs font-semibold text-slate-600" }, "Your NEW Master Recovery Key (shown once):"), h(RecoveryKeyView, { keyValue: newKey }), h("label", { className: "flex items-start gap-2 text-xs font-semibold text-slate-700 cursor-pointer" }, h("input", { type: "checkbox", checked: saved, onChange: (e) => setSaved(e.target.checked), className: "mt-0.5" }), "I have saved the new key in a safe place."), h("button", { type: "button", disabled: !saved, onClick: onBack, className: "w-full py-3.5 rounded-2xl bg-slate-900 text-white font-semibold text-sm disabled:opacity-40" }, "Continue to Sign In")), step !== "done" && back);
  }
  function BackupPanel() {
    const api = window.desktopDB && window.desktopDB.backup;
    const [info, setInfo] = (0, import_react3.useState)(null);
    const [busy, setBusy] = (0, import_react3.useState)(false);
    const [msg, setMsg] = (0, import_react3.useState)(null);
    const refresh = () => api.info().then(setInfo).catch(() => {});
    (0, import_react3.useEffect)(() => { if (api) refresh(); }, []);
    if (!api) return null;
    const run = async (fn, okText) => {
      setBusy(true);
      setMsg(null);
      try {
        const r = await fn();
        if (r && r.canceled) { /* user cancelled */ }
        else if (r && r.ok === false) setMsg({ bad: true, text: r.error || "Operation failed." });
        else {
          const sec = r && r.backup ? r.backup : r;
          const warn = sec && sec.secondaryError ? ` Warning: ${sec.secondaryError}` : "";
          setMsg({ bad: !!warn, text: okText(r) + warn });
        }
      } catch (err) {
        setMsg({ bad: true, text: String((err && err.message) || err) });
      }
      setBusy(false);
      refresh();
    };
    const light = "px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center gap-1.5 disabled:opacity-50";
    const dark = "px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 disabled:opacity-50";
    const when = info && info.lastBackupAt ? new Date(info.lastBackupAt).toLocaleString() : "Never";
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-6 border border-slate-200/70 shadow-2xs space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-bold text-sm text-slate-900" }, "Automatic Database Backups (Local + Cloud Folder)"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mt-1 leading-relaxed" }, `Clean SQLite snapshots are saved automatically on exit and every ${info ? info.intervalHours : 6} hours (only when data changed). The last ${info ? info.keep : 15} are kept. Choose a OneDrive / Google Drive / external drive folder to receive a copy of every automatic backup.`)), info && /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-xs text-slate-600 space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("p", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold text-slate-900" }, "Last backup: "), when, ` (${info.count} stored locally)`), /* @__PURE__ */ import_react3.default.createElement("p", { className: "break-all" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold text-slate-900" }, "Local folder: "), info.dir), /* @__PURE__ */ import_react3.default.createElement("p", { className: "break-all" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold text-slate-900" }, "Secondary folder: "), info.secondaryDir || "Not set"), info.lastError && /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-rose-600 font-bold" }, `Last backup failed - ${info.lastError}`), info.lastSecondaryError && /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-rose-600 font-bold" }, info.lastSecondaryError)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", disabled: busy, onClick: () => run(() => api.now(), (r) => r.secondaryFile ? "Backup saved locally and copied to the secondary folder." : "Backup saved locally."), className: dark }, /* @__PURE__ */ import_react3.default.createElement(RefreshCw, { className: "w-4 h-4 text-amber-400" }), "Backup Now"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", disabled: busy, onClick: () => run(() => api.chooseFolder(), (r) => `Secondary folder set: ${r.dir}`), className: light }, /* @__PURE__ */ import_react3.default.createElement(Layers, { className: "w-4 h-4" }), info && info.secondaryDir ? "Change Backup Folder" : "Choose Backup Folder"), info && info.secondaryDir && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", disabled: busy, onClick: () => run(() => api.clearFolder(), () => "Secondary folder removed."), className: light }, /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-4 h-4" }), "Remove Folder"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", disabled: busy, onClick: () => run(() => api.restore(), () => "Backup restored."), className: light }, /* @__PURE__ */ import_react3.default.createElement(Upload, { className: "w-4 h-4" }), "Restore Backup (.db)"), /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", disabled: busy, onClick: () => run(() => api.exportEmail(), (r) => r.emailed ? "Snapshot created - attach the highlighted file to the email draft." : `Backup exported to ${r.file}`), className: light }, /* @__PURE__ */ import_react3.default.createElement(Download, { className: "w-4 h-4" }), "Export / Email Backup"), /* @__PURE__ */ import_react3.default.createElement("label", { className: "cursor-pointer px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-900 text-xs font-bold flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement("input", { type: "checkbox", checked: !info || info.autoEnabled, onChange: (e) => run(() => api.setAuto(e.target.checked), () => e.target.checked ? "Automatic backups on." : "Automatic backups off.") }), "Auto-backup")), msg && /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-xs font-bold ${msg.bad ? "text-rose-600" : "text-emerald-600"}` }, msg.text));
  }
  function App() {
    var _a;
    const [lang, setLang] = (0, import_react3.useState)("en");
    const t = TRANSLATIONS[lang];
    const isRTL = lang === "ur";
    const [isAuthenticated, setIsAuthenticated] = (0, import_react3.useState)(false);
    const [activeRole, setActiveRole] = (0, import_react3.useState)("MUNSHI");
    const [authEmail, setAuthEmail] = (0, import_react3.useState)("owner@loomflow.pk");
    const [authPassword, setAuthPassword] = (0, import_react3.useState)("");
    const [authError, setAuthError] = (0, import_react3.useState)("");
    const [authView, setAuthView] = (0, import_react3.useState)("login");
    const [accountNames, setAccountNames] = (0, import_react3.useState)(null);
    const [pendingKey, setPendingKey] = (0, import_react3.useState)(null);
    const [activeTab, setActiveTab] = (0, import_react3.useState)("dashboard");
    const [inventorySubTab, setInventorySubTab] = (0, import_react3.useState)("raw");
    const [settingsSubTab, setSettingsSubTab] = (0, import_react3.useState)("config");
    const [showInstallModal, setShowInstallModal] = (0, import_react3.useState)(false);
    const [deferredPrompt, setDeferredPrompt] = (0, import_react3.useState)(null);
    const [copiedRef, setCopiedRef] = (0, import_react3.useState)(null);
    const [errorToast, setErrorToast] = (0, import_react3.useState)(null);
    const [storageWarning, setStorageWarning] = (0, import_react3.useState)(null);
    const [actionSuccess, setActionSuccess] = (0, import_react3.useState)(null);
    const loadInitialState = () => {
      var _a2, _b;
      try {
        const storedState = loadStoredState();
        if (storedState) {
          const parsed = storedState;
          if (parsed && Array.isArray(parsed.skus) && Array.isArray(parsed.transactions)) {
            return {
              skus: parsed.skus,
              suppliers: parsed.suppliers || [],
              dyeingBatches: parsed.dyeingBatches || [],
              customers: parsed.customers || [],
              transactions: parsed.transactions,
              expenses: parsed.expenses || [],
              auditLog: parsed.auditLog || [],
              closedMonths: parsed.closedMonths || [],
              settings: __spreadProps(__spreadValues(__spreadValues({}, DEFAULT_SETTINGS), parsed.settings || {}), {
                standardConeWeight: Number(((_a2 = parsed.settings) == null ? void 0 : _a2.standardConeWeight) || ((_b = parsed.settings) == null ? void 0 : _b.standardConeKg)) || 2
              }),
              nextSeq: Number(parsed.nextSeq) || 1001
            };
          }
        }
      } catch (err) {
        console.error("Failed to read saved state:", err);
      }
      return {
        skus: [],
        suppliers: [],
        dyeingBatches: [],
        customers: [],
        transactions: [],
        expenses: [],
        auditLog: [],
        closedMonths: [],
        settings: __spreadValues({}, DEFAULT_SETTINGS),
        nextSeq: 1001
      };
    };
    (0, import_react3.useEffect)(() => {
      if (!window.desktopDB || !window.desktopDB.onAudit) return;
      return window.desktopDB.onAudit((entry) => {
        if (entry && entry.id) setAuditLog((prev) => prev.some((x) => x.id === entry.id) ? prev : [entry, ...prev]);
      });
    }, []);
    const refreshAccountNames = () => {
      const authApi = window.desktopDB && window.desktopDB.auth;
      if (!authApi) return;
      authApi.status().then((st) => {
        if (st && st.ownerUsername) {
          setAccountNames(st);
          setAuthEmail(st.ownerUsername);
        }
      }).catch(() => {
      });
    };
    (0, import_react3.useEffect)(() => {
      refreshAccountNames();
    }, []);
    const handleLogout = () => {
      const authApi = window.desktopDB && window.desktopDB.auth;
      if (authApi) authApi.logout().catch(() => {
      });
      setIsAuthenticated(false);
      setAuthView("login");
      refreshAccountNames();
    };
    (0, import_react3.useEffect)(() => {
      const loadErr = getLoadError();
      if (loadErr) setStorageWarning(`Database could not be read - saving is disabled to protect your data. ${loadErr}`);
    }, []);
    (0, import_react3.useEffect)(() => {
      let activeContainer = null;
      let startX = 0;
      let scrollLeft = 0;
      let isDragging = false;
      const onMouseDown = (e) => {
        if (e.button !== 0) return;
        const container = e.target.closest(".overflow-x-auto");
        if (!container || container.scrollWidth <= container.clientWidth) return;
        if (e.target.closest("button, a, input, select, textarea, [role='button']")) return;
        activeContainer = container;
        isDragging = true;
        startX = e.pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
        container.classList.add("is-dragging-scroll");
      };
      const onMouseMove = (e) => {
        if (!isDragging || !activeContainer) return;
        e.preventDefault();
        const x = e.pageX - activeContainer.offsetLeft;
        const walk = (x - startX) * 1.35;
        activeContainer.scrollLeft = scrollLeft - walk;
      };
      const onMouseUp = () => {
        if (activeContainer) {
          activeContainer.classList.remove("is-dragging-scroll");
        }
        isDragging = false;
        activeContainer = null;
      };
      document.addEventListener("mousedown", onMouseDown);
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
      document.addEventListener("mouseleave", onMouseUp);
      return () => {
        document.removeEventListener("mousedown", onMouseDown);
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
        document.removeEventListener("mouseleave", onMouseUp);
      };
    }, []);
    const initialData = (0, import_react3.useMemo)(() => loadInitialState(), []);
    const [skus, setSkus] = (0, import_react3.useState)(initialData.skus);
    const [suppliers, setSuppliers] = (0, import_react3.useState)(initialData.suppliers);
    const [dyeingBatches, setDyeingBatches] = (0, import_react3.useState)(initialData.dyeingBatches);
    const [customers, setCustomers] = (0, import_react3.useState)(initialData.customers);
    const [transactions, setTransactions] = (0, import_react3.useState)(initialData.transactions);
    const [expenses, setExpenses] = (0, import_react3.useState)(initialData.expenses);
    const [auditLog, setAuditLog] = (0, import_react3.useState)(initialData.auditLog);
    const [closedMonths, setClosedMonths] = (0, import_react3.useState)(initialData.closedMonths);
    const [settings, setSettings] = (0, import_react3.useState)(initialData.settings);
    const [nextSeq, setNextSeq] = (0, import_react3.useState)(initialData.nextSeq);
    const nextSeqRef = (0, import_react3.useRef)(initialData.nextSeq);
    const allocateRefs = (count = 1, dateStr = getRelativeDate(0)) => {
      const startSeq = nextSeqRef.current;
      const allocated = [];
      for (let i = 0; i < count; i += 1) {
        const seqNum = startSeq + i;
        allocated.push({
          seq: seqNum,
          ref: generateIndustrialRef(seqNum, dateStr)
        });
      }
      nextSeqRef.current = startSeq + count;
      setNextSeq(startSeq + count);
      return allocated;
    };
    (0, import_react3.useEffect)(() => {
      try {
        const payload = {
          skus,
          suppliers,
          dyeingBatches,
          customers,
          transactions,
          expenses,
          auditLog,
          closedMonths,
          settings,
          nextSeq
        };
        scheduleSave(payload, (errMsg) => setStorageWarning(errMsg || null));
      } catch (err) {
        const msg = (err == null ? void 0 : err.name) === "QuotaExceededError" ? "Database storage error! Download a JSON backup immediately to prevent data loss." : `Failed to save ledger to SQLite: ${(err == null ? void 0 : err.message) || "Storage blocked"}`;
        setStorageWarning(msg);
      }
    }, [
      skus,
      suppliers,
      dyeingBatches,
      customers,
      transactions,
      expenses,
      auditLog,
      closedMonths,
      settings,
      nextSeq
    ]);
    const [activeModal, setActiveModal] = (0, import_react3.useState)(null);
    const [selectedBatch, setSelectedBatch] = (0, import_react3.useState)(null);
    const [editingBatch, setEditingBatch] = (0, import_react3.useState)(null);
    const [velvetPrefill, setVelvetPrefill] = (0, import_react3.useState)(null);
    const [revalueTarget, setRevalueTarget] = (0, import_react3.useState)(null);
    const [selectedCustomer, setSelectedCustomer] = (0, import_react3.useState)(null);
    const [editingParty, setEditingParty] = (0, import_react3.useState)(null);
    const [editingSupplier, setEditingSupplier] = (0, import_react3.useState)(null);
    const [selectedChallan, setSelectedChallan] = (0, import_react3.useState)(null);
    const [voidTarget, setVoidTarget] = (0, import_react3.useState)(null);
    const [voidReason, setVoidReason] = (0, import_react3.useState)("");
    const [monthInput, setMonthInput] = (0, import_react3.useState)(getMonthBounds(1).monthKey);
    const [pnlMode, setPnlMode] = (0, import_react3.useState)("thisMonth");
    const [customFrom, setCustomFrom] = (0, import_react3.useState)(getRelativeDate(30));
    const [customTo, setCustomTo] = (0, import_react3.useState)(getRelativeDate(0));
    const [customerSearch, setCustomerSearch] = (0, import_react3.useState)("");
    const [txSearch, setTxSearch] = (0, import_react3.useState)("");
    const [invBillSearch, setInvBillSearch] = (0, import_react3.useState)("");
    const [expBillSearch, setExpBillSearch] = (0, import_react3.useState)("");
    const [globalLedgerFilter, setGlobalLedgerFilter] = (0, import_react3.useState)("all");
    const [globalLedgerSearch, setGlobalLedgerSearch] = (0, import_react3.useState)("");
    (0, import_react3.useEffect)(() => {
      const manifestObj = {
        name: "LoomFlow ERP - Velvet Mota Dhaga & Cone Manufacturing",
        short_name: "LoomFlow",
        start_url: ".",
        display: "standalone",
        background_color: "#F5F5F7",
        theme_color: "#0F172A",
        icons: [
          {
            src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' rx='112' fill='%230F172A'/%3E%3Cpath d='M160 130h192l-24 252H184L160 130z' fill='%23F59E0B'/%3E%3Crect x='140' y='110' width='232' height='28' rx='14' fill='%23FFFFFF'/%3E%3Crect x='156' y='374' width='200' height='28' rx='14' fill='%23FFFFFF'/%3E%3C/svg%3E",
            sizes: "512x512",
            type: "image/svg+xml"
          }
        ]
      };
      const blob = new Blob([JSON.stringify(manifestObj)], { type: "application/json" });
      const manifestURL = URL.createObjectURL(blob);
      let link = document.querySelector("link[rel='manifest']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "manifest";
        document.head.appendChild(link);
      }
      link.href = manifestURL;
      const handleBeforeInstall = (e) => {
        e.preventDefault();
        setDeferredPrompt(e);
      };
      window.addEventListener("beforeinstallprompt", handleBeforeInstall);
      return () => {
        window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
        URL.revokeObjectURL(manifestURL);
      };
    }, []);
    const showErrorToast = (message) => {
      setErrorToast(message);
      setTimeout(() => {
        setErrorToast((prev) => prev === message ? null : prev);
      }, 5200);
    };
    const triggerActionSuccess = (title, subtitle, tone = "emerald") => {
      setActionSuccess({ title, subtitle, tone });
      setTimeout(() => {
        setActionSuccess(null);
      }, 2200);
    };
    const appendAudit = (action, ref, detail) => {
      setAuditLog((prev) => [
        {
          id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          actorRole: activeRole,
          action,
          ref: ref || "-",
          detail
        },
        ...prev
      ]);
    };
    const handleCopyRef = (refId) => {
      if (!refId)
        return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(refId).catch(() => {
        });
      }
      setCopiedRef(refId);
      setTimeout(() => setCopiedRef(null), 1600);
    };
    const handleSecureSignIn = async (e) => {
      e.preventDefault();
      const authApi = window.desktopDB && window.desktopDB.auth;
      if (authApi) {
        let r;
        try {
          r = await authApi.login(authEmail, authPassword);
        } catch (err) {
          r = { ok: false, error: "Sign-in service unavailable. Restart the app." };
        }
        if (r && r.ok) {
          setAuthError("");
          setActiveRole(r.role);
          setIsAuthenticated(true);
          setAuthPassword("");
          setAuthView("login");
          if (r.role !== "OWNER" && activeTab === "settings") setActiveTab("dashboard");
          if (r.needsRecoveryKey) {
            const k = await authApi.regenerateKey({});
            if (k && k.ok) setPendingKey(k.key);
          }
          return;
        }
        setAuthError(r && r.error || "Invalid username or password.");
        return;
      }
      if (legacyDevSignIn()) return;
      setAuthError("Sign-in is only available in the desktop app.");
    };
    const legacyDevSignIn = () => {
      if (!import.meta.env.DEV) return false;
      const emailClean = authEmail.trim().toLowerCase();
      const passClean = authPassword.trim();
      if (emailClean === "owner@loomflow.pk" && passClean === "owner123") {
        setAuthError("");
        setActiveRole("OWNER");
        setIsAuthenticated(true);
        setAuthPassword("");
        return true;
      }
      if (emailClean === "munshi@loomflow.pk" && passClean === "munshi123") {
        setAuthError("");
        setActiveRole("MUNSHI");
        setIsAuthenticated(true);
        if (activeTab === "settings")
          setActiveTab("dashboard");
        setAuthPassword("");
        return true;
      }
      setAuthError(
        lang === "ur" ? "\u063A\u0644\u0637 \u0627\u06CC \u0645\u06CC\u0644 \u06CC\u0627 \u067E\u0627\u0633 \u0648\u0631\u0688\u06D4 \u062F\u0631\u0633\u062A \u0627\u0648\u0646\u0631 \u06CC\u0627 \u0645\u0646\u0634\u06CC \u06A9\u0631\u06CC\u0688\u06CC\u0646\u0634\u0644\u0632 \u062F\u0631\u062C \u06A9\u0631\u06CC\u06BA\u06D4" : "Invalid username or password."
      );
      return true;
    };
    const guardMonthOpen = (dateStr) => {
      const mKey = getMonthKeyFromDate(dateStr);
      if (closedMonths.includes(mKey)) {
        showErrorToast(
          lang === "ur" ? `\u0645\u06C1\u06CC\u0646\u06C1 ${mKey} \u0644\u0627\u06A9 (Closed) \u06C1\u06D2\u06D4 \u0646\u0626\u06CC \u0627\u0646\u0679\u0631\u06CC\u060C \u062A\u0628\u062F\u06CC\u0644\u06CC \u06CC\u0627 \u0648\u0627\u0626\u0688 \u0645\u0645\u06A9\u0646 \u0646\u06C1\u06CC\u06BA\u06D4` : `Month ${mKey} is closed/locked. Entries, edits, and voids are blocked for closed months.`
        );
        return false;
      }
      return true;
    };
    const ledger = (0, import_react3.useMemo)(
      () => computeLoomFlowState({
        skus,
        dyeingBatches,
        customers,
        suppliers,
        transactions,
        expenses,
        settings
      }),
      [skus, dyeingBatches, customers, suppliers, transactions, expenses, settings]
    );
    const silentIntegrityAudit = (0, import_react3.useMemo)(
      () => runLiveIntegrityAudit({ transactions, expenses }, ledger),
      [transactions, expenses, ledger]
    );
    const unifiedLedger = (0, import_react3.useMemo)(() => {
      const categoryNames = {
        labour: t.catLabour,
        electricity: t.catElectricity,
        machine: t.catMachine,
        rent: t.catRent,
        other: t.catOther
      };
      const txMapped = transactions.map((tx) => {
        const totalAmt = roundRs(tx.totalAmount || 0);
        let paymentStatus = "paid";
        let allocatedPaid = 0;
        let settledByList = [];
        if (tx.type === "SALE") {
          allocatedPaid = roundRs(ledger.customerAllocations[tx.id] || 0);
          settledByList = ledger.saleSettledByMap[tx.ref] || [];
          if (allocatedPaid <= 0)
            paymentStatus = "pending";
          else if (allocatedPaid < totalAmt)
            paymentStatus = "partial";
          else
            paymentStatus = "paid";
        } else if (tx.type === "PURCHASE" || tx.type === "DYEING_RECEIVE") {
          allocatedPaid = roundRs(ledger.supplierBillAllocations[tx.id] || 0);
          settledByList = ledger.billSettledByMap[tx.ref] || [];
          if (allocatedPaid <= 0)
            paymentStatus = "pending";
          else if (allocatedPaid < totalAmt)
            paymentStatus = "partial";
          else
            paymentStatus = "paid";
        }
        const isCashIn = tx.type === "RECEIPT";
        const isCashOut = tx.type === "SUPPLIER_PAYMENT";
        return __spreadProps(__spreadValues({}, tx), {
          kind: "tx",
          isCashIn,
          isCashOut,
          paymentStatus,
          allocatedPaid,
          settledByList,
          allocationDetail: ledger.txAllocationNotes[tx.id] || "",
          displayTitle: tx.customerName || tx.partyName || tx.skuName || "Factory Transaction",
          displaySub: `${tx.type}${tx.skuName ? ` \u2022 ${tx.skuName}` : ""}${tx.shade ? ` (${tx.shade})` : ""}${tx.linkedChallanRef ? ` \u2022 Linked: ${tx.linkedChallanRef}` : ""}`
        });
      });
      const expMapped = expenses.map((ex) => ({
        id: `exp-${ex.id}`,
        rawExpenseId: ex.id,
        kind: "expense",
        seq: Number(ex.seq) || 0,
        ref: ex.ref || generateIndustrialRef(ex.seq || 9e3, ex.date),
        type: "EXPENSE",
        isCashIn: false,
        isCashOut: true,
        paymentStatus: "paid",
        allocatedPaid: roundRs(ex.amount || 0),
        settledByList: [],
        allocationDetail: "",
        date: ex.date,
        displayTitle: categoryNames[ex.category] || ex.category,
        displaySub: `EXPENSE \u2022 ${ex.paymentMode}`,
        totalAmount: roundRs(ex.amount || 0),
        notes: ex.notes,
        voided: Boolean(ex.voided),
        voidReason: ex.voidReason,
        createdAt: Number(ex.createdAt) || 0
      }));
      return [...txMapped, ...expMapped].sort(compareBankStatementDesc);
    }, [
      transactions,
      expenses,
      ledger.customerAllocations,
      ledger.supplierBillAllocations,
      ledger.txAllocationNotes,
      ledger.saleSettledByMap,
      ledger.billSettledByMap,
      t
    ]);
    const handleOpeningStock = (form) => {
      if (!guardMonthOpen(form.date))
        return;
      const kg = roundKg(form.qtyKg);
      const cones = roundRs(form.qtyCones);
      const costRate = roundRs(form.costRate);
      if (kg <= 0 || cones <= 0 || costRate <= 0) {
        showErrorToast("Enter valid positive kg, cones, and unit cost rate for Opening Stock.");
        return;
      }
      let skuId = form.skuId;
      let skuName = "";
      if (skuId === "__new__") {
        if (!form.newSkuName.trim()) {
          showErrorToast("Enter new SKU name.");
          return;
        }
        skuName = form.newSkuName.trim();
        skuId = `sku-${Date.now()}`;
        setSkus((prev) => [...prev, { id: skuId, name: skuName }]);
      } else {
        const found = skus.find((s) => s.id === skuId);
        if (!found) {
          showErrorToast("Selected SKU not found.");
          return;
        }
        skuName = found.name;
      }
      const stage = form.stockStage || "raw";
      const shadeLabel = normalizeShade(form.shade, stage);
      const [alloc] = allocateRefs(1, form.date);
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          seq: alloc.seq,
          ref: alloc.ref,
          type: "OPENING_STOCK",
          stockStage: stage,
          shade: shadeLabel,
          date: form.date,
          skuId,
          skuName,
          qtyKg: kg,
          qtyCones: cones,
          costRateAtEntry: costRate,
          totalAmount: 0,
          notes: form.notes || `Opening Stock (${stage} \u2022 ${shadeLabel}) @ ${formatPKR(costRate)}/kg`,
          voided: false,
          createdAt: Date.now()
        },
        ...prev
      ]);
      appendAudit(
        "OPENING_STOCK",
        alloc.ref,
        `${skuName} [${shadeLabel}]: ${kg} kg (${cones} cones) @ ${costRate}/kg`
      );
      setActiveModal(null);
      triggerActionSuccess(
        "Opening Stock Recorded!",
        `${alloc.ref} \u2022 ${skuName} (${shadeLabel}) \u2022 ${kg} kg`,
        "emerald"
      );
    };
    const handleRevalueStockRate = (form) => {
      if (activeRole !== "OWNER") {
        showErrorToast("Only Owner role can revalue stock valuation rates.");
        return;
      }
      if (!revalueTarget)
        return;
      if (!guardMonthOpen(form.date))
        return;
      const newRate = roundRs(form.newRatePerKg);
      if (newRate <= 0) {
        showErrorToast("Enter a valid positive rate per kg.");
        return;
      }
      const { pool, stage } = revalueTarget;
      const [alloc] = allocateRefs(1, form.date);
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          seq: alloc.seq,
          ref: alloc.ref,
          type: "STOCK_RATE_REVALUATION",
          stockStage: stage,
          date: form.date,
          skuId: pool.skuId,
          skuName: pool.skuName,
          shade: pool.shade,
          newRatePerKg: newRate,
          totalAmount: 0,
          notes: form.notes || `Market Rate Revaluation (${stage} \u2022 ${pool.shade}) updated to ${formatPKR(
            newRate
          )}/kg`,
          voided: false,
          createdAt: Date.now()
        },
        ...prev
      ]);
      appendAudit(
        "STOCK_RATE_REVALUATION",
        alloc.ref,
        `${pool.skuName} (${pool.shade}) [${stage}] -> ${formatPKR(newRate)}/kg`
      );
      setRevalueTarget(null);
      setActiveModal(null);
      triggerActionSuccess(
        "Stock Valuation Rate Updated!",
        `${alloc.ref} \u2022 ${pool.skuName} (${pool.shade}) @ ${formatPKR(newRate)}/kg`,
        "amber"
      );
    };
    const handlePurchaseRaw = (form) => {
      if (!guardMonthOpen(form.date))
        return;
      const kg = roundKg(form.qtyKg);
      const cones = roundRs(form.qtyCones);
      const ratePerKg = roundRs(form.ratePerKg);
      const supplierName = (form.supplierName || "").trim();
      const paidNow = roundRs(form.paidNow || 0);
      if (!supplierName) {
        showErrorToast("Supplier name is required.");
        return;
      }
      if (kg <= 0 || cones <= 0 || ratePerKg <= 0) {
        showErrorToast("Weight, cones, and rate/kg must be greater than zero.");
        return;
      }
      const totalAmount = roundRs(kg * ratePerKg);
      if (paidNow < 0 || paidNow > totalAmount) {
        showErrorToast("Paid amount cannot be negative or greater than total purchase bill.");
        return;
      }
      let skuId = form.skuId;
      let skuName = "";
      if (skuId === "__new__") {
        if (!form.newSkuName.trim()) {
          showErrorToast("Enter new SKU name.");
          return;
        }
        skuName = form.newSkuName.trim();
        skuId = `sku-${Date.now()}`;
        setSkus((prev) => [...prev, { id: skuId, name: skuName }]);
      } else {
        const existing = skus.find((s) => s.id === skuId);
        if (!existing) {
          showErrorToast("Selected SKU not found.");
          return;
        }
        skuName = existing.name;
      }
      let supplierId = form.supplierId;
      const matchedSup = suppliers.find(
        (sp) => sp.id === supplierId || sp.name.toLowerCase() === supplierName.toLowerCase()
      );
      if (matchedSup) {
        supplierId = matchedSup.id;
      } else {
        supplierId = `sup-${Date.now()}`;
        setSuppliers((prev) => [
          ...prev,
          {
            id: supplierId,
            name: supplierName,
            contactPerson: "",
            phone: "",
            cityAddress: "",
            openingPayable: 0
          }
        ]);
      }
      const refs = allocateRefs(paidNow > 0 ? 2 : 1, form.date);
      const purchRef = refs[0];
      const nowTs = Date.now();
      const newTxList = [
        {
          id: `tx-${nowTs}`,
          seq: purchRef.seq,
          ref: purchRef.ref,
          type: "PURCHASE",
          date: form.date,
          supplierId,
          partyName: supplierName,
          skuId,
          skuName,
          shade: RAW_SHADE_DEFAULT,
          qtyKg: kg,
          qtyCones: cones,
          rateApplied: ratePerKg,
          totalAmount,
          notes: form.notes || "Raw un-dyed Mota Dhaga purchased from supplier",
          voided: false,
          createdAt: nowTs
        }
      ];
      if (paidNow > 0 && refs[1]) {
        newTxList.unshift({
          id: `tx-pay-${nowTs}`,
          seq: refs[1].seq,
          ref: refs[1].ref,
          type: "SUPPLIER_PAYMENT",
          linkedChallanRef: purchRef.ref,
          date: form.date,
          supplierId,
          partyName: supplierName,
          totalAmount: paidNow,
          paymentMode: form.paymentMode || "Cash",
          notes: `Immediate payment against ${purchRef.ref}`,
          voided: false,
          createdAt: nowTs + 1
        });
      }
      setTransactions((prev) => [...newTxList, ...prev]);
      appendAudit(
        "PURCHASE_RAW",
        purchRef.ref,
        `${supplierName}: ${kg} kg @ ${ratePerKg}/kg = ${totalAmount}`
      );
      setActiveModal(null);
      triggerActionSuccess(
        "Raw Dhaga Purchased (Stage 1)!",
        `${purchRef.ref} \u2022 ${kg} kg (${cones} Cones) \u2022 ${formatPKR(totalAmount)}`,
        "emerald"
      );
    };
    const handleSendToDyeing = (form) => {
      if (!guardMonthOpen(form.dateSent))
        return;
      const rawPool = ledger.derivedStockPools.find((p) => p.poolKey === form.poolKey);
      if (!rawPool) {
        showErrorToast("Selected Raw Yarn pool not found.");
        return;
      }
      const sentKg = roundKg(form.sentKg);
      const sentCones = roundRs(form.sentCones);
      const dyeingRate = roundRs(form.dyeingRatePerKg);
      const vendorName = (form.vendorName || "").trim();
      const targetShade = normalizeShade(form.shade, "dyed");
      if (!vendorName) {
        showErrorToast("Dyeing mill / vendor name is required.");
        return;
      }
      if (sentKg <= 0 || sentCones <= 0 || dyeingRate <= 0) {
        showErrorToast("Enter valid sent kg, cones, and dyeing rate.");
        return;
      }
      if (sentKg > rawPool.rawKg || sentCones > rawPool.rawCones) {
        showErrorToast(
          `Cannot send more than available raw stock (${rawPool.rawKg} kg / ${rawPool.rawCones} cones).`
        );
        return;
      }
      if (!rawPool.avgRawRatePerKg || rawPool.avgRawRatePerKg <= 0) {
        showErrorToast("Raw stock cost rate is missing or zero.");
        return;
      }
      let supplierId = null;
      const matchedSup = suppliers.find((sp) => sp.name.toLowerCase() === vendorName.toLowerCase());
      if (matchedSup) {
        supplierId = matchedSup.id;
      } else {
        supplierId = `sup-${Date.now()}`;
        setSuppliers((prev) => [
          ...prev,
          {
            id: supplierId,
            name: vendorName,
            contactPerson: "",
            phone: "",
            cityAddress: "",
            openingPayable: 0
          }
        ]);
      }
      const [alloc] = allocateRefs(1, form.dateSent);
      const nowTs = Date.now();
      const batchId = `batch-${nowTs}`;
      const rawSnapshot = roundRs(rawPool.avgRawRatePerKg);
      const nextBatches = [
        {
          id: batchId,
          ref: alloc.ref,
          skuId: rawPool.skuId,
          skuName: rawPool.skuName,
          rawShade: rawPool.shade,
          supplierId,
          vendorName,
          shade: targetShade,
          dateSent: form.dateSent,
          sentKg,
          sentCones,
          dyeingRatePerKg: dyeingRate,
          rawCostSnapshot: rawSnapshot,
          expectedReturnDate: form.expectedReturnDate,
          status: "in_process",
          returnedKg: 0,
          returnedCones: 0,
          wastagePct: 0,
          voided: false,
          createdAt: nowTs
        },
        ...dyeingBatches
      ];
      const nextTransactions = [
        {
          id: `tx-${nowTs}`,
          seq: alloc.seq,
          ref: alloc.ref,
          type: "DYEING_SEND",
          date: form.dateSent,
          batchId,
          supplierId,
          partyName: vendorName,
          skuId: rawPool.skuId,
          skuName: rawPool.skuName,
          rawShade: rawPool.shade,
          shade: targetShade,
          qtyKg: sentKg,
          qtyCones: sentCones,
          rateApplied: dyeingRate,
          rawCostSnapshot: rawSnapshot,
          totalAmount: 0,
          notes: `Sent to Dyeing Mill (${vendorName}) \u2022 Target Shade: ${targetShade}`,
          voided: false,
          createdAt: nowTs
        },
        ...transactions
      ];
      const simCheck = computeLoomFlowState({
        skus,
        dyeingBatches: nextBatches,
        customers,
        suppliers,
        transactions: nextTransactions,
        expenses,
        settings
      });
      if (simCheck.negativeStockViolations.length > 0) {
        showErrorToast(
          `Backdate / Stock Guard: Sending ${sentKg} kg on ${form.dateSent} would cause negative stock on ${simCheck.negativeStockViolations[0].skuName}.`
        );
        return;
      }
      setDyeingBatches(nextBatches);
      setTransactions(nextTransactions);
      appendAudit(
        "DYEING_SEND",
        alloc.ref,
        `${sentKg} kg to ${vendorName} -> Shade ${targetShade}`
      );
      setActiveModal(null);
      triggerActionSuccess(
        "Dispatched to Dyeing Mill (Stage 2)!",
        `${alloc.ref} \u2022 ${sentKg} kg sent for ${targetShade}`,
        "purple"
      );
    };
    const handleEditDyeingBatch = (form) => {
      if (!editingBatch)
        return;
      if (!guardMonthOpen(form.dateSent))
        return;
      const rawPool = ledger.derivedStockPools.find(
        (p) => p.skuId === editingBatch.skuId && p.shade.toLowerCase() === normalizeShade(editingBatch.rawShade || RAW_SHADE_DEFAULT, "raw").toLowerCase()
      );
      if (!rawPool) {
        showErrorToast("Raw stock pool not found.");
        return;
      }
      const newSentKg = roundKg(form.sentKg);
      const newSentCones = roundRs(form.sentCones);
      const newRate = roundRs(form.dyeingRatePerKg);
      const deltaKg = roundKg(newSentKg - roundKg(editingBatch.sentKg || 0));
      const deltaCones = newSentCones - roundRs(editingBatch.sentCones || 0);
      if (newSentKg <= 0 || newSentCones <= 0 || newRate <= 0) {
        showErrorToast("Sent kg, cones, and dyeing rate must be positive.");
        return;
      }
      if (deltaKg > rawPool.rawKg || deltaCones > rawPool.rawCones) {
        showErrorToast(
          `Additional quantity exceeds available raw stock (${rawPool.rawKg} kg / ${rawPool.rawCones} cones).`
        );
        return;
      }
      const updatedShade = normalizeShade(form.shade, "dyed");
      setDyeingBatches(
        (prev) => prev.map(
          (b) => b.id === editingBatch.id ? __spreadProps(__spreadValues({}, b), {
            vendorName: form.vendorName,
            shade: updatedShade,
            sentKg: newSentKg,
            sentCones: newSentCones,
            dyeingRatePerKg: newRate,
            dateSent: form.dateSent,
            expectedReturnDate: form.expectedReturnDate
          }) : b
        )
      );
      setTransactions(
        (prev) => prev.map(
          (tx) => tx.batchId === editingBatch.id && tx.type === "DYEING_SEND" ? __spreadProps(__spreadValues({}, tx), {
            partyName: form.vendorName,
            shade: updatedShade,
            date: form.dateSent,
            qtyKg: newSentKg,
            qtyCones: newSentCones,
            rateApplied: newRate,
            notes: `Sent to Dyeing Mill \u2022 Shade: ${updatedShade} (Updated)`
          }) : tx
        )
      );
      appendAudit("DYEING_EDIT", editingBatch.ref, `Updated batch to ${newSentKg} kg @ ${newRate}/kg`);
      setEditingBatch(null);
      setActiveModal(null);
      triggerActionSuccess("Dyeing Batch Updated!", `${editingBatch.ref} \u2022 ${newSentKg} kg`, "purple");
    };
    const handleReceiveDyeing = (form) => {
      if (!selectedBatch)
        return;
      if (!guardMonthOpen(form.returnedDate))
        return;
      const sentKg = roundKg(selectedBatch.sentKg || 0);
      const sentCones = roundRs(selectedBatch.sentCones || 0);
      const returnedKg = roundKg(form.returnedKg);
      const returnedCones = roundRs(form.returnedCones);
      if (returnedKg <= 0 || returnedCones <= 0 || returnedKg > sentKg || returnedCones > sentCones) {
        showErrorToast(
          `Returned kg/cones cannot exceed sent quantity (${sentKg} kg / ${sentCones} cones).`
        );
        return;
      }
      const dyeingRate = roundRs(selectedBatch.dyeingRatePerKg || 0);
      const wastagePct = sentKg > 0 ? Number(((sentKg - returnedKg) / sentKg * 100).toFixed(2)) : 0;
      const billBaseKg = settings.dyeingBillBasis === "returnedKg" ? returnedKg : sentKg;
      const dyeingBillTotal = roundRs(billBaseKg * dyeingRate);
      const [alloc] = allocateRefs(1, form.returnedDate);
      const nowTs = Date.now();
      const targetShade = normalizeShade(selectedBatch.shade, "dyed");
      setDyeingBatches(
        (prev) => prev.map(
          (b) => b.id === selectedBatch.id ? __spreadProps(__spreadValues({}, b), {
            status: "returned",
            returnedKg,
            returnedCones,
            wastagePct,
            returnedDate: form.returnedDate,
            billTotalSnapshot: dyeingBillTotal
          }) : b
        )
      );
      setTransactions((prev) => [
        {
          id: `tx-${nowTs}`,
          seq: alloc.seq,
          ref: alloc.ref,
          type: "DYEING_RECEIVE",
          date: form.returnedDate,
          batchId: selectedBatch.id,
          supplierId: selectedBatch.supplierId || null,
          partyName: selectedBatch.vendorName,
          skuId: selectedBatch.skuId,
          skuName: selectedBatch.skuName,
          shade: targetShade,
          qtyKg: returnedKg,
          qtyCones: returnedCones,
          sentKgSnapshot: sentKg,
          rawCostSnapshot: roundRs(selectedBatch.rawCostSnapshot || 0),
          rateApplied: dyeingRate,
          totalAmount: dyeingBillTotal,
          notes: `Dyed Dhaga arrived (${targetShade} \u2022 ${wastagePct}% wastage, bill basis: ${settings.dyeingBillBasis})`,
          voided: false,
          createdAt: nowTs
        },
        ...prev
      ]);
      appendAudit(
        "DYEING_RECEIVE",
        alloc.ref,
        `Received ${returnedKg} kg (${targetShade}) from ${selectedBatch.vendorName}; bill ${dyeingBillTotal}`
      );
      setSelectedBatch(null);
      setActiveModal(null);
      triggerActionSuccess(
        "Dyed Dhaga Arrived in Factory (Stage 3)!",
        `${alloc.ref} \u2022 ${returnedKg} kg (${targetShade}) \u2022 Bill ${formatPKR(dyeingBillTotal)}`,
        "blue"
      );
    };
    const handleVelvetMachineProcess = (form) => {
      if (!guardMonthOpen(form.date))
        return;
      const existingPool = ledger.derivedStockPools.find((p) => p.poolKey === form.poolKey);
      if (!existingPool) {
        showErrorToast("Selected Yarn / Shade stock pool not found.");
        return;
      }
      const sourceType = form.sourceStockType === "raw" ? "raw" : "dyed";
      const availKg = sourceType === "raw" ? existingPool.rawKg : existingPool.dyedFactoryKg;
      const availCones = sourceType === "raw" ? existingPool.rawCones : existingPool.dyedFactoryCones;
      const sourceCostPerKg = sourceType === "raw" ? existingPool.avgRawRatePerKg : existingPool.avgDyedCostPerKg;
      const inputKg = roundKg(form.inputKg);
      const inputCones = roundRs(form.inputCones);
      const outputKg = roundKg(form.outputKg);
      const outputCones = roundRs(form.outputCones);
      if (inputKg <= 0 || inputCones <= 0 || outputKg <= 0 || outputCones <= 0) {
        showErrorToast("Enter valid positive input and output kg/cones.");
        return;
      }
      if (inputKg > availKg || inputCones > availCones) {
        showErrorToast(`Input exceeds available stock (${availKg} kg / ${availCones} cones).`);
        return;
      }
      if (!sourceCostPerKg || sourceCostPerKg <= 0) {
        showErrorToast("Source stock unit cost is missing or zero.");
        return;
      }
      const outputShade = (form.outputShade || "").trim();
      const coneCost = Math.max(0, roundRs(form.coneCost || 0));
      const wastagePct = inputKg > 0 ? Number(((inputKg - outputKg) / inputKg * 100).toFixed(2)) : 0;
      const batchFinishedCostPerKg = outputKg > 0 ? roundRs(inputKg * sourceCostPerKg / outputKg) : 0;
      const [alloc] = allocateRefs(1, form.date);
      const nowTs = Date.now();
      const nextTransactions = [
        {
          id: `tx-${nowTs}`,
          seq: alloc.seq,
          ref: alloc.ref,
          type: "VELVET_PRODUCTION",
          date: form.date,
          skuId: existingPool.skuId,
          skuName: existingPool.skuName,
          shade: existingPool.shade,
          sourceStockType: sourceType,
          outputShade,
          coneCost,
          machineId: form.machineId,
          inputKg,
          inputCones,
          qtyKg: outputKg,
          qtyCones: outputCones,
          costRateAtProduction: batchFinishedCostPerKg,
          wastagePct,
          totalAmount: 0,
          notes: `Velvet Machine (${sourceType === "raw" ? "Direct Raw Dhaga" : "Dyed Dhaga"} \u2022 ${existingPool.shade})${outputShade ? ` \u2192 ${outputShade}` : ""}: ${outputCones} Cones (${outputKg} kg) \u2022 Wastage: ${wastagePct}%`,
          voided: false,
          createdAt: nowTs
        },
        ...transactions
      ];
      const simCheck = computeLoomFlowState({
        skus,
        dyeingBatches,
        customers,
        suppliers,
        transactions: nextTransactions,
        expenses,
        settings
      });
      if (simCheck.negativeStockViolations.length > 0) {
        showErrorToast(
          `Backdate / Stock Guard: Production on ${form.date} would cause negative stock as of that date.`
        );
        return;
      }
      setTransactions(nextTransactions);
      appendAudit(
        "VELVET_PRODUCTION",
        alloc.ref,
        `${inputKg} kg (${sourceType} \u2022 ${existingPool.shade}) -> ${outputKg} kg finished @ ${batchFinishedCostPerKg}/kg`
      );
      setVelvetPrefill(null);
      setActiveModal(null);
      triggerActionSuccess(
        "Finished Velvet Cones Ready (Stage 4)!",
        `${alloc.ref} \u2022 ${outputCones} Cones (${outputKg} kg \u2022 ${outputShade || existingPool.shade})`,
        "amber"
      );
    };
    const handleCreateSale = (form) => {
      if (!guardMonthOpen(form.date))
        return;
      const customer = ledger.derivedCustomers.find((c) => c.id === form.customerId);
      const finPool = ledger.derivedStockPools.find((p) => p.poolKey === form.poolKey);
      if (!customer || !finPool) {
        showErrorToast("Party or Finished Velvet Shade pool not found.");
        return;
      }
      const qtyKg = roundKg(form.qtyKg);
      const qtyCones = roundRs(form.qtyCones);
      const rateApplied = roundRs(form.rateApplied);
      const paidNow = roundRs(form.paidAmount || 0);
      if (qtyKg <= 0 || qtyCones <= 0 || rateApplied <= 0) {
        showErrorToast("Enter valid sale weight, cones, and rate/kg.");
        return;
      }
      if (qtyKg > finPool.finishedKg || qtyCones > finPool.finishedCones) {
        showErrorToast(
          `Cannot sell more than available finished stock for ${finPool.shade} (${finPool.finishedKg} kg / ${finPool.finishedCones} cones).`
        );
        return;
      }
      if (!finPool.avgFinishedCostPerKg || finPool.avgFinishedCostPerKg <= 0) {
        showErrorToast("Finished stock cost rate is zero or missing.");
        return;
      }
      const totalAmount = roundRs(qtyKg * rateApplied);
      if (paidNow < 0 || paidNow > totalAmount) {
        showErrorToast("Received amount cannot exceed challan total.");
        return;
      }
      const costSnapshot = roundRs(finPool.avgFinishedCostPerKg);
      const refs = allocateRefs(paidNow > 0 ? 2 : 1, form.date);
      const saleRef = refs[0];
      const nowTs = Date.now();
      const nextList = [
        {
          id: `tx-${nowTs}`,
          seq: saleRef.seq,
          ref: saleRef.ref,
          type: "SALE",
          date: form.date,
          customerId: customer.id,
          customerName: customer.businessName,
          skuId: finPool.skuId,
          skuName: finPool.skuName,
          shade: finPool.shade,
          qtyKg,
          qtyCones,
          rateApplied,
          costRateAtSale: costSnapshot,
          totalAmount,
          notes: form.notes || `Party Velvet Cone Dispatch (${finPool.shade})`,
          voided: false,
          createdAt: nowTs
        }
      ];
      if (paidNow > 0 && refs[1]) {
        nextList.unshift({
          id: `tx-rcpt-${nowTs}`,
          seq: refs[1].seq,
          ref: refs[1].ref,
          type: "RECEIPT",
          linkedChallanRef: saleRef.ref,
          date: form.date,
          customerId: customer.id,
          customerName: customer.businessName,
          totalAmount: paidNow,
          paymentMode: "Cash / Immediate",
          notes: `Immediate receipt against ${saleRef.ref}`,
          voided: false,
          createdAt: nowTs + 1
        });
      }
      const simCheck = computeLoomFlowState({
        skus,
        dyeingBatches,
        customers,
        suppliers,
        transactions: [...nextList, ...transactions],
        expenses,
        settings
      });
      if (simCheck.negativeStockViolations.length > 0) {
        showErrorToast(
          `Backdate / Stock Guard: Sale on ${form.date} exceeds finished stock available on that date.`
        );
        return;
      }
      setTransactions((prev) => [...nextList, ...prev]);
      appendAudit(
        "SALE_CREATE",
        saleRef.ref,
        `${customer.businessName}: ${qtyKg} kg (${finPool.shade}) @ ${rateApplied}/kg`
      );
      setActiveModal(null);
      triggerActionSuccess(
        "Party Sale Challan Issued!",
        `${saleRef.ref} \u2022 ${customer.businessName} \u2022 ${formatPKR(totalAmount)}`,
        "emerald"
      );
    };
    const handleRecordPayment = (form) => {
      if (!guardMonthOpen(form.date))
        return;
      const customer = ledger.derivedCustomers.find((c) => c.id === form.customerId);
      if (!customer) {
        showErrorToast("Party not found.");
        return;
      }
      const amount = roundRs(form.amount);
      if (amount <= 0) {
        showErrorToast("Receipt amount must be greater than zero.");
        return;
      }
      const [alloc] = allocateRefs(1, form.date);
      const nowTs = Date.now();
      setTransactions((prev) => [
        {
          id: `tx-${nowTs}`,
          seq: alloc.seq,
          ref: alloc.ref,
          type: "RECEIPT",
          linkedChallanRef: form.linkedChallanRef || void 0,
          date: form.date,
          customerId: customer.id,
          customerName: customer.businessName,
          totalAmount: amount,
          paymentMode: form.paymentMode,
          notes: form.notes || (form.linkedChallanRef ? `Receipt linked to ${form.linkedChallanRef}` : "Party receipt (FIFO adjusted)"),
          voided: false,
          createdAt: nowTs
        },
        ...prev
      ]);
      appendAudit("PARTY_RECEIPT", alloc.ref, `${customer.businessName}: ${formatPKR(amount)}`);
      setActiveModal(null);
      triggerActionSuccess(
        "Party Payment Received!",
        `${alloc.ref} \u2022 ${customer.businessName} \u2022 ${formatPKR(amount)}`,
        "emerald"
      );
    };
    const handleRecordSupplierPayment = (form) => {
      if (!guardMonthOpen(form.date))
        return;
      const sup = ledger.derivedSuppliers.find((s) => s.id === form.supplierId);
      if (!sup) {
        showErrorToast("Select a supplier or dyeing mill.");
        return;
      }
      const amount = roundRs(form.amount);
      if (amount <= 0) {
        showErrorToast("Payment amount must be greater than zero.");
        return;
      }
      const [alloc] = allocateRefs(1, form.date);
      const nowTs = Date.now();
      setTransactions((prev) => [
        {
          id: `tx-${nowTs}`,
          seq: alloc.seq,
          ref: alloc.ref,
          type: "SUPPLIER_PAYMENT",
          linkedChallanRef: form.linkedChallanRef || void 0,
          date: form.date,
          supplierId: sup.id,
          partyName: sup.name,
          totalAmount: amount,
          paymentMode: form.paymentMode,
          notes: form.notes || (form.linkedChallanRef ? `Payment linked to ${form.linkedChallanRef}` : `Supplier/Mill payment to ${sup.name}`),
          voided: false,
          createdAt: nowTs
        },
        ...prev
      ]);
      appendAudit("SUPPLIER_PAYMENT", alloc.ref, `${sup.name}: ${formatPKR(amount)}`);
      setActiveModal(null);
      triggerActionSuccess(
        "Supplier / Mill Payment Recorded!",
        `${alloc.ref} \u2022 ${sup.name} \u2022 ${formatPKR(amount)}`,
        "rose"
      );
    };
    const handleSalesReturn = (form) => {
      if (!guardMonthOpen(form.date))
        return;
      const customer = ledger.derivedCustomers.find((c) => c.id === form.customerId);
      const finPool = ledger.derivedStockPools.find((p) => p.poolKey === form.poolKey);
      if (!customer || !finPool) {
        showErrorToast("Party or Yarn Shade not found.");
        return;
      }
      const qtyKg = roundKg(form.qtyKg);
      const qtyCones = roundRs(form.qtyCones);
      const rateApplied = roundRs(form.rateApplied);
      const costSnapshot = roundRs(form.costRate || finPool.avgFinishedCostPerKg);
      if (qtyKg <= 0 || qtyCones <= 0 || rateApplied <= 0 || costSnapshot <= 0) {
        showErrorToast("Enter valid positive return kg, cones, rate/kg, and cost rate.");
        return;
      }
      const totalAmount = roundRs(qtyKg * rateApplied);
      const [alloc] = allocateRefs(1, form.date);
      const nowTs = Date.now();
      setTransactions((prev) => [
        {
          id: `tx-${nowTs}`,
          seq: alloc.seq,
          ref: alloc.ref,
          type: "SALES_RETURN",
          linkedChallanRef: form.linkedChallanRef || void 0,
          date: form.date,
          customerId: customer.id,
          customerName: customer.businessName,
          skuId: finPool.skuId,
          skuName: finPool.skuName,
          shade: finPool.shade,
          qtyKg,
          qtyCones,
          rateApplied,
          costRateSnapshot: costSnapshot,
          totalAmount,
          notes: form.notes || `Sales return from ${customer.businessName} (${finPool.shade})`,
          voided: false,
          createdAt: nowTs
        },
        ...prev
      ]);
      appendAudit(
        "SALES_RETURN",
        alloc.ref,
        `${customer.businessName}: ${qtyKg} kg (${finPool.shade}) returned`
      );
      setActiveModal(null);
      triggerActionSuccess(
        "Sales Return Recorded!",
        `${alloc.ref} \u2022 ${qtyKg} kg restored \u2022 ${formatPKR(totalAmount)}`,
        "emerald"
      );
    };
    const handleStockAdjustment = (form) => {
      if (!guardMonthOpen(form.date))
        return;
      const targetPool = ledger.derivedStockPools.find((p) => p.poolKey === form.poolKey);
      if (!targetPool) {
        showErrorToast("Selected Yarn / Shade pool not found.");
        return;
      }
      const reason = (form.reason || "").trim();
      if (!reason) {
        showErrorToast("Reason is required for stock adjustment.");
        return;
      }
      const stage = form.stockStage || "finished";
      const deltaKg = roundKg(form.deltaKg);
      const deltaCones = roundRs(form.deltaCones);
      if (deltaKg === 0 || deltaCones === 0) {
        showErrorToast("Enter non-zero kg and cones change.");
        return;
      }
      const currentStageKg = stage === "raw" ? targetPool.rawKg : stage === "dyed" ? targetPool.dyedFactoryKg : targetPool.finishedKg;
      const currentStageCones = stage === "raw" ? targetPool.rawCones : stage === "dyed" ? targetPool.dyedFactoryCones : targetPool.finishedCones;
      const stageRate = stage === "raw" ? targetPool.avgRawRatePerKg : stage === "dyed" ? targetPool.avgDyedCostPerKg : targetPool.avgFinishedCostPerKg;
      if (deltaKg < 0 && (Math.abs(deltaKg) > currentStageKg || Math.abs(deltaCones) > currentStageCones)) {
        showErrorToast(
          `Adjustment reduction exceeds available stock (${currentStageKg} kg / ${currentStageCones} cones).`
        );
        return;
      }
      if (!stageRate || stageRate <= 0) {
        showErrorToast("Stage unit cost is missing.");
        return;
      }
      const lossAmount = deltaKg < 0 ? roundRs(Math.abs(deltaKg) * stageRate) : 0;
      const [alloc] = allocateRefs(1, form.date);
      const nowTs = Date.now();
      setTransactions((prev) => [
        {
          id: `tx-${nowTs}`,
          seq: alloc.seq,
          ref: alloc.ref,
          type: "STOCK_ADJUSTMENT",
          stockStage: stage,
          date: form.date,
          skuId: targetPool.skuId,
          skuName: targetPool.skuName,
          shade: targetPool.shade,
          deltaKg,
          deltaCones,
          qtyKg: Math.abs(deltaKg),
          qtyCones: Math.abs(deltaCones),
          unitCostSnapshot: stageRate,
          lossAmount,
          totalAmount: lossAmount,
          notes: `${reason} (${stage} stage \u2022 ${targetPool.shade})`,
          voided: false,
          createdAt: nowTs
        },
        ...prev
      ]);
      appendAudit(
        "STOCK_ADJUSTMENT",
        alloc.ref,
        `${targetPool.skuName} (${targetPool.shade}) [${stage}]: ${deltaKg} kg (${reason})`
      );
      setActiveModal(null);
      triggerActionSuccess("Stock Adjustment Recorded!", `${alloc.ref} \u2022 ${deltaKg} kg`, "amber");
    };
    const handleAddCustomer = (form) => {
      if (!form.businessName.trim()) {
        showErrorToast("Party name is required.");
        return;
      }
      const opening = roundRs(form.openingBalance || 0);
      setCustomers((prev) => [
        ...prev,
        {
          id: `cust-${Date.now()}`,
          businessName: form.businessName.trim(),
          contactPerson: form.contactPerson.trim(),
          phone: form.phone.trim(),
          cityAddress: form.cityAddress.trim(),
          openingBalance: opening,
          customRates: {}
        }
      ]);
      appendAudit("ADD_PARTY", "-", `Added party ${form.businessName.trim()}`);
      setActiveModal(null);
      triggerActionSuccess("Party Added!", form.businessName, "emerald");
    };
    const handleEditParty = (form) => {
      if (!editingParty)
        return;
      if (!form.businessName.trim()) {
        showErrorToast("Party name is required.");
        return;
      }
      setCustomers(
        (prev) => prev.map(
          (c) => c.id === editingParty.id ? __spreadProps(__spreadValues({}, c), {
            businessName: form.businessName.trim(),
            contactPerson: form.contactPerson.trim(),
            phone: form.phone.trim(),
            cityAddress: form.cityAddress.trim(),
            openingBalance: roundRs(form.openingBalance || 0)
          }) : c
        )
      );
      appendAudit("EDIT_PARTY", "-", `Updated party ${form.businessName.trim()}`);
      setEditingParty(null);
      setActiveModal(null);
      triggerActionSuccess("Party Updated!", form.businessName, "emerald");
    };
    const handleAddSupplier = (form) => {
      if (!form.name.trim()) {
        showErrorToast("Supplier / Mill name is required.");
        return;
      }
      const openingPay = roundRs(form.openingPayable || 0);
      setSuppliers((prev) => [
        ...prev,
        {
          id: `sup-${Date.now()}`,
          name: form.name.trim(),
          contactPerson: form.contactPerson.trim(),
          phone: form.phone.trim(),
          cityAddress: form.cityAddress.trim(),
          openingPayable: openingPay
        }
      ]);
      appendAudit("ADD_SUPPLIER", "-", `Added supplier/mill ${form.name.trim()}`);
      setActiveModal(null);
      triggerActionSuccess("Supplier / Mill Added!", form.name, "emerald");
    };
    const handleEditSupplier = (form) => {
      if (!editingSupplier)
        return;
      if (!form.name.trim()) {
        showErrorToast("Supplier / Mill name is required.");
        return;
      }
      setSuppliers(
        (prev) => prev.map(
          (s) => s.id === editingSupplier.id ? __spreadProps(__spreadValues({}, s), {
            name: form.name.trim(),
            contactPerson: form.contactPerson.trim(),
            phone: form.phone.trim(),
            cityAddress: form.cityAddress.trim(),
            openingPayable: roundRs(form.openingPayable || 0)
          }) : s
        )
      );
      appendAudit("EDIT_SUPPLIER", "-", `Updated supplier/mill ${form.name.trim()}`);
      setEditingSupplier(null);
      setActiveModal(null);
      triggerActionSuccess("Supplier / Mill Updated!", form.name, "emerald");
    };
    const handleSaveCustomRate = (customerId, skuId, ratePerKg, ratePerCone) => {
      const cust = customers.find((c) => c.id === customerId);
      if (!cust)
        return;
      setCustomers(
        (prev) => prev.map(
          (c) => c.id === customerId ? __spreadProps(__spreadValues({}, c), {
            customRates: __spreadProps(__spreadValues({}, c.customRates || {}), {
              [skuId]: { ratePerKg: roundRs(ratePerKg), ratePerCone: roundRs(ratePerCone) }
            })
          }) : c
        )
      );
      triggerActionSuccess(
        "Party Rate Saved!",
        `${cust.businessName} \u2022 ${formatPKR(ratePerKg)}/kg`,
        "emerald"
      );
    };
    const handleAddExpense = (form) => {
      if (!guardMonthOpen(form.date))
        return;
      const amt = roundRs(form.amount);
      if (amt <= 0) {
        showErrorToast("Expense amount must be greater than zero.");
        return;
      }
      const [alloc] = allocateRefs(1, form.date);
      const nowTs = Date.now();
      setExpenses((prev) => [
        {
          id: `exp-${nowTs}`,
          seq: alloc.seq,
          ref: alloc.ref,
          date: form.date,
          category: form.category,
          amount: amt,
          paymentMode: form.paymentMode,
          notes: form.notes,
          voided: false,
          createdAt: nowTs
        },
        ...prev
      ]);
      appendAudit("EXPENSE_CREATE", alloc.ref, `${form.category}: ${formatPKR(amt)}`);
      setActiveModal(null);
      triggerActionSuccess("Factory Expense Recorded!", `${alloc.ref} \u2022 ${formatPKR(amt)}`, "rose");
    };
    const openVoidModal = (entry) => {
      if (activeRole !== "OWNER") {
        showErrorToast("Only Owner role can void transactions. Munshi role is restricted.");
        return;
      }
      if (!guardMonthOpen(entry.date))
        return;
      if (entry.type === "DYEING_SEND" && entry.batchId) {
        const batch = dyeingBatches.find((b) => b.id === entry.batchId);
        if (batch && batch.status === "returned") {
          showErrorToast(
            "Cannot void DYEING_SEND because downstream DYEING_RECEIVE has already occurred. Void the receive entry first."
          );
          return;
        }
      }
      setVoidReason("");
      setVoidTarget(entry);
      setActiveModal("confirmVoid");
    };
    const handleConfirmVoid = (e) => {
      e.preventDefault();
      if (!voidTarget)
        return;
      if (activeRole !== "OWNER") {
        showErrorToast("Only Owner role can void records.");
        return;
      }
      const reason = voidReason.trim();
      if (!reason) {
        showErrorToast("A mandatory void reason is required.");
        return;
      }
      let simTransactions = [...transactions];
      let simExpenses = [...expenses];
      let simBatches = [...dyeingBatches];
      let cascadedRefs = [];
      if (voidTarget.kind === "expense") {
        const targetId = voidTarget.rawExpenseId || voidTarget.id.replace(/^exp-/, "");
        simExpenses = simExpenses.map(
          (ex) => ex.id === targetId ? __spreadProps(__spreadValues({}, ex), { voided: true, voidReason: reason, voidedAt: (/* @__PURE__ */ new Date()).toISOString() }) : ex
        );
      } else {
        const targetRef = voidTarget.ref;
        const shouldCascadePayments = voidTarget.type === "SALE" || voidTarget.type === "PURCHASE";
        simTransactions = simTransactions.map((tx) => {
          if (tx.id === voidTarget.id) {
            return __spreadProps(__spreadValues({}, tx), { voided: true, voidReason: reason, voidedAt: (/* @__PURE__ */ new Date()).toISOString() });
          }
          if (shouldCascadePayments && !tx.voided && tx.linkedChallanRef === targetRef && (tx.type === "RECEIPT" || tx.type === "SUPPLIER_PAYMENT")) {
            cascadedRefs.push(tx.ref);
            return __spreadProps(__spreadValues({}, tx), {
              voided: true,
              voidReason: `Cascaded void with ${targetRef}: ${reason}`,
              voidedAt: (/* @__PURE__ */ new Date()).toISOString()
            });
          }
          return tx;
        });
        if (voidTarget.type === "DYEING_SEND" && voidTarget.batchId) {
          simBatches = simBatches.map(
            (b) => b.id === voidTarget.batchId ? __spreadProps(__spreadValues({}, b), { voided: true, status: "voided" }) : b
          );
        } else if (voidTarget.type === "DYEING_RECEIVE" && voidTarget.batchId) {
          simBatches = simBatches.map(
            (b) => b.id === voidTarget.batchId ? __spreadProps(__spreadValues({}, b), { status: "in_process", returnedKg: 0, returnedCones: 0, wastagePct: 0 }) : b
          );
        }
      }
      const simulatedState = computeLoomFlowState({
        skus,
        dyeingBatches: simBatches,
        customers,
        suppliers,
        transactions: simTransactions,
        expenses: simExpenses,
        settings
      });
      if (simulatedState.negativeStockViolations.length > 0) {
        const v = simulatedState.negativeStockViolations[0];
        showErrorToast(
          `Void Blocked! Voiding ${voidTarget.ref} would push ${v.skuName} stock negative because downstream transactions already consumed that stock.`
        );
        return;
      }
      setTransactions(simTransactions);
      setExpenses(simExpenses);
      setDyeingBatches(simBatches);
      const cascadeNote = cascadedRefs.length > 0 ? ` (Cascaded linked payments: ${cascadedRefs.join(", ")})` : "";
      appendAudit(
        voidTarget.kind === "expense" ? "VOID_EXPENSE" : "VOID_TX",
        voidTarget.ref,
        `${reason}${cascadeNote}`
      );
      const refNo = voidTarget.ref;
      setVoidTarget(null);
      setVoidReason("");
      setActiveModal(null);
      triggerActionSuccess("Record Voided & Reversed!", `${refNo}${cascadeNote}`, "rose");
    };
    const downloadBackupJson = () => {
      try {
        const payload = {
          exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
          app: "LoomFlow Velvet Yarn ERP",
          skus,
          suppliers,
          dyeingBatches,
          customers,
          transactions,
          expenses,
          auditLog,
          closedMonths,
          settings,
          nextSeq
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `loomflow-backup-${formatLocalDate()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        appendAudit("BACKUP_EXPORT", "-", "Downloaded JSON backup");
      } catch (err) {
        showErrorToast("Failed to generate JSON backup.");
      }
    };
    const handleRestoreBackupJson = (file) => {
      if (!file)
        return;
      if (activeRole !== "OWNER") {
        showErrorToast("Only Owner role can restore a full backup.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        var _a2, _b;
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!parsed || !Array.isArray(parsed.skus) || !Array.isArray(parsed.transactions)) {
            showErrorToast("Invalid backup JSON structure.");
            return;
          }
          const restoredSeq = Number(parsed.nextSeq) || 1025;
          setSkus(parsed.skus);
          setSuppliers(parsed.suppliers || []);
          setDyeingBatches(parsed.dyeingBatches || []);
          setCustomers(parsed.customers || []);
          setTransactions(parsed.transactions);
          setExpenses(parsed.expenses || []);
          setAuditLog((prev) => mergeAuditEntries(prev, parsed.auditLog));
          setClosedMonths(parsed.closedMonths || []);
          setSettings(__spreadProps(__spreadValues(__spreadValues({}, DEFAULT_SETTINGS), parsed.settings || {}), {
            standardConeWeight: Number(((_a2 = parsed.settings) == null ? void 0 : _a2.standardConeWeight) || ((_b = parsed.settings) == null ? void 0 : _b.standardConeKg)) || 2
          }));
          setNextSeq(restoredSeq);
          nextSeqRef.current = restoredSeq;
          appendAudit("BACKUP_RESTORE", "-", `Restored backup from ${file.name}`);
          triggerActionSuccess("Backup Restored Successfully!", file.name, "emerald");
        } catch (err) {
          showErrorToast("Could not parse JSON backup file.");
        }
      };
      reader.readAsText(file);
    };
    const handleToggleMonthLock = (mKey) => {
      if (activeRole !== "OWNER") {
        showErrorToast("Only Owner role can lock or reopen months.");
        return;
      }
      const clean = (mKey || "").trim();
      if (!/^\d{4}-\d{2}$/.test(clean)) {
        showErrorToast("Enter valid YYYY-MM month format (e.g., 2026-10).");
        return;
      }
      setClosedMonths((prev) => {
        if (prev.includes(clean)) {
          appendAudit("MONTH_REOPEN", clean, `Reopened month ${clean}`);
          return prev.filter((m) => m !== clean);
        }
        appendAudit("MONTH_LOCK", clean, `Closed month ${clean}`);
        return [...prev, clean].sort();
      });
    };
    const handleProtectedSeedReload = () => {
      if (activeRole !== "OWNER") {
        showErrorToast("Only Owner role can reload sample data.");
        return;
      }
      downloadBackupJson();
      const fresh = buildSeedDataset();
      setSkus(fresh.skus);
      setSuppliers(fresh.suppliers);
      setDyeingBatches(fresh.dyeingBatches);
      setCustomers(fresh.customers);
      setTransactions(fresh.transactions);
      setExpenses(fresh.expenses);
      setAuditLog((prev) => mergeAuditEntries(prev, [
        {
          id: `aud-seed-${Date.now()}`,
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          actorRole: "OWNER",
          action: "SAMPLE_RELOAD",
          ref: "-",
          detail: "Auto-backup downloaded and sample dataset reloaded (audit history kept)"
        }
      ]));
      setClosedMonths(fresh.closedMonths);
      setSettings(fresh.settings);
      setNextSeq(fresh.nextSeq);
      nextSeqRef.current = fresh.nextSeq;
      setActiveModal(null);
      triggerActionSuccess(
        "Backup Downloaded & Sample Data Loaded!",
        "All 4 manufacturing stages & Party ledgers ready",
        "emerald"
      );
    };
    const handleDangerReset = () => {
      if (activeRole !== "OWNER") {
        showErrorToast("Only Owner role can wipe production data.");
        return;
      }
      downloadBackupJson();
      setSkus([]);
      setSuppliers([]);
      setDyeingBatches([]);
      setCustomers([]);
      setTransactions([]);
      setExpenses([]);
      setClosedMonths([]);
      setAuditLog((prev) => mergeAuditEntries(prev, [
        {
          id: `aud-wipe-${Date.now()}`,
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          actorRole: "OWNER",
          action: "DANGER_WIPE",
          ref: "-",
          detail: "Auto-backup downloaded and all records wiped (audit history kept)"
        }
      ]));
      setActiveModal(null);
      triggerActionSuccess(
        "Backup Downloaded & Data Wiped!",
        "Clean slate ready for live factory entries",
        "rose"
      );
    };
    const triggerPWAInstall = () => __async(this, null, function* () {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        yield deferredPrompt.userChoice;
        setDeferredPrompt(null);
      } else {
        setShowInstallModal(true);
      }
    });
    const ownerLogin = accountNames ? accountNames.ownerUsername : "owner@loomflow.pk";
    const munshiLogin = accountNames ? accountNames.munshiUsername : "munshi@loomflow.pk";
    if (!isAuthenticated) {
      return /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          dir: isRTL ? "rtl" : "ltr",
          className: "min-h-screen bg-[#F5F5F7] text-slate-900 flex flex-col justify-between p-4 sm:p-8 font-sans"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "max-w-md w-full mx-auto flex justify-between items-center pt-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-9 h-9 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement(Factory, { className: "w-5 h-5" })), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold tracking-tight text-slate-900" }, t.appName)), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => setLang(lang === "en" ? "ur" : "en"),
            className: "flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200/80 shadow-2xs text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
          },
          /* @__PURE__ */ import_react3.default.createElement(Globe, { className: "w-3.5 h-3.5 text-amber-600" }),
          lang === "en" ? "\u0627\u0631\u062F\u0648" : "English"
        )),
        authView === "forgot" && window.desktopDB ? /* @__PURE__ */ import_react3.default.createElement(ForgotPasswordCard, { onBack: () => { setAuthView("login"); refreshAccountNames(); } }) : /* @__PURE__ */ import_react3.default.createElement("div", { className: "max-w-md w-full mx-auto my-auto bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(15,23,42,0.06)] border border-white" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-5" }, /* @__PURE__ */ import_react3.default.createElement(ShieldCheck, { className: "w-6 h-6" })), /* @__PURE__ */ import_react3.default.createElement("h1", { className: "text-2xl font-bold tracking-tight text-slate-900 mb-1.5" }, t.adminLoginTitle), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-500 leading-relaxed mb-6" }, t.adminLoginSubtitle), authError && /* @__PURE__ */ import_react3.default.createElement("div", { className: "mb-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-start gap-2" }, /* @__PURE__ */ import_react3.default.createElement(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ import_react3.default.createElement("span", null, authError)), /* @__PURE__ */ import_react3.default.createElement("form", { onSubmit: handleSecureSignIn, className: "space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-semibold text-slate-600 mb-1.5" }, t.emailLabel), /* @__PURE__ */ import_react3.default.createElement(
          "input",
          {
            type: "text",
            required: true,
            value: authEmail,
            onChange: (e) => setAuthEmail(e.target.value),
            className: "w-full px-4 py-3 rounded-2xl bg-slate-100/80 border border-transparent focus:bg-white focus:border-slate-900 outline-none text-sm font-semibold transition"
          }
        )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-semibold text-slate-600 mb-1.5" }, t.passwordLabel), /* @__PURE__ */ import_react3.default.createElement(
          PwInput,
          {
            required: true,
            placeholder: "Enter password",
            value: authPassword,
            onChange: (e) => setAuthPassword(e.target.value),
            className: "w-full px-4 py-3 rounded-2xl bg-slate-100/80 border border-transparent focus:bg-white focus:border-slate-900 outline-none text-sm font-semibold transition"
          }
        )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            type: "button",
            onClick: () => {
              setAuthEmail(ownerLogin);
              setAuthError("");
            },
            className: `flex-1 py-2 rounded-xl text-xs font-bold border transition ${authEmail.toLowerCase() === ownerLogin.toLowerCase() ? "bg-slate-900 text-amber-400 border-slate-900" : "bg-slate-50 text-slate-600 border-slate-200"}`
          },
          "Owner Account"
        ), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            type: "button",
            onClick: () => {
              setAuthEmail(munshiLogin);
              setAuthError("");
            },
            className: `flex-1 py-2 rounded-xl text-xs font-bold border transition ${authEmail.toLowerCase() === munshiLogin.toLowerCase() ? "bg-blue-600 text-white border-blue-600" : "bg-slate-50 text-slate-600 border-slate-200"}`
          },
          "Munshi Account"
        )), /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            type: "submit",
            className: "w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-md shadow-slate-900/10 transition active:scale-[0.99]"
          },
          t.signInBtn
        ), window.desktopDB && /* @__PURE__ */ import_react3.default.createElement("button", { type: "button", onClick: () => { setAuthError(""); setAuthView("forgot"); }, className: "w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-900 transition" }, "Forgot Password?"))),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "max-w-md w-full mx-auto text-center pb-2", style: window.desktopDB ? { display: "none" } : void 0 }, /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: triggerPWAInstall,
            className: "inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900 transition"
          },
          /* @__PURE__ */ import_react3.default.createElement(Smartphone, { className: "w-4 h-4" }),
          t.installApp,
          " (Windows / iOS / Android)"
        ))
      );
    }
    const navItems = [
      { id: "dashboard", label: t.navDashboard, icon: LayoutDashboard },
      { id: "inventory", label: t.navInventory, icon: Layers },
      { id: "transactions", label: t.navTransactions, icon: History },
      { id: "expenses", label: t.navExpenses, icon: Receipt },
      { id: "customers", label: t.navCustomers, icon: Users },
      ...activeRole === "OWNER" ? [{ id: "settings", label: t.navSettings, icon: Settings }] : []
    ];
    const categoryLabels = {
      labour: t.catLabour,
      electricity: t.catElectricity,
      machine: t.catMachine,
      rent: t.catRent,
      other: t.catOther
    };
    const activePL = pnlMode === "thisMonth" ? ledger.thisMonthPL : pnlMode === "lastMonth" ? ledger.lastMonthPL : pnlMode === "threeMonths" ? ledger.threeMonthTotal : ledger.computeRangePL(customFrom, customTo);
    const rawPools = ledger.derivedStockPools.filter(
      (p) => p.shade.toLowerCase() === RAW_SHADE_DEFAULT.toLowerCase() || p.rawKg > 0
    );
    const dyedPools = ledger.derivedStockPools.filter(
      (p) => p.dyedFactoryKg > 0 || p.shade.toLowerCase() !== RAW_SHADE_DEFAULT.toLowerCase()
    );
    const finishedPools = ledger.derivedStockPools.filter(
      (p) => p.finishedKg > 0 || p.finishedCones > 0
    );
    const inventoryTransactions = unifiedLedger.filter((tx) => {
      const isInvType = [
        "OPENING_STOCK",
        "PURCHASE",
        "DYEING_SEND",
        "DYEING_RECEIVE",
        "VELVET_PRODUCTION",
        "STOCK_ADJUSTMENT",
        "STOCK_RATE_REVALUATION",
        "SALES_RETURN"
      ].includes(tx.type);
      if (!isInvType)
        return false;
      if (!invBillSearch.trim())
        return true;
      const hay = `${tx.ref || ""} ${tx.partyName || ""} ${tx.skuName || ""} ${tx.shade || ""} ${tx.machineId || ""} ${tx.notes || ""}`.toLowerCase();
      return hay.includes(invBillSearch.toLowerCase());
    });
    const filteredGlobalLedger = unifiedLedger.filter((item) => {
      const matchesSearch = `${item.ref || ""} ${item.displayTitle || ""} ${item.displaySub || ""} ${item.notes || ""} ${item.allocationDetail || ""} ${item.voidReason || ""}`.toLowerCase().includes(globalLedgerSearch.toLowerCase());
      if (!matchesSearch)
        return false;
      if (globalLedgerFilter === "voided")
        return Boolean(item.voided);
      if (globalLedgerFilter === "cashIn")
        return !item.voided && item.type === "RECEIPT";
      if (globalLedgerFilter === "cashOut")
        return !item.voided && (item.type === "SUPPLIER_PAYMENT" || item.type === "EXPENSE");
      if (globalLedgerFilter === "purchase")
        return item.type === "PURCHASE" || item.type === "SUPPLIER_PAYMENT";
      if (globalLedgerFilter === "dyeing")
        return item.type === "DYEING_SEND" || item.type === "DYEING_RECEIVE";
      if (globalLedgerFilter === "velvet")
        return item.type === "VELVET_PRODUCTION" || item.type === "STOCK_ADJUSTMENT" || item.type === "STOCK_RATE_REVALUATION";
      if (globalLedgerFilter === "sale")
        return item.type === "SALE" || item.type === "RECEIPT" || item.type === "SALES_RETURN";
      if (globalLedgerFilter === "expense")
        return item.type === "EXPENSE";
      return true;
    });
    const filteredExpenses = [...expenses].sort(compareBankStatementDesc).filter((ex) => {
      if (!expBillSearch.trim())
        return true;
      const hay = `${ex.ref || ""} ${ex.date || ""} ${categoryLabels[ex.category] || ""} ${ex.paymentMode || ""} ${ex.notes || ""}`.toLowerCase();
      return hay.includes(expBillSearch.toLowerCase());
    });
    return /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        dir: isRTL ? "rtl" : "ltr",
        className: "min-h-screen bg-[#F5F5F7] text-slate-900 flex flex-col md:flex-row font-sans pb-24 md:pb-0"
      },
      /* @__PURE__ */ import_react3.default.createElement("style", null, `
        @keyframes modalPop {
          0% { opacity: 0; transform: scale(0.93) translateY(16px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes overlayFade {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes checkRingPulse {
          0% { transform: scale(0.5); opacity: 0; }
          60% { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-modalPop {
          animation: modalPop 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-overlayFade {
          animation: overlayFade 0.2s ease-out forwards;
        }
        .animate-checkRing {
          animation: checkRingPulse 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .overflow-x-auto {
          cursor: grab;
        }
        .overflow-x-auto.is-dragging-scroll,
        .overflow-x-auto.is-dragging-scroll * {
          cursor: grabbing !important;
          user-select: none !important;
        }
        @media print {
          @page {
            size: auto;
            margin: 12mm;
          }
          html, body, #root {
            height: auto !important;
            overflow: visible !important;
            background: #ffffff !important;
          }
          body * {
            visibility: hidden !important;
          }
          #printable-challan-area,
          #printable-challan-area * {
            visibility: visible !important;
          }
          #printable-challan-area {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 16px !important;
            background: #ffffff !important;
            border: 1px solid #cbd5e1 !important;
            box-shadow: none !important;
            z-index: 999999 !important;
          }
          .no-print-in-challan {
            display: none !important;
          }
        }
      `),
      !silentIntegrityAudit.allPassed && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed top-0 inset-x-0 z-[125] bg-rose-700 text-white px-4 py-3 text-xs font-bold flex flex-wrap items-center justify-between gap-3 shadow-lg" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(ShieldAlert, { className: "w-5 h-5 shrink-0 text-amber-300" }), /* @__PURE__ */ import_react3.default.createElement("span", null, "Ledger Integrity Alert:", " ", silentIntegrityAudit.checks.filter((c) => !c.passed).map((c) => `${c.label} (${c.detail})`).join(" \u2022 "))), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: downloadBackupJson,
          className: "px-3 py-1 rounded-lg bg-white text-rose-800 font-extrabold shrink-0"
        },
        "Download Backup JSON"
      )),
      pendingKey && window.desktopDB && /* @__PURE__ */ import_react3.default.createElement(RecoveryKeyDialog, { keyValue: pendingKey, onClose: () => setPendingKey(null) }),
      storageWarning && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed top-0 inset-x-0 z-[120] bg-rose-700 text-white px-4 py-2.5 text-xs font-bold flex items-center justify-between gap-3 shadow-md" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(ShieldAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_react3.default.createElement("span", null, storageWarning)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: downloadBackupJson,
          className: "px-3 py-1 rounded-lg bg-white text-rose-800 font-extrabold shrink-0"
        },
        "Download JSON Backup"
      )),
      errorToast && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed top-4 inset-x-0 z-[110] flex justify-center px-4 pointer-events-none" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "pointer-events-auto max-w-lg w-full bg-rose-600 text-white rounded-2xl p-4 shadow-xl border border-rose-500 flex items-start justify-between gap-3 animate-modalPop" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-start gap-2.5 text-xs font-bold leading-relaxed" }, /* @__PURE__ */ import_react3.default.createElement(CircleAlert, { className: "w-5 h-5 shrink-0 mt-0.5" }), /* @__PURE__ */ import_react3.default.createElement("span", null, errorToast)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setErrorToast(null),
          className: "p-1 rounded-lg hover:bg-rose-700 shrink-0"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-4 h-4" })
      ))),
      actionSuccess && /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => setActionSuccess(null),
          className: "fixed inset-0 z-[100] bg-slate-950/35 backdrop-blur-sm flex items-center justify-center p-4 animate-overlayFade cursor-pointer"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-8 max-w-md w-full shadow-[0_30px_70px_rgba(15,23,42,0.25)] border border-white text-center animate-checkRing" }, /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg ${actionSuccess.tone === "rose" ? "bg-rose-500 text-white shadow-rose-500/30" : actionSuccess.tone === "purple" ? "bg-purple-600 text-white shadow-purple-600/30" : actionSuccess.tone === "blue" ? "bg-blue-600 text-white shadow-blue-600/30" : actionSuccess.tone === "amber" ? "bg-amber-500 text-slate-950 shadow-amber-500/30" : "bg-emerald-500 text-white shadow-emerald-500/30"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(Check, { className: "w-10 h-10 stroke-[3]" })
        ), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "text-xl font-extrabold text-slate-900 tracking-tight" }, actionSuccess.title), actionSuccess.subtitle && /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm font-semibold text-slate-500 mt-2" }, actionSuccess.subtitle))
      ),
      /* @__PURE__ */ import_react3.default.createElement("aside", { className: "hidden md:flex md:w-72 bg-white/85 backdrop-blur-xl border-e border-slate-200/70 flex-col justify-between p-5 sticky top-0 h-screen shrink-0" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3 px-2 mb-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-10 h-10 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center shadow-sm" }, /* @__PURE__ */ import_react3.default.createElement(Factory, { className: "w-5 h-5" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h1", { className: "font-bold text-base tracking-tight text-slate-900 leading-tight" }, t.appName), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] text-slate-500 font-medium" }, t.appSubtitle))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mb-4 px-3 py-2 rounded-2xl bg-slate-100/90 flex items-center justify-between text-[11px] font-bold" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-500" }, "Active Role:"), /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `px-2.5 py-0.5 rounded-full uppercase ${activeRole === "OWNER" ? "bg-slate-900 text-amber-400" : "bg-blue-100 text-blue-800"}`
        },
        activeRole
      )), /* @__PURE__ */ import_react3.default.createElement("nav", { className: "space-y-1.5" }, navItems.map((item) => {
        const Icon2 = item.icon;
        const isActive = activeTab === item.id;
        return /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            key: item.id,
            onClick: () => setActiveTab(item.id),
            className: `w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${isActive ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(Icon2, { className: `w-4 h-4 ${isActive ? "text-amber-400" : "text-slate-400"}` }),
          /* @__PURE__ */ import_react3.default.createElement("span", null, item.label)
        );
      }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2.5 pt-4 border-t border-slate-200/70" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: triggerPWAInstall,
          className: "w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100/80 text-amber-900 text-xs font-semibold transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(Download, { className: "w-4 h-4 text-amber-600" }), t.installApp),
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[10px] px-2 py-0.5 rounded-full bg-amber-200/70 text-amber-900" }, "PWA")
      ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setLang(lang === "en" ? "ur" : "en"),
          className: "flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200/70 text-xs font-semibold text-slate-700 transition"
        },
        /* @__PURE__ */ import_react3.default.createElement(Globe, { className: "w-3.5 h-3.5 text-slate-600" }),
        lang === "en" ? "\u0627\u0631\u062F\u0648" : "English"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleLogout,
          title: t.signOut,
          className: "p-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 transition"
        },
        /* @__PURE__ */ import_react3.default.createElement(LogOut, { className: "w-4 h-4" })
      )))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex-1 flex flex-col min-w-0" }, /* @__PURE__ */ import_react3.default.createElement("header", { className: "sticky top-0 z-30 bg-[#F5F5F7]/85 backdrop-blur-xl border-b border-slate-200/60 px-4 sm:px-8 py-3.5 flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5 md:hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-9 h-9 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(Factory, { className: "w-4 h-4" })), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h1", { className: "font-bold text-sm text-slate-900 leading-none" }, t.appName), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[10px] text-slate-500" }, activeRole, " \u2022 ", formatLocalDate()))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "hidden md:flex items-center gap-3" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-lg font-bold tracking-tight text-slate-900" }, (_a = navItems.find((n) => n.id === activeTab)) == null ? void 0 : _a.label), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-mono px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600" }, "PKT Date: ", formatLocalDate())), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setLang(lang === "en" ? "ur" : "en"),
          className: "flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200/80 shadow-2xs text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
        },
        /* @__PURE__ */ import_react3.default.createElement(Globe, { className: "w-3.5 h-3.5 text-amber-600" }),
        lang === "en" ? "\u0627\u0631\u062F\u0648" : "English"
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleLogout,
          className: "md:hidden p-2 rounded-full bg-white border border-slate-200/80 text-rose-600 shadow-2xs",
          title: t.signOut
        },
        /* @__PURE__ */ import_react3.default.createElement(LogOut, { className: "w-4 h-4" })
      ))), /* @__PURE__ */ import_react3.default.createElement("main", { className: "flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6" }, activeTab === "dashboard" && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, /* @__PURE__ */ import_react3.default.createElement("section", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center justify-between gap-2 mb-3" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400" }, t.quickActions), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("openingStock"),
          className: "px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-[11px] font-bold text-slate-700 hover:bg-slate-50"
        },
        "+ ",
        t.actOpeningStock
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("stockAdjustment"),
          className: "px-3 py-1.5 rounded-xl bg-white border border-amber-200 text-[11px] font-bold text-amber-900 hover:bg-amber-50"
        },
        t.actStockAdjustment
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("salesReturn"),
          className: "px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-[11px] font-bold text-emerald-800 hover:bg-emerald-50"
        },
        t.actSalesReturn
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("supplierPayment"),
          className: "px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-[11px] font-bold text-rose-800 hover:bg-rose-50"
        },
        t.actSupplierPayment
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 lg:grid-cols-5 gap-3" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("purchase"),
          className: "flex items-center gap-3 p-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/70 shadow-2xs transition text-start group"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition" }, /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-5 h-5" })),
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-slate-800" }, t.actPurchaseRaw)
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("sendDyeing"),
          className: "flex items-center gap-3 p-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/70 shadow-2xs transition text-start group"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition" }, /* @__PURE__ */ import_react3.default.createElement(FlaskConical, { className: "w-5 h-5" })),
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-slate-800" }, t.actSendDyeing)
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => {
            setVelvetPrefill(null);
            setActiveModal("velvetMachine");
          },
          className: "flex items-center gap-3 p-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-blue-200/80 shadow-2xs transition text-start group"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition" }, /* @__PURE__ */ import_react3.default.createElement(Cog, { className: "w-5 h-5" })),
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-blue-900" }, t.actVelvetMachine)
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("newSale"),
          className: "flex items-center gap-3 p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white shadow-sm transition text-start group"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 group-hover:scale-105 transition" }, /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-5 h-5" })),
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold" }, t.actNewSale)
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("newExpense"),
          className: "col-span-2 lg:col-span-1 flex items-center gap-3 p-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/70 shadow-2xs transition text-start group"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition" }, /* @__PURE__ */ import_react3.default.createElement(Receipt, { className: "w-5 h-5" })),
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-slate-800" }, t.actAddExpense)
      ))), /* @__PURE__ */ import_react3.default.createElement("section", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => {
            setActiveTab("inventory");
            setInventorySubTab("raw");
          },
          className: "cursor-pointer bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-3" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-extrabold text-slate-700" }, t.stage1Title), /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(Package, { className: "w-4 h-4" }))),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-2xl font-extrabold tracking-tight text-slate-900" }, formatNum(ledger.rawKg), " ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-slate-400" }, t.kgUnit)),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-2 flex items-center justify-between text-[11px] text-slate-500" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2 py-0.5 rounded-full bg-slate-100 font-bold text-slate-700" }, formatNum(ledger.rawCones), " ", t.conesUnit), /* @__PURE__ */ import_react3.default.createElement("span", null, t.stage1Sub))
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => {
            setActiveTab("inventory");
            setInventorySubTab("dyeing");
          },
          className: "cursor-pointer bg-white rounded-3xl p-5 border border-purple-200/80 shadow-2xs hover:shadow-md transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-3" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-extrabold text-purple-800" }, t.stage2Title), /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(FlaskConical, { className: "w-4 h-4" }))),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-2xl font-extrabold tracking-tight text-slate-900" }, formatNum(ledger.outDyeingKg), " ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-slate-400" }, t.kgUnit)),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-2 flex items-center justify-between text-[11px] text-purple-700" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2 py-0.5 rounded-full bg-purple-50 font-bold" }, formatNum(ledger.outDyeingCones), " ", t.conesUnit), /* @__PURE__ */ import_react3.default.createElement("span", null, t.stage2Sub))
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => {
            setActiveTab("inventory");
            setInventorySubTab("dyed_factory");
          },
          className: "cursor-pointer bg-white rounded-3xl p-5 border border-blue-200/80 shadow-2xs hover:shadow-md transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-3" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-extrabold text-blue-800" }, t.stage3Title), /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(Cog, { className: "w-4 h-4" }))),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-2xl font-extrabold tracking-tight text-slate-900" }, formatNum(ledger.dyedFactoryKg), " ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-slate-400" }, t.kgUnit)),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-2 flex items-center justify-between text-[11px] text-blue-700" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2 py-0.5 rounded-full bg-blue-50 font-bold" }, formatNum(ledger.dyedFactoryCones), " ", t.conesUnit), /* @__PURE__ */ import_react3.default.createElement("span", null, t.stage3Sub))
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => {
            setActiveTab("inventory");
            setInventorySubTab("finished");
          },
          className: "cursor-pointer bg-white rounded-3xl p-5 border border-emerald-200/80 shadow-2xs hover:shadow-md transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-3" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-extrabold text-emerald-800" }, t.stage4Title), /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-4 h-4" }))),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-2xl font-extrabold tracking-tight text-emerald-700" }, formatNum(ledger.finishedKg), " ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-slate-400" }, t.kgUnit)),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-2 flex items-center justify-between text-[11px] text-emerald-700" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2 py-0.5 rounded-full bg-emerald-50 font-bold" }, formatNum(ledger.finishedCones), " ", t.conesUnit), /* @__PURE__ */ import_react3.default.createElement("span", null, t.stage4Sub))
      )), /* @__PURE__ */ import_react3.default.createElement("section", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => {
            setActiveTab("expenses");
            setPnlMode("thisMonth");
          },
          className: "cursor-pointer bg-white rounded-3xl p-5 border border-slate-200/70 shadow-2xs hover:shadow-md transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-slate-500" }, t.kpiThisMonthPL), /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: `w-8 h-8 rounded-xl flex items-center justify-center ${ledger.thisMonthPL.netProfit >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`
          },
          ledger.thisMonthPL.netProfit >= 0 ? /* @__PURE__ */ import_react3.default.createElement(TrendingUp, { className: "w-4 h-4" }) : /* @__PURE__ */ import_react3.default.createElement(TrendingDown, { className: "w-4 h-4" })
        )),
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `text-xl font-bold tracking-tight ${ledger.thisMonthPL.netProfit >= 0 ? "text-emerald-600" : "text-rose-600"}`
          },
          formatPKR(ledger.thisMonthPL.netProfit)
        ),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-1 text-xs text-slate-500" }, t.revenue, ":", " ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-slate-700" }, formatPKR(ledger.thisMonthPL.revenue)))
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => {
            setActiveTab("expenses");
            setPnlMode("threeMonths");
          },
          className: "cursor-pointer bg-white rounded-3xl p-5 border border-slate-200/70 shadow-2xs hover:shadow-md transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-slate-500" }, t.kpiThreeMonthPL), /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: `w-8 h-8 rounded-xl flex items-center justify-center ${ledger.threeMonthTotal.netProfit >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(TrendingUp, { className: "w-4 h-4" })
        )),
        /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            className: `text-xl font-bold tracking-tight ${ledger.threeMonthTotal.netProfit >= 0 ? "text-emerald-600" : "text-rose-600"}`
          },
          formatPKR(ledger.threeMonthTotal.netProfit)
        ),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-1 text-xs text-slate-500" }, t.operatingExpenses, ":", " ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-slate-700" }, formatPKR(ledger.threeMonthTotal.operatingExpenses)))
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => setActiveTab("customers"),
          className: "cursor-pointer bg-slate-900 text-white rounded-3xl p-5 shadow-md hover:bg-slate-800 transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-slate-300" }, t.kpiReceivables), /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-8 h-8 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(Wallet, { className: "w-4 h-4" }))),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-xl font-bold tracking-tight text-amber-400" }, formatPKR(ledger.totalCustomerDues)),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-1 text-xs text-slate-300" }, "Positive Party receivables")
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => setActiveTab("customers"),
          className: "cursor-pointer bg-white rounded-3xl p-5 border border-emerald-200/80 shadow-2xs hover:shadow-md transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-emerald-800" }, t.kpiCustomerAdvances), /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(ArrowDownLeft, { className: "w-4 h-4" }))),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-xl font-bold tracking-tight text-emerald-600" }, formatPKR(ledger.totalCustomerAdvances)),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-1 text-xs text-slate-500" }, "Party credit advances held")
      ), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          onClick: () => setActiveTab("customers"),
          className: "cursor-pointer bg-white rounded-3xl p-5 border border-rose-200/80 shadow-2xs hover:shadow-md transition"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-rose-700" }, t.kpiPayables), /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(Building2, { className: "w-4 h-4" }))),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-xl font-bold tracking-tight text-rose-600" }, formatPKR(ledger.totalPayables)),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-1 text-xs text-slate-500" }, "Suppliers & Dyeing Mills")
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/70 shadow-2xs" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between mb-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900" }, t.recentTransactions), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveTab("transactions"),
          className: "text-xs font-bold text-amber-600 hover:text-amber-700"
        },
        t.navTransactions,
        " \u2192"
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "divide-y divide-slate-100" }, unifiedLedger.slice(0, 6).map((item) => {
        const isReceipt = item.type === "RECEIPT";
        const isCashOut = item.type === "SUPPLIER_PAYMENT" || item.type === "EXPENSE";
        return /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            key: item.id,
            className: `py-3.5 flex items-center justify-between gap-3 ${item.voided ? "opacity-55" : ""}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3 min-w-0" }, /* @__PURE__ */ import_react3.default.createElement(
            "div",
            {
              className: `w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${item.voided ? "bg-slate-200 text-slate-500" : isReceipt ? "bg-emerald-50 text-emerald-600" : isCashOut ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-700"}`
            },
            item.voided ? /* @__PURE__ */ import_react3.default.createElement(Ban, { className: "w-5 h-5" }) : isReceipt ? /* @__PURE__ */ import_react3.default.createElement(ArrowDownLeft, { className: "w-5 h-5 stroke-[2.5]" }) : isCashOut ? /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-5 h-5 stroke-[2.5]" }) : /* @__PURE__ */ import_react3.default.createElement(FileText, { className: "w-5 h-5" })
          ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "min-w-0" }, /* @__PURE__ */ import_react3.default.createElement(
            "p",
            {
              className: `text-sm font-bold text-slate-900 truncate ${item.voided ? "line-through text-slate-500" : ""}`
            },
            item.displayTitle
          ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-2 mt-0.5" }, /* @__PURE__ */ import_react3.default.createElement(
            RefBadge,
            {
              refNo: item.ref,
              copiedRef,
              onCopy: handleCopyRef
            }
          ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-slate-500" }, item.date), item.allocationDetail && /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md" }, item.allocationDetail)))),
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-end shrink-0 space-y-1" }, item.totalAmount > 0 ? /* @__PURE__ */ import_react3.default.createElement(
            "p",
            {
              className: `text-sm font-extrabold ${item.voided ? "line-through text-slate-400" : isReceipt ? "text-emerald-600" : isCashOut ? "text-rose-600" : "text-slate-800"}`
            },
            isReceipt ? `+ ${formatPKR(item.totalAmount)}` : isCashOut ? `- ${formatPKR(item.totalAmount)}` : formatPKR(item.totalAmount)
          ) : /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold text-indigo-600" }, item.qtyKg, " kg"), item.type === "SALE" || item.type === "PURCHASE" || item.type === "DYEING_RECEIVE" ? /* @__PURE__ */ import_react3.default.createElement(
            PaymentStatusBadge,
            {
              status: item.paymentStatus,
              voided: item.voided,
              t
            }
          ) : /* @__PURE__ */ import_react3.default.createElement(EntryFlowBadge, { item, t }))
        );
      }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/70 shadow-2xs flex flex-col justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900 mb-1" }, t.monthBreakdown), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mb-6" }, "Revenue vs Net Profit (PKR)"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-5" }, ledger.threeMonthBreakdown.map((m) => {
        const maxVal = Math.max(
          ...ledger.threeMonthBreakdown.map((x) => x.revenue),
          1
        );
        const revPct = Math.min(100, Math.round(m.revenue / maxVal * 100));
        const profitPct = Math.min(
          100,
          Math.max(0, Math.round(m.netProfit / maxVal * 100))
        );
        return /* @__PURE__ */ import_react3.default.createElement("div", { key: m.label, className: "space-y-1.5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-xs font-semibold" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-700" }, m.label), /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: m.netProfit >= 0 ? "text-emerald-600" : "text-rose-600"
          },
          formatPKR(m.netProfit)
        )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex" }, /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            style: { width: `${revPct}%` },
            className: "bg-slate-800 h-full rounded-full"
          }
        )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "h-2 w-full bg-slate-100 rounded-full overflow-hidden flex" }, /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            style: { width: `${profitPct}%` },
            className: "bg-emerald-500 h-full rounded-full"
          }
        )));
      }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-2.5 h-2.5 rounded-full bg-slate-800" }), " ", t.revenue), /* @__PURE__ */ import_react3.default.createElement("span", { className: "flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500" }), " ", t.netProfit))))), activeTab === "inventory" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-3" }, [
        { id: "raw", title: t.stage1Title, kg: ledger.rawKg, cones: ledger.rawCones },
        {
          id: "dyeing",
          title: t.stage2Title,
          kg: ledger.outDyeingKg,
          cones: ledger.outDyeingCones
        },
        {
          id: "dyed_factory",
          title: t.stage3Title,
          kg: ledger.dyedFactoryKg,
          cones: ledger.dyedFactoryCones
        },
        {
          id: "finished",
          title: t.stage4Title,
          kg: ledger.finishedKg,
          cones: ledger.finishedCones
        }
      ].map((st) => /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          key: st.id,
          onClick: () => setInventorySubTab(st.id),
          className: `p-3.5 rounded-2xl border text-start transition ${inventorySubTab === st.id ? "bg-slate-900 text-white border-slate-900 shadow-sm" : "bg-slate-50 hover:bg-slate-100 text-slate-900 border-slate-200/70"}`
        },
        /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: `text-[11px] font-bold block ${inventorySubTab === st.id ? "text-amber-400" : "text-slate-500"}`
          },
          st.title
        ),
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-lg font-extrabold block mt-0.5" }, formatNum(st.kg), " kg"),
        /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: `text-[11px] ${inventorySubTab === st.id ? "text-slate-300" : "text-slate-500"}`
          },
          formatNum(st.cones),
          " ",
          t.conesUnit
        )
      )))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "inline-flex flex-wrap p-1 rounded-2xl bg-slate-200/80 self-start gap-1" }, [
        { id: "raw", label: t.tabStage1Raw },
        { id: "dyeing", label: t.tabStage2Dyeing },
        { id: "dyed_factory", label: t.tabStage3DyedFactory },
        { id: "finished", label: t.tabStage4Finished }
      ].map((tab) => /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          key: tab.id,
          onClick: () => setInventorySubTab(tab.id),
          className: `px-3.5 py-2 rounded-xl text-xs font-bold transition ${inventorySubTab === tab.id ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
        },
        tab.label
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("openingStock"),
          className: "px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:bg-slate-50"
        },
        "+ ",
        t.actOpeningStock
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("stockAdjustment"),
          className: "px-3.5 py-2.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 hover:bg-amber-100"
        },
        t.actStockAdjustment
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("purchase"),
          className: "px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:bg-slate-50 shadow-2xs flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-4 h-4 text-slate-700" }),
        t.actPurchaseRaw
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("sendDyeing"),
          className: "px-4 py-2.5 rounded-2xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-700 shadow-xs flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(FlaskConical, { className: "w-4 h-4" }),
        t.actSendDyeing
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => {
            setVelvetPrefill(null);
            setActiveModal("velvetMachine");
          },
          className: "px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 shadow-xs flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(Cog, { className: "w-4 h-4 text-amber-400" }),
        t.actVelvetMachine
      ))), inventorySubTab === "raw" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200/70 shadow-2xs overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "w-full text-start border-collapse" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", { className: "border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/60" }, /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[200px] whitespace-nowrap" }, t.skuName), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[140px] whitespace-nowrap" }, t.shadeLabel), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[130px] whitespace-nowrap" }, t.rawQty, " (kg)"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[120px] whitespace-nowrap" }, t.conesUnit), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[140px] whitespace-nowrap" }, t.avgRawRate), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end min-w-[150px] whitespace-nowrap" }, "Raw Valuation"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end min-w-[180px] whitespace-nowrap" }, "Actions"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { className: "divide-y divide-slate-100 text-sm" }, rawPools.map((s) => /* @__PURE__ */ import_react3.default.createElement("tr", { key: s.poolKey, className: "hover:bg-slate-50/70 transition" }, /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 font-bold text-slate-900 min-w-[200px] whitespace-nowrap" }, s.skuName), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 min-w-[140px] whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700" }, s.shade)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 font-extrabold text-slate-800 whitespace-nowrap" }, formatNum(s.rawKg), " kg"), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-slate-600 whitespace-nowrap" }, formatNum(s.rawCones), " cones"), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-slate-600 whitespace-nowrap" }, formatPKR(s.avgRawRatePerKg), " / kg"), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-end font-bold text-slate-900 whitespace-nowrap" }, formatPKR(s.rawCostPool)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-end whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "inline-flex items-center gap-2" }, s.rawKg > 0 && /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            setVelvetPrefill({
              poolKey: s.poolKey,
              sourceStockType: "raw"
            });
            setActiveModal("velvetMachine");
          },
          className: "px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1"
        },
        /* @__PURE__ */ import_react3.default.createElement(Cog, { className: "w-3.5 h-3.5 text-amber-400" }),
        t.useRawOnMachine
      ), activeRole === "OWNER" && s.rawKg > 0 && /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            setRevalueTarget({ pool: s, stage: "raw" });
            setActiveModal("revalueStock");
          },
          className: "px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold inline-flex items-center gap-1",
          title: "Edit Current Rate / Valuation"
        },
        /* @__PURE__ */ import_react3.default.createElement(PenLine, { className: "w-3.5 h-3.5" }),
        "Edit Rate"
      ))))))))), inventorySubTab === "dyeing" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [...dyeingBatches].sort(compareBankStatementDesc).map((batch) => {
        const highWastage = batch.status === "returned" && Number(batch.wastagePct) > Number(settings.dyeingWastageWarnPct);
        return /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            key: batch.id,
            className: `bg-white rounded-3xl p-5 border border-slate-200/70 shadow-2xs flex flex-col justify-between gap-4 ${batch.voided ? "opacity-55" : ""}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-start justify-between gap-2 mb-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
            "span",
            {
              className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${batch.voided ? "bg-slate-200 text-slate-600 line-through" : batch.status === "in_process" ? "bg-purple-50 text-purple-700" : "bg-emerald-50 text-emerald-700"}`
            },
            batch.status === "in_process" ? /* @__PURE__ */ import_react3.default.createElement(Clock, { className: "w-3 h-3" }) : /* @__PURE__ */ import_react3.default.createElement(CircleCheck, { className: "w-3 h-3" }),
            batch.voided ? t.voidBadge : batch.status === "in_process" ? t.inProcess : t.returned
          ), /* @__PURE__ */ import_react3.default.createElement(
            RefBadge,
            {
              refNo: batch.ref,
              copiedRef,
              onCopy: handleCopyRef
            }
          )), /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-bold text-base text-slate-900 mt-2" }, batch.skuName), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, batch.vendorName, " \u2022", " ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded-md" }, batch.shade))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-end text-xs text-slate-500" }, /* @__PURE__ */ import_react3.default.createElement("p", null, t.dateSent, ":", " ", /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-slate-800" }, batch.dateSent)), /* @__PURE__ */ import_react3.default.createElement("p", null, t.dyeingRate, ":", " ", /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-slate-800" }, formatPKR(batch.dyeingRatePerKg))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-3 gap-2 p-3 rounded-2xl bg-slate-50 text-xs" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-400 block" }, t.sentQty), /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-slate-900" }, batch.sentKg, " kg / ", batch.sentCones, "c")), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-400 block" }, t.actualReturned), /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-slate-900" }, batch.status === "returned" ? `${batch.returnedKg} kg / ${batch.returnedCones}c` : `Est: ${batch.expectedReturnDate}`)), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-400 block" }, t.wastage), /* @__PURE__ */ import_react3.default.createElement(
            "strong",
            {
              className: highWastage ? "text-rose-600" : "text-emerald-600"
            },
            batch.status === "returned" ? `${batch.wastagePct}%` : "Pending"
          )))),
          !batch.voided && batch.status === "in_process" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              type: "button",
              onClick: () => {
                setEditingBatch(batch);
                setActiveModal("editDyeing");
              },
              className: "py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition flex items-center justify-center gap-1.5"
            },
            /* @__PURE__ */ import_react3.default.createElement(PenLine, { className: "w-4 h-4" }),
            t.editBatch
          ), /* @__PURE__ */ import_react3.default.createElement(
            "button",
            {
              type: "button",
              onClick: () => {
                setSelectedBatch(batch);
                setActiveModal("receiveDyeing");
              },
              className: "py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
            },
            /* @__PURE__ */ import_react3.default.createElement(Scale, { className: "w-4 h-4" }),
            t.receiveBatch
          ))
        );
      })), inventorySubTab === "dyed_factory" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-blue-200/80 shadow-2xs overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "w-full text-start border-collapse" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", { className: "border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/60" }, /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[200px] whitespace-nowrap" }, t.skuName), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[140px] whitespace-nowrap" }, t.shadeLabel), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[130px] whitespace-nowrap" }, t.dyedFactoryQty, " (kg)"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[120px] whitespace-nowrap" }, t.conesUnit), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[140px] whitespace-nowrap" }, t.avgDyedCost), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end min-w-[180px] whitespace-nowrap" }, "Actions"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { className: "divide-y divide-slate-100 text-sm" }, dyedPools.map((s) => /* @__PURE__ */ import_react3.default.createElement("tr", { key: s.poolKey, className: "hover:bg-slate-50/70 transition" }, /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 font-bold text-slate-900 min-w-[200px] whitespace-nowrap" }, s.skuName), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 min-w-[140px] whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200/70" }, s.shade)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 font-extrabold text-blue-700 whitespace-nowrap" }, formatNum(s.dyedFactoryKg), " kg"), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-slate-600 whitespace-nowrap" }, formatNum(s.dyedFactoryCones), " cones"), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-slate-600 whitespace-nowrap" }, formatPKR(s.avgDyedCostPerKg), " / kg"), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-end whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "inline-flex items-center gap-2" }, s.dyedFactoryKg > 0 && /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => {
            setVelvetPrefill({
              poolKey: s.poolKey,
              sourceStockType: "dyed"
            });
            setActiveModal("velvetMachine");
          },
          className: "px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 inline-flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(Cog, { className: "w-3.5 h-3.5 text-amber-400" }),
        t.convertToVelvet
      ), activeRole === "OWNER" && s.dyedFactoryKg > 0 && /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            setRevalueTarget({ pool: s, stage: "dyed" });
            setActiveModal("revalueStock");
          },
          className: "px-2.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold inline-flex items-center gap-1"
        },
        /* @__PURE__ */ import_react3.default.createElement(PenLine, { className: "w-3.5 h-3.5" }),
        "Edit Rate"
      ))))))))), inventorySubTab === "finished" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-emerald-200/80 shadow-2xs overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "w-full text-start border-collapse" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", { className: "border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/60" }, /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[200px] whitespace-nowrap" }, t.skuName), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[140px] whitespace-nowrap" }, t.shadeLabel), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[130px] whitespace-nowrap" }, t.finishedQty, " (kg)"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[120px] whitespace-nowrap" }, t.conesUnit), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[140px] whitespace-nowrap" }, t.landedCost), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end min-w-[150px] whitespace-nowrap" }, "Ready Valuation"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end min-w-[140px] whitespace-nowrap" }, "Actions"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { className: "divide-y divide-slate-100 text-sm" }, finishedPools.map((s) => /* @__PURE__ */ import_react3.default.createElement("tr", { key: s.poolKey, className: "hover:bg-slate-50/70 transition" }, /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 font-bold text-slate-900 min-w-[200px] whitespace-nowrap" }, s.skuName), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 min-w-[140px] whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200/70" }, s.shade)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 font-extrabold text-emerald-700 whitespace-nowrap" }, formatNum(s.finishedKg), " kg"), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-slate-600 whitespace-nowrap" }, formatNum(s.finishedCones), " cones"), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-slate-600 whitespace-nowrap" }, formatPKR(s.avgFinishedCostPerKg), " / kg"), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-end font-bold text-slate-900 whitespace-nowrap" }, formatPKR(s.finishedCostPool)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-end whitespace-nowrap" }, activeRole === "OWNER" && s.finishedKg > 0 && /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            setRevalueTarget({ pool: s, stage: "finished" });
            setActiveModal("revalueStock");
          },
          className: "px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold inline-flex items-center gap-1"
        },
        /* @__PURE__ */ import_react3.default.createElement(PenLine, { className: "w-3.5 h-3.5" }),
        "Edit Rate"
      )))))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200/70 shadow-2xs overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900" }, t.invHistoryTitle), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-slate-500" }, inventoryTransactions.length, " Records")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative w-full sm:w-72" }, /* @__PURE__ */ import_react3.default.createElement(Search, { className: "w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" }), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          placeholder: "Search LF- bill, supplier, mill, shade...",
          value: invBillSearch,
          onChange: (e) => setInvBillSearch(e.target.value),
          className: "w-full ps-10 pe-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold outline-none focus:bg-white border border-transparent focus:border-slate-300"
        }
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "w-full text-start border-collapse" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", { className: "border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/60" }, /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[120px] whitespace-nowrap" }, "Ref #"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[120px] whitespace-nowrap" }, t.date), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[200px] whitespace-nowrap" }, "Supplier / Mill / Machine"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[210px] whitespace-nowrap" }, "Yarn & Shade"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[280px] whitespace-nowrap" }, "Reason / Details"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[140px] whitespace-nowrap" }, "Type"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end min-w-[140px] whitespace-nowrap" }, t.amount), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end min-w-[110px] whitespace-nowrap" }, "Actions"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { className: "divide-y divide-slate-100 text-sm" }, inventoryTransactions.map((tx) => {
        var _a2;
        const isBillable = tx.type === "PURCHASE" || tx.type === "DYEING_RECEIVE";
        const dueAmt = isBillable ? Math.max(0, roundRs(tx.totalAmount || 0) - roundRs(tx.allocatedPaid || 0)) : 0;
        return /* @__PURE__ */ import_react3.default.createElement(
          "tr",
          {
            key: tx.id,
            className: `hover:bg-slate-50/70 ${tx.voided ? "opacity-50" : ""}`
          },
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
            RefBadge,
            {
              refNo: tx.ref,
              copiedRef,
              onCopy: handleCopyRef
            }
          )),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-slate-500 whitespace-nowrap" }, tx.date),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 font-semibold text-slate-800 min-w-[200px] whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: tx.voided ? "line-through" : "" }, tx.partyName || tx.machineId || tx.type)),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-xs text-slate-600 min-w-[210px] whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-slate-800 block" }, tx.skuName), tx.shade && /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold text-[10px] my-0.5" }, tx.shade), /* @__PURE__ */ import_react3.default.createElement("span", { className: "block" }, tx.type === "STOCK_ADJUSTMENT" ? `${tx.deltaKg > 0 ? "+" : ""}${tx.deltaKg} kg (${tx.deltaCones} cones)` : tx.type === "STOCK_RATE_REVALUATION" ? `New Rate: ${formatPKR(tx.newRatePerKg)}/kg` : `${tx.qtyKg} kg (${tx.qtyCones} cones)`, " ", tx.rateApplied ? `@ ${formatPKR(tx.rateApplied)}/kg` : "")),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-xs text-slate-600 min-w-[260px] max-w-md whitespace-normal break-words leading-relaxed" }, tx.notes || "\u2014", !tx.voided && isBillable && ((_a2 = tx.settledByList) == null ? void 0 : _a2.length) > 0 && /* @__PURE__ */ import_react3.default.createElement("span", { className: "block mt-1 text-[11px] font-bold text-emerald-700" }, "Settled by:", " ", tx.settledByList.map((s) => `${s.ref} (${formatPKR(s.amount)})`).join(", "))),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col gap-1 items-start" }, /* @__PURE__ */ import_react3.default.createElement(EntryFlowBadge, { item: tx, t }), !tx.voided && isBillable && /* @__PURE__ */ import_react3.default.createElement(
            PaymentStatusBadge,
            {
              status: tx.paymentStatus,
              voided: tx.voided,
              t
            }
          ))),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end font-extrabold whitespace-nowrap" }, tx.totalAmount > 0 ? /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement(
            "span",
            {
              className: tx.voided ? "line-through text-slate-400" : "text-slate-800"
            },
            formatPKR(tx.totalAmount)
          ), !tx.voided && isBillable && dueAmt > 0 && /* @__PURE__ */ import_react3.default.createElement("span", { className: "block text-[10px] font-bold text-amber-700" }, "Paid: ", formatPKR(tx.allocatedPaid), " \u2022 Due: ", formatPKR(dueAmt))) : /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-400 text-xs" }, "Internal")),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
            RowActionsMenu,
            {
              actions: [
                isBillable ? {
                  label: t.viewChallan,
                  icon: Printer,
                  onClick: () => {
                    setSelectedChallan(tx);
                    setActiveModal("viewChallan");
                  }
                } : null,
                !tx.voided && activeRole === "OWNER" ? {
                  label: t.voidBtn,
                  icon: Ban,
                  danger: true,
                  onClick: () => openVoidModal(tx)
                } : null
              ]
            }
          ))
        );
      })))))), activeTab === "transactions" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-5 border border-emerald-200/80 shadow-2xs flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-wider text-emerald-700 block" }, t.filterCashIn), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-2xl font-extrabold text-emerald-600 mt-1 block" }, "+ ", formatPKR(ledger.totalCashIn)), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] text-slate-500 mt-0.5 block" }, "Actual Party receipt transactions (RECEIPT) only")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(ArrowDownLeft, { className: "w-6 h-6 stroke-[2.5]" }))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-5 border border-rose-200/80 shadow-2xs flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-wider text-rose-700 block" }, t.filterCashOut), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-2xl font-extrabold text-rose-600 mt-1 block" }, "- ", formatPKR(ledger.totalCashOut)), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] text-slate-500 mt-0.5 block" }, "Actual supplier/mill payments & operating expenses only")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-6 h-6 stroke-[2.5]" })))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col lg:flex-row lg:items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-1.5" }, [
        { id: "all", label: t.filterAll },
        { id: "cashIn", label: t.filterCashIn },
        { id: "cashOut", label: t.filterCashOut },
        { id: "purchase", label: t.filterPurchases },
        { id: "dyeing", label: t.filterDyeing },
        { id: "velvet", label: t.filterVelvet },
        { id: "sale", label: t.filterSales },
        { id: "expense", label: t.filterExpenses },
        { id: "voided", label: t.filterVoided }
      ].map((pill) => /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          key: pill.id,
          onClick: () => setGlobalLedgerFilter(pill.id),
          className: `px-3.5 py-2 rounded-2xl text-xs font-bold transition ${globalLedgerFilter === pill.id ? "bg-slate-900 text-white shadow-xs" : "bg-white border border-slate-200/80 text-slate-600 hover:bg-slate-50"}`
        },
        pill.label
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative w-full lg:w-80" }, /* @__PURE__ */ import_react3.default.createElement(Search, { className: "w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" }), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          placeholder: "Global Bill / LF- Ref, Party, Mill or Reason...",
          value: globalLedgerSearch,
          onChange: (e) => setGlobalLedgerSearch(e.target.value),
          className: "w-full ps-10 pe-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-semibold outline-none focus:border-slate-900"
        }
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200/70 shadow-2xs overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-6 py-4 border-b border-slate-100" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900" }, t.allTxTitle), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, t.allTxSub)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "w-full text-start border-collapse" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", { className: "border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/60" }, /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, "Entry / Cash Flow"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, "Ref # & Date"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, "Party / Mill / Account"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[280px]" }, "Reason, Notes & Challan Allocation"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, t.amount), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, "Actions"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { className: "divide-y divide-slate-100 text-sm" }, filteredGlobalLedger.map((item) => {
        var _a2;
        const isCashIn = item.type === "RECEIPT";
        const isCashOut = item.type === "SUPPLIER_PAYMENT" || item.type === "EXPENSE";
        const isBillOrSale = item.type === "SALE" || item.type === "PURCHASE" || item.type === "DYEING_RECEIVE";
        const isPrintable = [
          "SALE",
          "RECEIPT",
          "PURCHASE",
          "DYEING_RECEIVE",
          "SUPPLIER_PAYMENT",
          "SALES_RETURN"
        ].includes(item.type);
        return /* @__PURE__ */ import_react3.default.createElement(
          "tr",
          {
            key: item.id,
            className: `hover:bg-slate-50/70 transition ${item.voided ? "opacity-55 bg-slate-50/40" : ""}`
          },
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col gap-1 items-start" }, /* @__PURE__ */ import_react3.default.createElement(EntryFlowBadge, { item, t }), !item.voided && isBillOrSale && /* @__PURE__ */ import_react3.default.createElement(
            PaymentStatusBadge,
            {
              status: item.paymentStatus,
              voided: item.voided,
              t
            }
          ))),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
            RefBadge,
            {
              refNo: item.ref,
              copiedRef,
              onCopy: handleCopyRef
            }
          ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-slate-400 block mt-1" }, item.date)),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5" }, /* @__PURE__ */ import_react3.default.createElement(
            "p",
            {
              className: `font-bold text-slate-900 ${item.voided ? "line-through text-slate-500" : ""}`
            },
            item.displayTitle
          ), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, item.displaySub), item.voided && item.voidReason && /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] font-semibold text-rose-600 mt-0.5" }, "Void Reason: ", item.voidReason)),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-xs text-slate-600 min-w-[280px] max-w-md whitespace-normal break-words leading-relaxed" }, item.qtyKg ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-slate-800 block" }, item.qtyKg, " kg (", item.qtyCones, " cones)", " ", item.rateApplied ? `@ ${formatPKR(item.rateApplied)}/kg` : "") : null, item.notes && /* @__PURE__ */ import_react3.default.createElement("span", { className: "block text-slate-600" }, item.notes), !item.voided && item.allocationDetail && /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-block mt-1 px-2.5 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200/80 text-[11px] font-bold text-emerald-800" }, item.allocationDetail), !item.voided && isBillOrSale && ((_a2 = item.settledByList) == null ? void 0 : _a2.length) > 0 && /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-block mt-1 px-2.5 py-0.5 rounded-lg bg-blue-50 border border-blue-200/80 text-[11px] font-bold text-blue-800" }, "Settled via:", " ", item.settledByList.map((s) => `${s.ref} (${formatPKR(s.amount)})`).join(", "))),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-end whitespace-nowrap" }, item.totalAmount > 0 ? /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-0.5" }, /* @__PURE__ */ import_react3.default.createElement(
            "span",
            {
              className: `text-base font-extrabold inline-flex items-center gap-1 ${item.voided ? "line-through text-slate-400" : isCashIn ? "text-emerald-600" : isCashOut ? "text-rose-600" : "text-slate-900"}`
            },
            !item.voided && isCashIn ? /* @__PURE__ */ import_react3.default.createElement(ArrowDownLeft, { className: "w-4 h-4 stroke-[2.5]" }) : !item.voided && isCashOut ? /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-4 h-4 stroke-[2.5]" }) : null,
            isCashIn ? "+ " : isCashOut ? "- " : "",
            formatPKR(item.totalAmount)
          ), !item.voided && isBillOrSale && item.allocatedPaid < item.totalAmount && /* @__PURE__ */ import_react3.default.createElement("span", { className: "block text-[11px] font-bold text-amber-700" }, "Paid: ", formatPKR(item.allocatedPaid), " \u2022 Due:", " ", formatPKR(item.totalAmount - item.allocatedPaid))) : /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-indigo-600" }, "Stock Entry")),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-4 px-5 text-end whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
            RowActionsMenu,
            {
              actions: [
                isPrintable ? {
                  label: t.viewChallan,
                  icon: Printer,
                  onClick: () => {
                    setSelectedChallan(item);
                    setActiveModal("viewChallan");
                  }
                } : null,
                !item.voided && activeRole === "OWNER" ? {
                  label: t.voidBtn,
                  icon: Ban,
                  danger: true,
                  onClick: () => openVoidModal(item)
                } : null
              ]
            }
          ))
        );
      }), filteredGlobalLedger.length === 0 && /* @__PURE__ */ import_react3.default.createElement("tr", null, /* @__PURE__ */ import_react3.default.createElement("td", { colSpan: "6", className: "py-10 text-center text-slate-400 text-sm" }, t.noRecords))))))), activeTab === "expenses" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "inline-flex p-1 rounded-2xl bg-slate-200/80" }, [
        { id: "thisMonth", label: t.thisMonth },
        { id: "lastMonth", label: t.lastMonth },
        { id: "threeMonths", label: t.threeMonths },
        { id: "custom", label: t.customRange }
      ].map((mode) => /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          key: mode.id,
          onClick: () => setPnlMode(mode.id),
          className: `px-3.5 py-2 rounded-xl text-xs font-semibold transition ${pnlMode === mode.id ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
        },
        mode.label
      ))), pnlMode === "custom" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2 bg-white px-3 py-1.5 rounded-2xl border border-slate-200 text-xs" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-400" }, t.fromDate, ":"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: customFrom,
          onChange: (e) => setCustomFrom(e.target.value),
          className: "outline-none font-semibold"
        }
      ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-400" }, t.toDate, ":"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: customTo,
          onChange: (e) => setCustomTo(e.target.value),
          className: "outline-none font-semibold"
        }
      ))), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("newExpense"),
          className: "px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 shadow-xs flex items-center gap-2 self-start lg:self-auto"
        },
        /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-4 h-4 text-amber-400" }),
        t.actAddExpense
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/70 shadow-2xs space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-lg text-slate-900" }, t.pnlEngineTitle), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, pnlMode === "thisMonth" ? `${getMonthBounds(0).label} (Current Month)` : pnlMode === "lastMonth" ? getMonthBounds(1).label : pnlMode === "threeMonths" ? "Consolidated 3-Month Period" : `${customFrom} \u2192 ${customTo}`)), /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `px-3.5 py-1.5 rounded-full text-xs font-bold ${activePL.netProfit >= 0 ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`
        },
        activePL.netProfit >= 0 ? "PROFIT" : "LOSS"
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-3 text-sm" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between py-1.5" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-600" }, t.revenue), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold text-emerald-600" }, "+ ", formatPKR(activePL.revenue))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between py-1.5" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-600" }, t.cogs), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-rose-600" }, "- ", formatPKR(activePL.cogs))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between py-1.5" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-600" }, t.lossAndAdjustments), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-amber-700" }, "- ", formatPKR(activePL.lossAndAdjustments))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between py-2.5 px-3.5 rounded-2xl bg-slate-50 font-bold" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-800" }, t.grossProfit), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-900" }, formatPKR(activePL.grossProfit))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "pt-2 space-y-2 border-t border-slate-100" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs font-bold uppercase tracking-wider text-slate-400" }, t.operatingExpenses), Object.entries(activePL.expByCategory).map(([catKey, val]) => /* @__PURE__ */ import_react3.default.createElement("div", { key: catKey, className: "flex justify-between text-xs text-slate-600 ps-2" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u2022 ", categoryLabels[catKey]), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-slate-800" }, formatPKR(val)))), (activePL.coneCost || 0) > 0 && /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-xs text-slate-600 ps-2" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "\u2022 Velvet Cone Cost"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-slate-800" }, formatPKR(activePL.coneCost))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between py-1.5 text-sm font-semibold text-rose-600" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Total ", t.operatingExpenses), /* @__PURE__ */ import_react3.default.createElement("span", null, "- ", formatPKR(activePL.operatingExpenses)))), /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          className: `flex justify-between items-center p-4 rounded-2xl text-base font-bold ${activePL.netProfit >= 0 ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"}`
        },
        /* @__PURE__ */ import_react3.default.createElement("span", null, t.netProfit),
        /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xl" }, formatPKR(activePL.netProfit))
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-6 border border-slate-200/70 shadow-2xs" }, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-bold text-base text-slate-900 mb-4" }, t.monthBreakdown), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-3" }, ledger.threeMonthBreakdown.map((m) => /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          key: m.label,
          className: "p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold text-sm text-slate-900" }, m.label), /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: `text-xs font-bold px-2.5 py-0.5 rounded-full ${m.netProfit >= 0 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`
          },
          formatPKR(m.netProfit)
        )),
        /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-xs text-slate-500" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Sales: ", formatPKR(m.revenue)), /* @__PURE__ */ import_react3.default.createElement("span", null, "Exp: ", formatPKR(m.operatingExpenses)))
      ))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200/70 shadow-2xs overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900" }, t.expenseLedger), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-slate-500" }, filteredExpenses.length, " Entries")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative w-full sm:w-72" }, /* @__PURE__ */ import_react3.default.createElement(Search, { className: "w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" }), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          placeholder: "Search LF- ref, category, mode or note...",
          value: expBillSearch,
          onChange: (e) => setExpBillSearch(e.target.value),
          className: "w-full ps-10 pe-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold outline-none focus:bg-white border border-transparent focus:border-slate-300"
        }
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "w-full text-start border-collapse" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", { className: "border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/60" }, /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, "Ref #"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, t.date), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, "Category"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, t.paymentMode), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[260px]" }, "Reason / Notes"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, t.amount), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, "Actions"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { className: "divide-y divide-slate-100 text-sm" }, filteredExpenses.map((ex) => /* @__PURE__ */ import_react3.default.createElement(
        "tr",
        {
          key: ex.id,
          className: `hover:bg-slate-50/70 ${ex.voided ? "opacity-50" : ""}`
        },
        /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
          RefBadge,
          {
            refNo: ex.ref,
            copiedRef,
            onCopy: handleCopyRef
          }
        )),
        /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-slate-600 whitespace-nowrap" }, ex.date),
        /* @__PURE__ */ import_react3.default.createElement(
          "td",
          {
            className: `py-3.5 px-5 font-semibold text-slate-900 ${ex.voided ? "line-through" : ""}`
          },
          categoryLabels[ex.category] || ex.category
        ),
        /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-xs text-slate-500" }, ex.paymentMode),
        /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-slate-600 min-w-[260px] max-w-md whitespace-normal break-words leading-relaxed" }, ex.notes),
        /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end font-bold text-rose-600 whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: ex.voided ? "line-through text-slate-400" : "" }, "- ", formatPKR(ex.amount))),
        /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
          RowActionsMenu,
          {
            actions: [
              !ex.voided && activeRole === "OWNER" ? {
                label: t.voidBtn,
                icon: Ban,
                danger: true,
                onClick: () => openVoidModal({
                  id: `exp-${ex.id}`,
                  rawExpenseId: ex.id,
                  kind: "expense",
                  ref: ex.ref,
                  date: ex.date
                })
              } : null
            ]
          }
        ))
      ))))))), activeTab === "customers" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-col xl:flex-row xl:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative flex-1 w-full max-w-none xl:max-w-md" }, /* @__PURE__ */ import_react3.default.createElement(Search, { className: "w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" }), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          placeholder: "Search Party, weaving mill, contact or city...",
          value: customerSearch,
          onChange: (e) => setCustomerSearch(e.target.value),
          className: "w-full ps-10 pe-4 py-2.5 rounded-2xl bg-white border border-slate-200/80 text-sm outline-none focus:border-slate-900"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("newSale"),
          className: "px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-4 h-4 text-amber-400" }),
        t.actNewSale
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("newCustomer"),
          className: "px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-4 h-4 text-slate-700" }),
        t.addCustomer
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("addSupplier"),
          className: "px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(Plus, { className: "w-4 h-4 text-slate-700" }),
        t.addSupplier
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("recordPayment"),
          className: "px-4 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(ArrowDownLeft, { className: "w-4 h-4" }),
        t.recordPayment
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("supplierPayment"),
          className: "px-4 py-2.5 rounded-2xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(ArrowUpRight, { className: "w-4 h-4" }),
        t.actSupplierPayment
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" }, ledger.derivedCustomers.filter(
        (c) => `${c.businessName} ${c.contactPerson} ${c.cityAddress}`.toLowerCase().includes(customerSearch.toLowerCase())
      ).map((cust) => /* @__PURE__ */ import_react3.default.createElement(
        "div",
        {
          key: cust.id,
          className: "bg-white rounded-3xl p-5 border border-slate-200/70 shadow-2xs flex flex-col justify-between gap-4"
        },
        /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-start justify-between gap-2 mb-2" }, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-bold text-base text-slate-900" }, cust.businessName), /* @__PURE__ */ import_react3.default.createElement(
          RowActionsMenu,
          {
            actions: [
              {
                label: "View Ledger & Rates",
                icon: Eye,
                onClick: () => {
                  setSelectedCustomer(cust);
                  setActiveModal("customerDetail");
                }
              },
              {
                label: "Edit Party Profile",
                icon: PenLine,
                onClick: () => {
                  setEditingParty(cust);
                  setActiveModal("editParty");
                }
              }
            ]
          }
        )), /* @__PURE__ */ import_react3.default.createElement(
          "span",
          {
            className: `inline-block mb-2 px-2.5 py-1 rounded-full text-[11px] font-bold ${cust.currentBalance < 0 ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`
          },
          formatCustomerBalanceText(cust.currentBalance, isRTL)
        ), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 font-medium" }, cust.contactPerson, " \u2022 ", cust.phone), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-400 mt-0.5" }, cust.cityAddress)),
        /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            onClick: () => {
              setSelectedCustomer(cust);
              setActiveModal("customerDetail");
            },
            className: "w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 text-slate-900 text-xs font-semibold transition flex items-center justify-center gap-1.5"
          },
          /* @__PURE__ */ import_react3.default.createElement(FileText, { className: "w-3.5 h-3.5" }),
          t.customRates,
          " & ",
          t.ledgerHistory
        )
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200/70 shadow-2xs overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-6 py-4 border-b border-slate-100 flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900" }, t.supplierLedgerTitle), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold text-rose-600" }, "Total Payable: ", formatPKR(ledger.totalPayables))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "w-full text-start border-collapse" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", { className: "border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/60" }, /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, "Supplier / Dyeing Mill"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, "Opening"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, "Total Bills"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, "Paid Out"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, "Net Payable"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, "Actions"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { className: "divide-y divide-slate-100 text-sm" }, ledger.derivedSuppliers.map((sup) => /* @__PURE__ */ import_react3.default.createElement("tr", { key: sup.id, className: "hover:bg-slate-50/70" }, /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 font-bold text-slate-900" }, sup.name, sup.cityAddress && /* @__PURE__ */ import_react3.default.createElement("span", { className: "block text-[11px] font-normal text-slate-400" }, sup.cityAddress)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end text-slate-600" }, formatPKR(sup.openingPayable)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end text-slate-700" }, formatPKR(sup.totalBilled)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end text-emerald-700" }, formatPKR(sup.totalPaid)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end font-extrabold text-rose-600" }, formatPKR(sup.payableBalance)), /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
        RowActionsMenu,
        {
          actions: [
            {
              label: "Edit Supplier / Mill",
              icon: PenLine,
              onClick: () => {
                setEditingSupplier(sup);
                setActiveModal("editSupplier");
              }
            }
          ]
        }
      )))))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl border border-slate-200/70 shadow-2xs overflow-hidden" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900" }, t.ledgerHistory), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, "Includes Party Challans, Receipts, Supplier Purchases & Dyeing Mill Bills")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "relative w-full sm:w-80" }, /* @__PURE__ */ import_react3.default.createElement(Search, { className: "w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5" }), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          placeholder: "Search LF- bill, Party, Mill or Yarn...",
          value: txSearch,
          onChange: (e) => setTxSearch(e.target.value),
          className: "w-full ps-10 pe-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold outline-none focus:bg-white border border-transparent focus:border-slate-300"
        }
      ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react3.default.createElement("table", { className: "w-full text-start border-collapse" }, /* @__PURE__ */ import_react3.default.createElement("thead", null, /* @__PURE__ */ import_react3.default.createElement("tr", { className: "border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/60" }, /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, "Ref #"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, t.date), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start min-w-[260px]" }, "Party / Supplier / Details"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-start" }, "Status"), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, t.amount), /* @__PURE__ */ import_react3.default.createElement("th", { className: "py-3.5 px-5 text-end" }, "Actions"))), /* @__PURE__ */ import_react3.default.createElement("tbody", { className: "divide-y divide-slate-100 text-sm" }, [...transactions].filter(
        (tx) => [
          "SALE",
          "RECEIPT",
          "SALES_RETURN",
          "PURCHASE",
          "DYEING_RECEIVE",
          "SUPPLIER_PAYMENT"
        ].includes(tx.type)
      ).sort(compareBankStatementDesc).filter(
        (tx) => `${tx.ref} ${tx.customerName || ""} ${tx.partyName || ""} ${tx.skuName || ""} ${tx.shade || ""} ${tx.notes || ""}`.toLowerCase().includes(txSearch.toLowerCase())
      ).map((tx) => {
        const totalAmt = roundRs(tx.totalAmount || 0);
        const isSale = tx.type === "SALE";
        const isSupBill = tx.type === "PURCHASE" || tx.type === "DYEING_RECEIVE";
        const allocatedPaid = isSale ? roundRs(ledger.customerAllocations[tx.id] || 0) : isSupBill ? roundRs(ledger.supplierBillAllocations[tx.id] || 0) : totalAmt;
        const status = !isSale && !isSupBill ? "paid" : allocatedPaid <= 0 ? "pending" : allocatedPaid < totalAmt ? "partial" : "paid";
        const isPending = !tx.voided && (status === "pending" || status === "partial");
        const allocNote = ledger.txAllocationNotes[tx.id] || "";
        const settledBy = isSale ? ledger.saleSettledByMap[tx.ref] || [] : isSupBill ? ledger.billSettledByMap[tx.ref] || [] : [];
        return /* @__PURE__ */ import_react3.default.createElement(
          "tr",
          {
            key: tx.id,
            className: `hover:bg-slate-50/70 ${tx.voided ? "opacity-50" : ""}`
          },
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
            RefBadge,
            {
              refNo: tx.ref,
              copiedRef,
              onCopy: handleCopyRef
            }
          )),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-slate-500 whitespace-nowrap" }, tx.date),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 min-w-[260px] max-w-md whitespace-normal break-words" }, /* @__PURE__ */ import_react3.default.createElement(
            "p",
            {
              className: `font-semibold text-slate-900 ${tx.voided ? "line-through" : ""}`
            },
            tx.customerName || tx.partyName
          ), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, tx.qtyKg ? `${tx.skuName}${tx.shade ? ` (${tx.shade})` : ""} \u2022 ${tx.qtyKg} kg (${tx.qtyCones}c) @ ${formatPKR(tx.rateApplied)}` : `${tx.type}${tx.linkedChallanRef ? ` \u2022 Linked: ${tx.linkedChallanRef}` : ""}`), !tx.voided && allocNote && /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-block mt-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[11px] font-bold" }, allocNote), !tx.voided && settledBy.length > 0 && /* @__PURE__ */ import_react3.default.createElement("span", { className: "inline-block mt-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 text-[11px] font-bold" }, "Settled via:", " ", settledBy.map((s) => `${s.ref} (${formatPKR(s.amount)})`).join(", "))),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(PaymentStatusBadge, { status, voided: tx.voided, t })),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
            "span",
            {
              className: `font-extrabold ${tx.voided ? "line-through text-slate-400" : tx.type === "RECEIPT" ? "text-emerald-600" : tx.type === "SUPPLIER_PAYMENT" ? "text-rose-600" : isPending ? "text-amber-700" : "text-slate-900"}`
            },
            tx.type === "RECEIPT" ? "+ " : tx.type === "SUPPLIER_PAYMENT" ? "- " : "",
            formatPKR(tx.totalAmount)
          ), !tx.voided && isPending && /* @__PURE__ */ import_react3.default.createElement("span", { className: "block text-[10px] font-bold text-amber-700" }, "Due: ", formatPKR(totalAmt - allocatedPaid))),
          /* @__PURE__ */ import_react3.default.createElement("td", { className: "py-3.5 px-5 text-end whitespace-nowrap" }, /* @__PURE__ */ import_react3.default.createElement(
            RowActionsMenu,
            {
              actions: [
                {
                  label: t.viewChallan,
                  icon: Printer,
                  onClick: () => {
                    setSelectedChallan(tx);
                    setActiveModal("viewChallan");
                  }
                },
                !tx.voided && activeRole === "OWNER" ? {
                  label: t.voidBtn,
                  icon: Ban,
                  danger: true,
                  onClick: () => openVoidModal(tx)
                } : null
              ]
            }
          ))
        );
      })))))), activeTab === "settings" && activeRole === "OWNER" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-5 max-w-4xl" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "inline-flex flex-wrap p-1 rounded-2xl bg-slate-200/80 gap-1" }, [
        { id: "config", label: "Settings & Backup", icon: SlidersHorizontal },
        { id: "locks", label: "Month Lock", icon: Lock },
        { id: "audit", label: "Audit Log", icon: ClipboardList }
      ].map((sub) => {
        const Icon2 = sub.icon;
        return /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            key: sub.id,
            onClick: () => setSettingsSubTab(sub.id),
            className: `px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${settingsSubTab === sub.id ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`
          },
          /* @__PURE__ */ import_react3.default.createElement(Icon2, { className: "w-3.5 h-3.5" }),
          sub.label
        );
      })), settingsSubTab === "config" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-6 border border-slate-200/70 shadow-2xs space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900" }, "Configurable Factory Parameters"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Standard Cone Weight (kg)"), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.1",
          min: "0.1",
          value: settings.standardConeWeight,
          onChange: (e) => setSettings((prev) => __spreadProps(__spreadValues({}, prev), {
            standardConeWeight: Number(e.target.value) || 2
          })),
          className: "w-full px-3.5 py-2.5 rounded-xl bg-slate-100 font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Default Dyeing Rate (PKR/kg)"), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          value: settings.defaultDyeingRatePerKg,
          onChange: (e) => setSettings((prev) => __spreadProps(__spreadValues({}, prev), {
            defaultDyeingRatePerKg: roundRs(e.target.value) || 185
          })),
          className: "w-full px-3.5 py-2.5 rounded-xl bg-slate-100 font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Dyeing Billing Basis"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: settings.dyeingBillBasis,
          onChange: (e) => setSettings((prev) => __spreadProps(__spreadValues({}, prev), {
            dyeingBillBasis: e.target.value
          })),
          className: "w-full px-3.5 py-2.5 rounded-xl bg-slate-100 font-bold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "sentKg" }, "Sent Weight (Sent kg)"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "returnedKg" }, "Returned Weight (Returned kg)")
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Dyeing Wastage Warning (%)"), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.1",
          min: "0",
          value: settings.dyeingWastageWarnPct,
          onChange: (e) => setSettings((prev) => __spreadProps(__spreadValues({}, prev), {
            dyeingWastageWarnPct: Number(e.target.value) || 0
          })),
          className: "w-full px-3.5 py-2.5 rounded-xl bg-slate-100 font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block font-bold text-slate-700 mb-1" }, "Machine Wastage Warning (%)"), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.1",
          min: "0",
          value: settings.machineWastageWarnPct,
          onChange: (e) => setSettings((prev) => __spreadProps(__spreadValues({}, prev), {
            machineWastageWarnPct: Number(e.target.value) || 0
          })),
          className: "w-full px-3.5 py-2.5 rounded-xl bg-slate-100 font-bold outline-none"
        }
      )))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-6 border border-slate-200/70 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-bold text-sm text-slate-900" }, "JSON Backup & Restore (SQLite Persistence)"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, "Data auto-saves to the local SQLite database on this computer. Download a portable JSON backup or restore from file.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-2 shrink-0" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: downloadBackupJson,
          className: "px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(Download, { className: "w-4 h-4 text-amber-400" }),
        "Download Backup (JSON)"
      ), /* @__PURE__ */ import_react3.default.createElement("label", { className: "cursor-pointer px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center gap-1.5" }, /* @__PURE__ */ import_react3.default.createElement(Upload, { className: "w-4 h-4" }), "Restore Backup", /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "file",
          accept: "application/json",
          className: "hidden",
          onChange: (e) => {
            var _a2;
            if ((_a2 = e.target.files) == null ? void 0 : _a2[0])
              handleRestoreBackupJson(e.target.files[0]);
            e.target.value = "";
          }
        }
      )))), window.desktopDB && /* @__PURE__ */ import_react3.default.createElement(BackupPanel, null), window.desktopDB && /* @__PURE__ */ import_react3.default.createElement(AccountPanel, { onAudit: appendAudit, onKey: setPendingKey }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-6 border border-amber-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-bold text-sm text-slate-900" }, t.seedDataTitle), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mt-1 leading-relaxed" }, t.seedDataDesc)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("confirmSeed"),
          className: "px-4 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold shrink-0 flex items-center gap-2"
        },
        /* @__PURE__ */ import_react3.default.createElement(RefreshCw, { className: "w-4 h-4" }),
        t.loadSampleBtn
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-6 border border-rose-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "font-bold text-sm text-rose-700" }, t.clearDataTitle), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mt-1 leading-relaxed" }, t.clearDataDesc)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal("confirmReset"),
          className: "px-4 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shrink-0 flex items-center gap-2"
        },
        /* @__PURE__ */ import_react3.default.createElement(Trash2, { className: "w-4 h-4" }),
        t.clearDataBtn
      ))), settingsSubTab === "locks" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-6 border border-slate-200/70 shadow-2xs space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900" }, "Accounting Period / Month Lock"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 mt-1" }, "Locking a month (YYYY-MM) blocks new entries, edits, and voids dated inside that closed month.")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "month",
          value: monthInput,
          onChange: (e) => setMonthInput(e.target.value),
          className: "px-4 py-2.5 rounded-2xl bg-slate-100 text-sm font-bold outline-none"
        }
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: () => handleToggleMonthLock(monthInput),
          className: "px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(Lock, { className: "w-4 h-4 text-amber-400" }),
        closedMonths.includes(monthInput) ? "Reopen Month" : "Lock Month"
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2 pt-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 block" }, "Currently Locked Months (", closedMonths.length, ")"), closedMonths.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-400 italic" }, "No months currently locked.") : /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex flex-wrap gap-2" }, closedMonths.map((m) => /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          key: m,
          className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-extrabold text-rose-800"
        },
        /* @__PURE__ */ import_react3.default.createElement(Lock, { className: "w-3.5 h-3.5" }),
        m,
        /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            type: "button",
            onClick: () => handleToggleMonthLock(m),
            className: "text-rose-600 hover:text-rose-900",
            title: "Unlock Month"
          },
          /* @__PURE__ */ import_react3.default.createElement(LockOpen, { className: "w-3.5 h-3.5" })
        )
      ))))), settingsSubTab === "audit" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white rounded-3xl p-6 border border-slate-200/70 shadow-2xs space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-base text-slate-900" }, "Action & Void Audit Trail (", auditLog.length, ")"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "divide-y divide-slate-100 max-h-96 overflow-y-auto text-xs" }, auditLog.map((entry) => {
        var _a2;
        return /* @__PURE__ */ import_react3.default.createElement(
          "div",
          {
            key: entry.id,
            className: "py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
          },
          /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-mono font-extrabold text-slate-900 me-2" }, "[", entry.action, "]"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-slate-700" }, entry.detail)),
          /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2 text-[11px] text-slate-400 shrink-0" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "uppercase font-bold text-slate-600" }, entry.actorRole), /* @__PURE__ */ import_react3.default.createElement("span", null, "\u2022"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-mono" }, entry.ref), /* @__PURE__ */ import_react3.default.createElement("span", null, "\u2022"), /* @__PURE__ */ import_react3.default.createElement("span", null, (_a2 = entry.timestamp) == null ? void 0 : _a2.slice(0, 19).replace("T", " ")))
        );
      })))))),
      /* @__PURE__ */ import_react3.default.createElement("nav", { className: "md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200/80 px-1 py-2 flex justify-around items-center" }, navItems.map((item) => {
        const Icon2 = item.icon;
        const isActive = activeTab === item.id;
        return /* @__PURE__ */ import_react3.default.createElement(
          "button",
          {
            key: item.id,
            onClick: () => setActiveTab(item.id),
            className: `flex flex-col items-center gap-1 py-1 px-1.5 rounded-2xl transition ${isActive ? "text-slate-900" : "text-slate-400"}`
          },
          /* @__PURE__ */ import_react3.default.createElement("div", { className: `p-1.5 rounded-xl ${isActive ? "bg-slate-900 text-amber-400" : ""}` }, /* @__PURE__ */ import_react3.default.createElement(Icon2, { className: "w-4 h-4" })),
          /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[9px] font-bold tracking-tight truncate max-w-[58px]" }, item.label)
        );
      })),
      activeModal && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6 animate-overlayFade" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto animate-modalPop border border-slate-100" }, activeModal === "revalueStock" && revalueTarget && /* @__PURE__ */ import_react3.default.createElement(
        RevalueStockForm,
        {
          t,
          target: revalueTarget,
          onClose: () => {
            setRevalueTarget(null);
            setActiveModal(null);
          },
          onSubmit: handleRevalueStockRate
        }
      ), activeModal === "openingStock" && /* @__PURE__ */ import_react3.default.createElement(
        OpeningStockForm,
        {
          t,
          skus,
          settings,
          onClose: () => setActiveModal(null),
          onSubmit: handleOpeningStock
        }
      ), activeModal === "stockAdjustment" && /* @__PURE__ */ import_react3.default.createElement(
        StockAdjustmentForm,
        {
          t,
          pools: ledger.derivedStockPools,
          onClose: () => setActiveModal(null),
          onSubmit: handleStockAdjustment
        }
      ), activeModal === "salesReturn" && /* @__PURE__ */ import_react3.default.createElement(
        SalesReturnForm,
        {
          t,
          customers: ledger.derivedCustomers,
          pools: ledger.derivedStockPools,
          transactions,
          onClose: () => setActiveModal(null),
          onSubmit: handleSalesReturn
        }
      ), activeModal === "supplierPayment" && /* @__PURE__ */ import_react3.default.createElement(
        SupplierPaymentForm,
        {
          t,
          suppliers: ledger.derivedSuppliers,
          transactions,
          supplierBillAllocations: ledger.supplierBillAllocations,
          onClose: () => setActiveModal(null),
          onSubmit: handleRecordSupplierPayment
        }
      ), activeModal === "addSupplier" && /* @__PURE__ */ import_react3.default.createElement(
        AddSupplierForm,
        {
          t,
          onClose: () => setActiveModal(null),
          onSubmit: handleAddSupplier
        }
      ), activeModal === "editSupplier" && editingSupplier && /* @__PURE__ */ import_react3.default.createElement(
        EditSupplierForm,
        {
          t,
          supplier: editingSupplier,
          onClose: () => {
            setEditingSupplier(null);
            setActiveModal(null);
          },
          onSubmit: handleEditSupplier
        }
      ), activeModal === "purchase" && /* @__PURE__ */ import_react3.default.createElement(
        PurchaseRawForm,
        {
          t,
          skus,
          suppliers: ledger.derivedSuppliers,
          settings,
          onClose: () => setActiveModal(null),
          onSubmit: handlePurchaseRaw
        }
      ), activeModal === "sendDyeing" && /* @__PURE__ */ import_react3.default.createElement(
        SendDyeingForm,
        {
          t,
          rawPools,
          settings,
          onClose: () => setActiveModal(null),
          onSubmit: handleSendToDyeing
        }
      ), activeModal === "editDyeing" && editingBatch && /* @__PURE__ */ import_react3.default.createElement(
        EditDyeingForm,
        {
          t,
          batch: editingBatch,
          onClose: () => {
            setEditingBatch(null);
            setActiveModal(null);
          },
          onSubmit: handleEditDyeingBatch
        }
      ), activeModal === "receiveDyeing" && selectedBatch && /* @__PURE__ */ import_react3.default.createElement(
        ReceiveDyeingForm,
        {
          t,
          batch: selectedBatch,
          settings,
          onClose: () => {
            setSelectedBatch(null);
            setActiveModal(null);
          },
          onSubmit: handleReceiveDyeing
        }
      ), activeModal === "velvetMachine" && /* @__PURE__ */ import_react3.default.createElement(
        VelvetMachineForm,
        {
          t,
          pools: ledger.derivedStockPools,
          settings,
          prefill: velvetPrefill,
          onClose: () => {
            setVelvetPrefill(null);
            setActiveModal(null);
          },
          onSubmit: handleVelvetMachineProcess
        }
      ), activeModal === "newSale" && /* @__PURE__ */ import_react3.default.createElement(
        NewSaleForm,
        {
          t,
          customers: ledger.derivedCustomers,
          finishedPools,
          settings,
          onClose: () => setActiveModal(null),
          onSubmit: handleCreateSale
        }
      ), activeModal === "recordPayment" && /* @__PURE__ */ import_react3.default.createElement(
        RecordPaymentForm,
        {
          t,
          customers: ledger.derivedCustomers,
          transactions,
          customerAllocations: ledger.customerAllocations,
          isRTL,
          onClose: () => setActiveModal(null),
          onSubmit: handleRecordPayment
        }
      ), activeModal === "newCustomer" && /* @__PURE__ */ import_react3.default.createElement(
        NewCustomerForm,
        {
          t,
          onClose: () => setActiveModal(null),
          onSubmit: handleAddCustomer
        }
      ), activeModal === "editParty" && editingParty && /* @__PURE__ */ import_react3.default.createElement(
        EditPartyForm,
        {
          t,
          party: editingParty,
          onClose: () => {
            setEditingParty(null);
            setActiveModal(null);
          },
          onSubmit: handleEditParty
        }
      ), activeModal === "customerDetail" && selectedCustomer && /* @__PURE__ */ import_react3.default.createElement(
        CustomerDetailModal,
        {
          t,
          customer: ledger.derivedCustomers.find((c) => c.id === selectedCustomer.id) || selectedCustomer,
          skus,
          settings,
          isRTL,
          transactions: [...transactions].filter((tx) => tx.customerId === selectedCustomer.id).sort(compareBankStatementDesc),
          onSaveRate: handleSaveCustomRate,
          onClose: () => {
            setSelectedCustomer(null);
            setActiveModal(null);
          }
        }
      ), activeModal === "newExpense" && /* @__PURE__ */ import_react3.default.createElement(
        NewExpenseForm,
        {
          t,
          categoryLabels,
          onClose: () => setActiveModal(null),
          onSubmit: handleAddExpense
        }
      ), activeModal === "confirmVoid" && voidTarget && /* @__PURE__ */ import_react3.default.createElement("form", { onSubmit: handleConfirmVoid, className: "space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-rose-600" }, "Reversible Ledger Void (Cascades Linked Payments)"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, "Void Record: ", voidTarget.ref)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            setVoidTarget(null);
            setActiveModal(null);
          },
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 leading-relaxed" }, "Voiding keeps an audit trail in the ledger with a strikethrough badge while reversing stock, linked payments, Party/supplier balances, and P&L impact. Voiding is blocked if downstream transactions already consumed the affected stock."), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Mandatory Void Reason *"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          placeholder: "e.g., Duplicate entry, Challan cancelled before dispatch...",
          value: voidReason,
          onChange: (e) => setVoidReason(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none focus:bg-white focus:border-rose-500 border border-transparent"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex gap-3" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            setVoidTarget(null);
            setActiveModal(null);
          },
          className: "flex-1 py-3.5 rounded-2xl bg-slate-100 text-slate-800 text-sm font-bold"
        },
        t.cancel
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "flex-1 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold flex items-center justify-center gap-1.5"
        },
        /* @__PURE__ */ import_react3.default.createElement(RotateCcw, { className: "w-4 h-4" }),
        "Confirm Void"
      ))), activeModal === "viewChallan" && selectedChallan && /* @__PURE__ */ import_react3.default.createElement("div", { id: "printable-challan-area", className: "space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react3.default.createElement(
        RefBadge,
        {
          refNo: selectedChallan.ref,
          copiedRef,
          onCopy: handleCopyRef
        }
      ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700" }, selectedChallan.type === "SALE" ? "Delivery Challan / Invoice" : selectedChallan.type === "RECEIPT" ? "Party Payment Receipt" : selectedChallan.type === "PURCHASE" ? "Raw Purchase Bill" : selectedChallan.type === "DYEING_RECEIVE" ? "Dyeing Mill Bill" : selectedChallan.type === "SUPPLIER_PAYMENT" ? "Supplier / Mill Payment Voucher" : "Factory Voucher")), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal(null),
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 no-print-in-challan"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-sm" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold text-slate-900" }, t.appName), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-slate-500" }, selectedChallan.date)), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, "Faisalabad Velvet Mota Dhaga & Cone Manufacturing"), /* @__PURE__ */ import_react3.default.createElement("hr", { className: "border-slate-200" }), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-slate-400 block" }, selectedChallan.customerName ? "Party / Firm" : "Supplier / Dyeing Mill"), /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-slate-900 text-base" }, selectedChallan.customerName || selectedChallan.partyName || "Factory Entry")), selectedChallan.skuName && /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-slate-400 block" }, "Velvet Dhaga Grade & Shade"), /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-slate-900" }, selectedChallan.skuName, selectedChallan.shade ? ` \u2014 ${selectedChallan.shade}` : ""), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-600 mt-0.5" }, selectedChallan.qtyKg, " kg (", selectedChallan.qtyCones, " Cones) @", " ", formatPKR(selectedChallan.rateApplied), " / kg")), selectedChallan.paymentMode && /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-slate-400 block" }, "Payment Mode"), /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-slate-800 text-xs" }, selectedChallan.paymentMode)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "pt-3 border-t border-slate-200 flex justify-between font-extrabold text-lg" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Total Amount"), /* @__PURE__ */ import_react3.default.createElement("span", null, formatPKR(selectedChallan.totalAmount))), selectedChallan.type === "SALE" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-xs font-bold" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-emerald-700" }, "Allocated Paid (Linked + FIFO):", " ", formatPKR(ledger.customerAllocations[selectedChallan.id] || 0)), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-amber-700" }, "Remaining Due:", " ", formatPKR(
        Math.max(
          0,
          roundRs(selectedChallan.totalAmount || 0) - roundRs(ledger.customerAllocations[selectedChallan.id] || 0)
        )
      ))), (selectedChallan.type === "PURCHASE" || selectedChallan.type === "DYEING_RECEIVE") && /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-xs font-bold" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-emerald-700" }, "Paid Out (Linked + FIFO):", " ", formatPKR(ledger.supplierBillAllocations[selectedChallan.id] || 0)), /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-amber-700" }, "Remaining Payable:", " ", formatPKR(
        Math.max(
          0,
          roundRs(selectedChallan.totalAmount || 0) - roundRs(ledger.supplierBillAllocations[selectedChallan.id] || 0)
        )
      ))), ledger.txAllocationNotes[selectedChallan.id] && /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900" }, "Allocation Breakdown: ", ledger.txAllocationNotes[selectedChallan.id]), selectedChallan.notes && /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 italic" }, "Note: ", selectedChallan.notes)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex gap-3 no-print-in-challan" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => window.print(),
          className: "flex-1 py-3.5 rounded-2xl bg-slate-900 text-white text-sm font-bold flex items-center justify-center gap-2"
        },
        /* @__PURE__ */ import_react3.default.createElement(Printer, { className: "w-4 h-4" }),
        t.printChallan
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal(null),
          className: "px-6 py-3.5 rounded-2xl bg-slate-100 text-slate-700 text-sm font-bold"
        },
        t.cancel
      ))), activeModal === "confirmSeed" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-5 text-center py-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto" }, /* @__PURE__ */ import_react3.default.createElement(RefreshCw, { className: "w-7 h-7" })), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-xl text-slate-900" }, t.seedDataTitle), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-500 leading-relaxed max-w-md mx-auto" }, t.confirmSeedText), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex gap-3 pt-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal(null),
          className: "flex-1 py-3.5 rounded-2xl bg-slate-100 text-slate-800 text-sm font-bold"
        },
        t.cancel
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleProtectedSeedReload,
          className: "flex-1 py-3.5 rounded-2xl bg-amber-500 text-slate-950 text-sm font-bold"
        },
        t.yesSeed
      ))), activeModal === "confirmReset" && /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-5 text-center py-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto" }, /* @__PURE__ */ import_react3.default.createElement(CircleAlert, { className: "w-7 h-7" })), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-xl text-slate-900" }, t.clearDataTitle), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-sm text-slate-500 leading-relaxed max-w-md mx-auto" }, t.confirmResetText), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex gap-3 pt-2" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setActiveModal(null),
          className: "flex-1 py-3.5 rounded-2xl bg-slate-100 text-slate-800 text-sm font-bold"
        },
        t.cancel
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: handleDangerReset,
          className: "flex-1 py-3.5 rounded-2xl bg-rose-600 text-white text-sm font-bold"
        },
        t.yesReset
      ))))),
      showInstallModal && /* @__PURE__ */ import_react3.default.createElement("div", { className: "fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 animate-overlayFade" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4 animate-modalPop" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center" }, /* @__PURE__ */ import_react3.default.createElement(Smartphone, { className: "w-5 h-5" })), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-bold text-lg text-slate-900" }, t.installGuideTitle)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setShowInstallModal(false),
          className: "p-2 rounded-full bg-slate-100"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-4 h-4" })
      )), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500 leading-relaxed" }, t.installGuideDesc), /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-2.5 text-xs text-slate-700" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3.5 rounded-2xl bg-slate-50" }, /* @__PURE__ */ import_react3.default.createElement("strong", { className: "block text-slate-900 mb-0.5" }, "Windows / Mac (Chrome or Edge):"), "Click the ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "Install App"), " icon on the right side of the browser address bar."), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3.5 rounded-2xl bg-slate-50" }, /* @__PURE__ */ import_react3.default.createElement("strong", { className: "block text-slate-900 mb-0.5" }, "Android (Chrome):"), "Tap the ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "\u22EE"), " menu \u2192 ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "Add to Home screen"), " /", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "Install app"), "."), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3.5 rounded-2xl bg-slate-50" }, /* @__PURE__ */ import_react3.default.createElement("strong", { className: "block text-slate-900 mb-0.5" }, "iPhone / iPad (Safari):"), "Tap the ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "Share"), " icon \u2192 scroll down and tap", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, "Add to Home Screen"), ".")), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          onClick: () => setShowInstallModal(false),
          className: "w-full py-3.5 rounded-2xl bg-slate-900 text-white text-sm font-bold"
        },
        "Got It"
      )))
    );
  }
  function RevalueStockForm({ t, target, onClose, onSubmit }) {
    const { pool, stage } = target;
    const currentQty = stage === "raw" ? pool.rawKg : stage === "dyed" ? pool.dyedFactoryKg : pool.finishedKg;
    const currentRate = stage === "raw" ? pool.avgRawRatePerKg : stage === "dyed" ? pool.avgDyedCostPerKg : pool.avgFinishedCostPerKg;
    const [newRatePerKg, setNewRatePerKg] = (0, import_react3.useState)(String(currentRate || ""));
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const [notes, setNotes] = (0, import_react3.useState)("");
    const newTotalValuation = roundRs(currentQty * (Number(newRatePerKg) || 0));
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ newRatePerKg, date, notes });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-amber-600" }, "Real-Time Inventory Rate / Valuation Revaluation"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, "Edit Stock Rate: ", pool.skuName)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-slate-900" }, "Stage: ", /* @__PURE__ */ import_react3.default.createElement("span", { className: "uppercase" }, stage), " \u2022 Shade: ", /* @__PURE__ */ import_react3.default.createElement("strong", null, pool.shade)), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-slate-600" }, "On-Hand Quantity: ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatNum(currentQty), " kg"), " \u2022 Current Avg Rate:", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatPKR(currentRate), " / kg"))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: "New Rate / kg (PKR)",
          min: "1",
          required: true,
          value: newRatePerKg,
          onChange: (e) => setNewRatePerKg(e.target.value)
        }
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          required: true,
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Revaluation Reason / Market Note"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          placeholder: "e.g., Updated market yarn cost rate...",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-slate-900 text-white flex justify-between items-center text-xs" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-300" }, "Updated On-Hand Pool Valuation:"), /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-base font-extrabold text-amber-400" }, formatPKR(newTotalValuation))),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-bold shadow-md transition"
        },
        "Save Updated Valuation Rate"
      )
    );
  }
  function OpeningStockForm({ t, skus, settings, onClose, onSubmit }) {
    var _a;
    const coneWeight = Number(settings == null ? void 0 : settings.standardConeWeight) || 2;
    const [skuId, setSkuId] = (0, import_react3.useState)(((_a = skus[0]) == null ? void 0 : _a.id) || "__new__");
    const [newSkuName, setNewSkuName] = (0, import_react3.useState)("");
    const [stockStage, setStockStage] = (0, import_react3.useState)("raw");
    const [shade, setShade] = (0, import_react3.useState)(RAW_SHADE_DEFAULT);
    const [qtyKg, setQtyKg] = (0, import_react3.useState)("");
    const [qtyCones, setQtyCones] = (0, import_react3.useState)("");
    const [costRate, setCostRate] = (0, import_react3.useState)("");
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const [notes, setNotes] = (0, import_react3.useState)("");
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({
            skuId,
            newSkuName,
            stockStage,
            shade,
            qtyKg,
            qtyCones,
            costRate,
            date,
            notes
          });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-slate-400" }, "Ledger Opening Stock"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.actOpeningStock)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.selectSku), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: skuId,
          onChange: (e) => setSkuId(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        skus.map((s) => /* @__PURE__ */ import_react3.default.createElement("option", { key: s.id, value: s.id }, s.name)),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "__new__" }, t.newSkuOption)
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Stock Stage"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: stockStage,
          onChange: (e) => {
            const nextSt = e.target.value;
            setStockStage(nextSt);
            if (nextSt === "raw")
              setShade(RAW_SHADE_DEFAULT);
            else if (shade === RAW_SHADE_DEFAULT)
              setShade("");
          },
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "raw" }, "Stage 1: Raw Un-dyed"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "dyed" }, "Stage 3: Dyed in Factory"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "finished" }, "Stage 4: Finished Velvet Cones")
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.shadeLabel), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          placeholder: "e.g. Royal Maroon #402",
          value: shade,
          onChange: (e) => setShade(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      skuId === "__new__" && /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.skuName), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          placeholder: t.newSkuPlaceholder,
          value: newSkuName,
          onChange: (e) => setNewSkuName(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.weightKg), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0.01",
          required: true,
          value: qtyKg,
          onChange: (e) => {
            setQtyKg(e.target.value);
            setQtyCones(Math.max(1, Math.round(Number(e.target.value) / coneWeight)));
          },
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.conesCount), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          required: true,
          value: qtyCones,
          onChange: (e) => setQtyCones(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: "Unit Cost / kg (PKR)",
          min: "1",
          required: true,
          value: costRate,
          onChange: (e) => setCostRate(e.target.value)
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          required: true,
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.notes), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function StockAdjustmentForm({ t, pools, onClose, onSubmit }) {
    var _a;
    const [stockStage, setStockStage] = (0, import_react3.useState)("finished");
    const stageFilteredPools = (0, import_react3.useMemo)(() => {
      return pools.filter((p) => {
        if (stockStage === "raw")
          return p.rawKg > 0 || p.rawCones > 0;
        if (stockStage === "dyed")
          return p.dyedFactoryKg > 0 || p.dyedFactoryCones > 0;
        return p.finishedKg > 0 || p.finishedCones > 0;
      });
    }, [pools, stockStage]);
    const [poolKey, setPoolKey] = (0, import_react3.useState)(((_a = stageFilteredPools[0]) == null ? void 0 : _a.poolKey) || "");
    (0, import_react3.useEffect)(() => {
      var _a2;
      if (!stageFilteredPools.some((p) => p.poolKey === poolKey)) {
        setPoolKey(((_a2 = stageFilteredPools[0]) == null ? void 0 : _a2.poolKey) || "");
      }
    }, [stageFilteredPools, poolKey]);
    const [deltaKg, setDeltaKg] = (0, import_react3.useState)("-10");
    const [deltaCones, setDeltaCones] = (0, import_react3.useState)("-5");
    const [reason, setReason] = (0, import_react3.useState)("");
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const activePool = stageFilteredPools.find((p) => p.poolKey === poolKey);
    const onHandKg = activePool ? stockStage === "raw" ? activePool.rawKg : stockStage === "dyed" ? activePool.dyedFactoryKg : activePool.finishedKg : 0;
    const onHandCones = activePool ? stockStage === "raw" ? activePool.rawCones : stockStage === "dyed" ? activePool.dyedFactoryCones : activePool.finishedCones : 0;
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ poolKey, stockStage, deltaKg, deltaCones, reason, date });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-amber-600" }, "Damage / Shortage / Surplus (Flows to P&L Loss)"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.actStockAdjustment)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "1. Stock Stage"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: stockStage,
          onChange: (e) => setStockStage(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "raw" }, "Stage 1: Raw Un-dyed"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "dyed" }, "Stage 3: Dyed in Factory"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "finished" }, "Stage 4: Finished Velvet Cones")
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "2. Available Yarn & Shade in Stage"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: poolKey,
          onChange: (e) => setPoolKey(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        stageFilteredPools.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("option", { value: "" }, "No stock currently in this stage") : stageFilteredPools.map((p) => {
          const kg = stockStage === "raw" ? p.rawKg : stockStage === "dyed" ? p.dyedFactoryKg : p.finishedKg;
          const cones = stockStage === "raw" ? p.rawCones : stockStage === "dyed" ? p.dyedFactoryCones : p.finishedCones;
          return /* @__PURE__ */ import_react3.default.createElement("option", { key: p.poolKey, value: p.poolKey }, p.skuName, " \u2014 ", p.shade, " (", kg, " kg / ", cones, "c)");
        })
      ), activePool && /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] font-bold text-slate-500 mt-1" }, "Current On-Hand: ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatNum(onHandKg), " kg"), " /", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatNum(onHandCones), " cones")))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Change in kg (- for loss)"), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          required: true,
          value: deltaKg,
          onChange: (e) => setDeltaKg(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Change in Cones (- for loss)"), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          required: true,
          value: deltaCones,
          onChange: (e) => setDeltaCones(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          required: true,
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Reason for Adjustment *"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          placeholder: "e.g., Moisture damage in godown, Cone winding shortage...",
          value: reason,
          onChange: (e) => setReason(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          disabled: stageFilteredPools.length === 0,
          className: "w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function SalesReturnForm({ t, customers, pools, transactions, onClose, onSubmit }) {
    var _a, _b, _c;
    const [customerId, setCustomerId] = (0, import_react3.useState)(((_a = customers[0]) == null ? void 0 : _a.id) || "");
    const [linkedChallanRef, setLinkedChallanRef] = (0, import_react3.useState)("");
    const [poolKey, setPoolKey] = (0, import_react3.useState)(((_b = pools[0]) == null ? void 0 : _b.poolKey) || "");
    const [qtyKg, setQtyKg] = (0, import_react3.useState)("");
    const [qtyCones, setQtyCones] = (0, import_react3.useState)("");
    const [rateApplied, setRateApplied] = (0, import_react3.useState)("1400");
    const [costRate, setCostRate] = (0, import_react3.useState)(((_c = pools[0]) == null ? void 0 : _c.avgFinishedCostPerKg) || "1150");
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const [notes, setNotes] = (0, import_react3.useState)("");
    const customerSales = (transactions || []).filter(
      (tx) => !tx.voided && tx.type === "SALE" && tx.customerId === customerId
    );
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({
            customerId,
            linkedChallanRef,
            poolKey,
            qtyKg,
            qtyCones,
            rateApplied,
            costRate,
            date,
            notes
          });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-emerald-700" }, "Restores Stock \u2022 Reduces Receivable \u2022 Reverses Revenue & COGS"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.actSalesReturn)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.selectCustomer), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: customerId,
          onChange: (e) => {
            setCustomerId(e.target.value);
            setLinkedChallanRef("");
          },
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        customers.map((c) => /* @__PURE__ */ import_react3.default.createElement("option", { key: c.id, value: c.id }, c.businessName))
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Link Against Challan (Optional)"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: linkedChallanRef,
          onChange: (e) => setLinkedChallanRef(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "" }, "Auto FIFO Allocation"),
        customerSales.map((s) => /* @__PURE__ */ import_react3.default.createElement("option", { key: s.id, value: s.ref }, s.ref, " (", s.date, " \u2022 ", formatPKR(s.totalAmount), ")"))
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Velvet Grade & Shade"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: poolKey,
          onChange: (e) => setPoolKey(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        pools.map((p) => /* @__PURE__ */ import_react3.default.createElement("option", { key: p.poolKey, value: p.poolKey }, p.skuName, " \u2014 ", p.shade))
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.weightKg), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0.01",
          required: true,
          value: qtyKg,
          onChange: (e) => setQtyKg(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.conesCount), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          required: true,
          value: qtyCones,
          onChange: (e) => setQtyCones(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: "Return Rate / kg",
          min: "1",
          required: true,
          value: rateApplied,
          onChange: (e) => setRateApplied(e.target.value)
        }
      ), /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: "Cost Rate / kg",
          min: "1",
          required: true,
          value: costRate,
          onChange: (e) => setCostRate(e.target.value)
        }
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          required: true,
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.notes), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function SupplierPaymentForm({
    t,
    suppliers,
    transactions,
    supplierBillAllocations,
    onClose,
    onSubmit
  }) {
    var _a;
    const [supplierId, setSupplierId] = (0, import_react3.useState)(((_a = suppliers[0]) == null ? void 0 : _a.id) || "");
    const [linkedChallanRef, setLinkedChallanRef] = (0, import_react3.useState)("");
    const [amount, setAmount] = (0, import_react3.useState)("");
    const [paymentMode, setPaymentMode] = (0, import_react3.useState)("Bank Transfer");
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const [notes, setNotes] = (0, import_react3.useState)("");
    const selectedSup = suppliers.find((s) => s.id === supplierId);
    const unpaidBills = (transactions || []).filter((tx) => {
      if (tx.voided)
        return false;
      if (tx.type !== "PURCHASE" && tx.type !== "DYEING_RECEIVE")
        return false;
      const matchesParty = tx.supplierId === supplierId || selectedSup && tx.partyName === selectedSup.name;
      if (!matchesParty)
        return false;
      const paid = roundRs(supplierBillAllocations[tx.id] || 0);
      return paid < roundRs(tx.totalAmount || 0);
    });
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ supplierId, linkedChallanRef, amount, paymentMode, date, notes });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.actSupplierPayment), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Select Supplier / Dyeing Mill"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: supplierId,
          onChange: (e) => {
            setSupplierId(e.target.value);
            setLinkedChallanRef("");
          },
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        suppliers.map((s) => /* @__PURE__ */ import_react3.default.createElement("option", { key: s.id, value: s.id }, s.name, " (Payable: ", formatPKR(s.payableBalance), ")"))
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Settle Specific Bill (Optional)"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: linkedChallanRef,
          onChange: (e) => setLinkedChallanRef(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "" }, "General FIFO Settlement"),
        unpaidBills.map((b) => {
          const due = roundRs(b.totalAmount || 0) - roundRs(supplierBillAllocations[b.id] || 0);
          return /* @__PURE__ */ import_react3.default.createElement("option", { key: b.id, value: b.ref }, b.ref, " \u2022 Due: ", formatPKR(due));
        })
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: t.amount,
          min: "1",
          required: true,
          value: amount,
          onChange: (e) => setAmount(e.target.value)
        }
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.paymentMode), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: paymentMode,
          onChange: (e) => setPaymentMode(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Cash" }, "Cash"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Bank Transfer" }, "Bank Transfer"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Cheque" }, "Cheque"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "JazzCash / EasyPaisa" }, "JazzCash / EasyPaisa")
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          required: true,
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.notes), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function AddSupplierForm({ t, onClose, onSubmit }) {
    const [name, setName] = (0, import_react3.useState)("");
    const [contactPerson, setContactPerson] = (0, import_react3.useState)("");
    const [phone, setPhone] = (0, import_react3.useState)("");
    const [cityAddress, setCityAddress] = (0, import_react3.useState)("");
    const [openingPayable, setOpeningPayable] = (0, import_react3.useState)("0");
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ name, contactPerson, phone, cityAddress, openingPayable });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.addSupplier), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Supplier / Dyeing Mill Name *"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: name,
          onChange: (e) => setName(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.contactPerson), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: contactPerson,
          onChange: (e) => setContactPerson(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.phone), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: phone,
          onChange: (e) => setPhone(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.cityAddress), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: cityAddress,
          onChange: (e) => setCityAddress(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: "Opening Payable (PKR)",
          value: openingPayable,
          onChange: (e) => setOpeningPayable(e.target.value)
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function EditSupplierForm({ t, supplier, onClose, onSubmit }) {
    const [name, setName] = (0, import_react3.useState)(supplier.name || "");
    const [contactPerson, setContactPerson] = (0, import_react3.useState)(supplier.contactPerson || "");
    const [phone, setPhone] = (0, import_react3.useState)(supplier.phone || "");
    const [cityAddress, setCityAddress] = (0, import_react3.useState)(supplier.cityAddress || "");
    const [openingPayable, setOpeningPayable] = (0, import_react3.useState)(String(supplier.openingPayable || 0));
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ name, contactPerson, phone, cityAddress, openingPayable });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, "Edit Supplier / Dyeing Mill"), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Supplier / Dyeing Mill Name *"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: name,
          onChange: (e) => setName(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.contactPerson), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: contactPerson,
          onChange: (e) => setContactPerson(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.phone), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: phone,
          onChange: (e) => setPhone(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.cityAddress), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: cityAddress,
          onChange: (e) => setCityAddress(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: "Opening Payable (PKR)",
          value: openingPayable,
          onChange: (e) => setOpeningPayable(e.target.value)
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition"
        },
        "Save Supplier / Mill Changes"
      )
    );
  }
  function PurchaseRawForm({ t, skus, suppliers, settings, onClose, onSubmit }) {
    var _a, _b, _c;
    const coneWeight = Number(settings == null ? void 0 : settings.standardConeWeight) || 2;
    const [skuId, setSkuId] = (0, import_react3.useState)(((_a = skus[0]) == null ? void 0 : _a.id) || "__new__");
    const [newSkuName, setNewSkuName] = (0, import_react3.useState)("");
    const [supplierId, setSupplierId] = (0, import_react3.useState)(((_b = suppliers[0]) == null ? void 0 : _b.id) || "");
    const [supplierName, setSupplierName] = (0, import_react3.useState)(((_c = suppliers[0]) == null ? void 0 : _c.name) || "Faisalabad Yarn Traders");
    const [qtyKg, setQtyKg] = (0, import_react3.useState)("");
    const [qtyCones, setQtyCones] = (0, import_react3.useState)("");
    const [ratePerKg, setRatePerKg] = (0, import_react3.useState)("");
    const [paidNow, setPaidNow] = (0, import_react3.useState)("0");
    const [paymentMode, setPaymentMode] = (0, import_react3.useState)("Cash");
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const [notes, setNotes] = (0, import_react3.useState)("");
    const totalPurchase = roundRs((Number(qtyKg) || 0) * (Number(ratePerKg) || 0));
    const totalWords = formatPakistaniWords(totalPurchase);
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({
            skuId,
            newSkuName,
            supplierId,
            supplierName,
            qtyKg,
            qtyCones,
            ratePerKg,
            paidNow,
            paymentMode,
            date,
            notes
          });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-slate-400" }, "Stage 1: Raw Un-dyed Stock Entry"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.actPurchaseRaw)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.supplierName), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          list: "supplier-options",
          required: true,
          placeholder: "e.g. Chenab Spinning Mills",
          value: supplierName,
          onChange: (e) => {
            setSupplierName(e.target.value);
            const found = suppliers.find((sp) => sp.name === e.target.value);
            setSupplierId(found ? found.id : "");
          },
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none focus:bg-white focus:border-slate-900 border border-transparent"
        }
      ), /* @__PURE__ */ import_react3.default.createElement("datalist", { id: "supplier-options" }, suppliers.map((sp) => /* @__PURE__ */ import_react3.default.createElement("option", { key: sp.id, value: sp.name })))), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.selectSku), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: skuId,
          onChange: (e) => setSkuId(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        skus.map((s) => /* @__PURE__ */ import_react3.default.createElement("option", { key: s.id, value: s.id }, s.name)),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "__new__" }, t.newSkuOption)
      ))),
      skuId === "__new__" && /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.skuName), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          placeholder: t.newSkuPlaceholder,
          value: newSkuName,
          onChange: (e) => setNewSkuName(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.weightKg), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0.01",
          required: true,
          value: qtyKg,
          onChange: (e) => {
            setQtyKg(e.target.value);
            setQtyCones(Math.max(1, Math.round(Number(e.target.value) / coneWeight)));
          },
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.conesCount), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          required: true,
          value: qtyCones,
          onChange: (e) => setQtyCones(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: `${t.ratePerKg} (PKR)`,
          min: "1",
          required: true,
          value: ratePerKg,
          onChange: (e) => setRatePerKg(e.target.value)
        }
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          required: true,
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: "Paid Immediately to Supplier (PKR)",
          min: "0",
          value: paidNow,
          onChange: (e) => setPaidNow(e.target.value)
        }
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.paymentMode), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: paymentMode,
          onChange: (e) => setPaymentMode(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Cash" }, "Cash"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Bank Transfer" }, "Bank Transfer"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Cheque" }, "Cheque")
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.notes), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          placeholder: "Lot #, Bilty #, Quality remarks...",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm outline-none"
        }
      )),
      totalPurchase > 0 && /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-semibold text-slate-300" }, "Total Supplier Bill (Balance Due:", " ", formatPKR(Math.max(0, totalPurchase - (Number(paidNow) || 0))), "):"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-end" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-lg font-extrabold text-amber-400 block" }, formatPKR(totalPurchase)), totalWords && /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs text-amber-200" }, totalWords.en, " (", totalWords.ur, ")"))),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function SendDyeingForm({ t, rawPools, settings, onClose, onSubmit }) {
    var _a;
    const coneWeight = Number(settings == null ? void 0 : settings.standardConeWeight) || 2;
    const [poolKey, setPoolKey] = (0, import_react3.useState)(((_a = rawPools[0]) == null ? void 0 : _a.poolKey) || "");
    const [vendorName, setVendorName] = (0, import_react3.useState)("Sitara Dyeing & Bleaching Mills");
    const [shade, setShade] = (0, import_react3.useState)("");
    const [sentKg, setSentKg] = (0, import_react3.useState)("");
    const [sentCones, setSentCones] = (0, import_react3.useState)("");
    const [dyeingRatePerKg, setDyeingRatePerKg] = (0, import_react3.useState)(
      String((settings == null ? void 0 : settings.defaultDyeingRatePerKg) || 185)
    );
    const [dateSent, setDateSent] = (0, import_react3.useState)(getRelativeDate(0));
    const [expectedReturnDate, setExpectedReturnDate] = (0, import_react3.useState)(getRelativeDate(-6));
    const selectedPool = rawPools.find((p) => p.poolKey === poolKey);
    const availKg = Number(selectedPool == null ? void 0 : selectedPool.rawKg) || 0;
    const availCones = Number(selectedPool == null ? void 0 : selectedPool.rawCones) || 0;
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({
            poolKey,
            vendorName,
            shade,
            sentKg,
            sentCones,
            dyeingRatePerKg,
            dateSent,
            expectedReturnDate
          });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-purple-600" }, "Stage 1 \u2192 Stage 2"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.actSendDyeing)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.selectSku), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: poolKey,
          onChange: (e) => setPoolKey(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        rawPools.map((s) => /* @__PURE__ */ import_react3.default.createElement("option", { key: s.poolKey, value: s.poolKey }, s.skuName, " (Raw Avail: ", s.rawKg, " kg / ", s.rawCones, " cones)"))
      ), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] font-semibold text-slate-500 mt-1" }, "Available Raw Stock: ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatNum(availKg), " kg"), " &", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatNum(availCones), " cones"), " \u2022 Avg Raw Rate:", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatPKR((selectedPool == null ? void 0 : selectedPool.avgRawRatePerKg) || 0), "/kg"))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.vendorMill), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: vendorName,
          onChange: (e) => setVendorName(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Target Dyeing Shade / Color # *"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          placeholder: "e.g. Navy Blue #204",
          value: shade,
          onChange: (e) => setShade(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.weightKg), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0.01",
          required: true,
          value: sentKg,
          onChange: (e) => {
            setSentKg(e.target.value);
            setSentCones(Math.max(1, Math.round(Number(e.target.value) / coneWeight)));
          },
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.conesCount), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          required: true,
          value: sentCones,
          onChange: (e) => setSentCones(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: t.dyeingRate,
          min: "1",
          required: true,
          value: dyeingRatePerKg,
          onChange: (e) => setDyeingRatePerKg(e.target.value)
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.dateSent), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: dateSent,
          onChange: (e) => setDateSent(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.expectedReturn), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: expectedReturnDate,
          onChange: (e) => setExpectedReturnDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function EditDyeingForm({ t, batch, onClose, onSubmit }) {
    const [vendorName, setVendorName] = (0, import_react3.useState)(batch.vendorName || "");
    const [shade, setShade] = (0, import_react3.useState)(batch.shade || "");
    const [sentKg, setSentKg] = (0, import_react3.useState)(batch.sentKg || "");
    const [sentCones, setSentCones] = (0, import_react3.useState)(batch.sentCones || "");
    const [dyeingRatePerKg, setDyeingRatePerKg] = (0, import_react3.useState)(batch.dyeingRatePerKg || "");
    const [dateSent, setDateSent] = (0, import_react3.useState)(batch.dateSent || getRelativeDate(0));
    const [expectedReturnDate, setExpectedReturnDate] = (0, import_react3.useState)(
      batch.expectedReturnDate || getRelativeDate(-5)
    );
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({
            vendorName,
            shade,
            sentKg,
            sentCones,
            dyeingRatePerKg,
            dateSent,
            expectedReturnDate
          });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-purple-600" }, batch.ref, " \u2022 ", batch.skuName), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.editBatch)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.vendorMill), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: vendorName,
          onChange: (e) => setVendorName(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Color / Shade #"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: shade,
          onChange: (e) => setShade(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.weightKg), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0.01",
          required: true,
          value: sentKg,
          onChange: (e) => setSentKg(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.conesCount), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          required: true,
          value: sentCones,
          onChange: (e) => setSentCones(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: t.dyeingRate,
          min: "1",
          required: true,
          value: dyeingRatePerKg,
          onChange: (e) => setDyeingRatePerKg(e.target.value)
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.dateSent), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: dateSent,
          onChange: (e) => setDateSent(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.expectedReturn), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: expectedReturnDate,
          onChange: (e) => setExpectedReturnDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function ReceiveDyeingForm({ t, batch, settings, onClose, onSubmit }) {
    const [returnedKg, setReturnedKg] = (0, import_react3.useState)(roundKg(batch.sentKg * 0.965));
    const [returnedCones, setReturnedCones] = (0, import_react3.useState)(batch.sentCones);
    const [returnedDate, setReturnedDate] = (0, import_react3.useState)(getRelativeDate(0));
    const wastageNum = batch.sentKg > 0 ? Number(((batch.sentKg - Number(returnedKg)) / batch.sentKg * 100).toFixed(2)) : 0;
    const exceedsWarn = wastageNum > Number((settings == null ? void 0 : settings.dyeingWastageWarnPct) || 4.5);
    const billBaseKg = (settings == null ? void 0 : settings.dyeingBillBasis) === "returnedKg" ? Number(returnedKg) || 0 : batch.sentKg;
    const dyeingBill = roundRs(billBaseKg * (Number(batch.dyeingRatePerKg) || 0));
    const billWords = formatPakistaniWords(dyeingBill);
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ returnedKg, returnedCones, returnedDate });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-blue-600" }, "Stage 2 \u2192 Stage 3 (Factory Arrival)"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.receiveBatch)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs space-y-1" }, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-extrabold text-sm text-slate-900" }, batch.skuName, " (", batch.shade, ")"), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-slate-500" }, "Sent Out: ", /* @__PURE__ */ import_react3.default.createElement("strong", null, batch.sentKg, " kg / ", batch.sentCones, " cones"), " to", " ", batch.vendorName, " \u2022 Raw Cost Snapshot:", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatPKR(batch.rawCostSnapshot), "/kg"))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.actualReturned, " (kg)"), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0.01",
          required: true,
          value: returnedKg,
          onChange: (e) => setReturnedKg(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.conesCount), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          required: true,
          value: returnedCones,
          onChange: (e) => setReturnedCones(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5 text-xs" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-amber-900" }, "Dyeing Shrinkage / Wastage %:"), /* @__PURE__ */ import_react3.default.createElement(
        "span",
        {
          className: `font-extrabold text-sm ${exceedsWarn ? "text-rose-600" : "text-amber-950"}`
        },
        wastageNum,
        "% (",
        roundKg(batch.sentKg - Number(returnedKg)),
        " kg)",
        exceedsWarn ? ` (Above ${settings.dyeingWastageWarnPct}% threshold)` : ""
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between items-center pt-1.5 border-t border-amber-200/70" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-semibold text-amber-900" }, "Dyeing Mill Bill (", settings == null ? void 0 : settings.dyeingBillBasis, "):"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-extrabold text-rose-700" }, formatPKR(dyeingBill), " ", billWords ? `(${billWords.en})` : ""))),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: returnedDate,
          onChange: (e) => setReturnedDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-md transition"
        },
        t.submit,
        " (Move to Factory Stage 3)"
      )
    );
  }
  function VelvetMachineForm({ t, pools, settings, prefill, onClose, onSubmit }) {
    var _a;
    const coneWeight = Number(settings == null ? void 0 : settings.standardConeWeight) || 2;
    const [sourceStockType, setSourceStockType] = (0, import_react3.useState)((prefill == null ? void 0 : prefill.sourceStockType) || "dyed");
    const sourcePools = (0, import_react3.useMemo)(() => {
      return pools.filter(
        (p) => sourceStockType === "raw" ? p.rawKg > 0 : p.dyedFactoryKg > 0
      );
    }, [pools, sourceStockType]);
    const [poolKey, setPoolKey] = (0, import_react3.useState)(
      (prefill == null ? void 0 : prefill.poolKey) || ((_a = sourcePools[0]) == null ? void 0 : _a.poolKey) || ""
    );
    (0, import_react3.useEffect)(() => {
      var _a2;
      if (!sourcePools.some((p) => p.poolKey === poolKey)) {
        setPoolKey(((_a2 = sourcePools[0]) == null ? void 0 : _a2.poolKey) || "");
      }
    }, [sourcePools, poolKey]);
    const [machineId, setMachineId] = (0, import_react3.useState)("Velvet Cone Machine #01");
    const [inputKg, setInputKg] = (0, import_react3.useState)("");
    const [inputCones, setInputCones] = (0, import_react3.useState)("");
    const [outputKg, setOutputKg] = (0, import_react3.useState)("");
    const [outputCones, setOutputCones] = (0, import_react3.useState)("");
    const [outputShade, setOutputShade] = (0, import_react3.useState)("");
    const [coneCost, setConeCost] = (0, import_react3.useState)("");
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const selectedPool = sourcePools.find((p) => p.poolKey === poolKey);
    const availKg = sourceStockType === "raw" ? Number(selectedPool == null ? void 0 : selectedPool.rawKg) || 0 : Number(selectedPool == null ? void 0 : selectedPool.dyedFactoryKg) || 0;
    const availCones = sourceStockType === "raw" ? Number(selectedPool == null ? void 0 : selectedPool.rawCones) || 0 : Number(selectedPool == null ? void 0 : selectedPool.dyedFactoryCones) || 0;
    const machineWastage = Number(inputKg) > 0 && Number(outputKg) > 0 ? Number(((Number(inputKg) - Number(outputKg)) / Number(inputKg) * 100).toFixed(2)) : 0;
    const exceedsWarn = machineWastage > Number((settings == null ? void 0 : settings.machineWastageWarnPct) || 4);
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({
            poolKey,
            sourceStockType,
            machineId,
            inputKg,
            inputCones,
            outputKg,
            outputCones,
            outputShade,
            coneCost,
            date
          });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-emerald-600" }, "Velvet Cone Production \u2192 Stage 4"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.actVelvetMachine)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.sourceStockType), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5" }, /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: () => setSourceStockType("dyed"),
          className: `p-3.5 rounded-2xl border text-start text-xs font-bold transition ${sourceStockType === "dyed" ? "bg-blue-600 text-white border-blue-600 shadow-xs" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"}`
        },
        t.sourceDyedOption
      ), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: () => setSourceStockType("raw"),
          className: `p-3.5 rounded-2xl border text-start text-xs font-bold transition ${sourceStockType === "raw" ? "bg-slate-900 text-white border-slate-900 shadow-xs" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"}`
        },
        t.sourceRawOption
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Select Yarn & Shade Pool"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: poolKey,
          onChange: (e) => setPoolKey(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        sourcePools.length === 0 ? /* @__PURE__ */ import_react3.default.createElement("option", { value: "" }, "No stock available in this source stage") : sourcePools.map((s) => /* @__PURE__ */ import_react3.default.createElement("option", { key: s.poolKey, value: s.poolKey }, s.skuName, " \u2014 ", s.shade, " (", sourceStockType === "raw" ? `${s.rawKg}kg` : `${s.dyedFactoryKg}kg`, ")"))
      ), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-[11px] font-semibold text-slate-500 mt-1" }, "Available Selected Stock: ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatNum(availKg), " kg"), " /", " ", /* @__PURE__ */ import_react3.default.createElement("strong", null, formatNum(availCones), " cones"))), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.machineId), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: machineId,
          onChange: (e) => setMachineId(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-extrabold text-blue-900 block" }, "Input from", " ", sourceStockType === "raw" ? "Stage 1 (Raw Un-dyed)" : "Stage 3 (Dyed in Factory)"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-[11px] font-bold text-slate-600 mb-1" }, t.inputKgLabel), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0.01",
          required: true,
          value: inputKg,
          onChange: (e) => {
            const val = Number(e.target.value) || 0;
            setInputKg(e.target.value);
            setInputCones(Math.max(1, Math.round(val / coneWeight)));
            setOutputKg(roundKg(val * 0.97));
            setOutputCones(Math.max(1, Math.round(val * 0.97 / coneWeight)));
          },
          className: "w-full px-3.5 py-3 rounded-xl bg-white border border-blue-200 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-[11px] font-bold text-slate-600 mb-1" }, "Input Cones / Bags"), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          required: true,
          value: inputCones,
          onChange: (e) => setInputCones(e.target.value),
          className: "w-full px-3.5 py-3 rounded-xl bg-white border border-blue-200 text-sm font-bold outline-none"
        }
      )))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-3" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-xs font-extrabold text-emerald-900 block" }, "Output: Finished Velvet Cones Ready for Party Sale (Stage 4)"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-[11px] font-bold text-slate-600 mb-1" }, t.outputVelvetKg), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0.01",
          required: true,
          value: outputKg,
          onChange: (e) => setOutputKg(e.target.value),
          className: "w-full px-3.5 py-3 rounded-xl bg-white border border-emerald-200 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-[11px] font-bold text-slate-600 mb-1" }, t.outputVelvetCones), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          required: true,
          value: outputCones,
          onChange: (e) => setOutputCones(e.target.value),
          className: "w-full px-3.5 py-3 rounded-xl bg-white border border-emerald-200 text-sm font-bold outline-none"
        }
      )))),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Final Velvet Product Name / Color Shade (Optional)"), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: outputShade,
          onChange: (e) => setOutputShade(e.target.value),
          placeholder: "Leave blank to keep input shade",
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Velvet Cone Cost (Rs, Optional)"), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0",
          value: coneCost,
          onChange: (e) => setConeCost(e.target.value),
          placeholder: "Cone tubes / packing cost for this run",
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-2 gap-4 items-center" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-3.5 rounded-2xl bg-slate-100 text-xs" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-slate-500 block" }, "Machine Processing Wastage:"), /* @__PURE__ */ import_react3.default.createElement("strong", { className: exceedsWarn ? "text-rose-600 text-sm" : "text-slate-900 text-sm" }, machineWastage, "% ", exceedsWarn ? `(>${settings.machineWastageWarnPct}%)` : ""))),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          disabled: sourcePools.length === 0,
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-bold shadow-md transition"
        },
        t.submit,
        " (Ready for Party Sale)"
      )
    );
  }
  function NewSaleForm({ t, customers, finishedPools, settings, onClose, onSubmit }) {
    var _a, _b;
    const coneWeight = Number(settings == null ? void 0 : settings.standardConeWeight) || 2;
    const [customerId, setCustomerId] = (0, import_react3.useState)(((_a = customers[0]) == null ? void 0 : _a.id) || "");
    const [poolKey, setPoolKey] = (0, import_react3.useState)(((_b = finishedPools[0]) == null ? void 0 : _b.poolKey) || "");
    const [qtyKg, setQtyKg] = (0, import_react3.useState)("");
    const [qtyCones, setQtyCones] = (0, import_react3.useState)("");
    const [rateApplied, setRateApplied] = (0, import_react3.useState)("");
    const [paidAmount, setPaidAmount] = (0, import_react3.useState)("0");
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const [notes, setNotes] = (0, import_react3.useState)("");
    (0, import_react3.useEffect)(() => {
      var _a2, _b2;
      const cust = customers.find((c) => c.id === customerId);
      const pool = finishedPools.find((p) => p.poolKey === poolKey);
      if (!pool)
        return;
      if ((_b2 = (_a2 = cust == null ? void 0 : cust.customRates) == null ? void 0 : _a2[pool.skuId]) == null ? void 0 : _b2.ratePerKg) {
        setRateApplied(cust.customRates[pool.skuId].ratePerKg);
      } else if (pool.avgFinishedCostPerKg > 0) {
        setRateApplied(roundRs(pool.avgFinishedCostPerKg * 1.18));
      }
    }, [customerId, poolKey, customers, finishedPools]);
    const totalAmount = roundRs((Number(qtyKg) || 0) * (Number(rateApplied) || 0));
    const balanceDue = Math.max(0, totalAmount - (Number(paidAmount) || 0));
    const totalWords = formatPakistaniWords(totalAmount);
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({
            customerId,
            poolKey,
            qtyKg,
            qtyCones,
            rateApplied,
            paidAmount,
            date,
            notes
          });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold uppercase tracking-wider text-emerald-600" }, "Stage 4: Party Velvet Cone Dispatch"), /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.actNewSale)), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.selectCustomer), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: customerId,
          onChange: (e) => setCustomerId(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        customers.map((c) => /* @__PURE__ */ import_react3.default.createElement("option", { key: c.id, value: c.id }, c.businessName))
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Select Finished Velvet Grade & Shade"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: poolKey,
          onChange: (e) => setPoolKey(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        finishedPools.map((p) => /* @__PURE__ */ import_react3.default.createElement("option", { key: p.poolKey, value: p.poolKey }, p.skuName, " \u2014 ", p.shade, " (", p.finishedKg, " kg / ", p.finishedCones, "c)"))
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.weightKg), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          step: "0.01",
          min: "0.01",
          required: true,
          value: qtyKg,
          onChange: (e) => {
            setQtyKg(e.target.value);
            setQtyCones(Math.max(1, Math.round(Number(e.target.value) / coneWeight)));
          },
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.conesCount), /* @__PURE__ */ import_react3.default.createElement(
        LtrNumberInput,
        {
          min: "1",
          required: true,
          value: qtyCones,
          onChange: (e) => setQtyCones(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-bold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: t.ratePerKg,
          min: "1",
          required: true,
          value: rateApplied,
          onChange: (e) => setRateApplied(e.target.value),
          className: "bg-amber-50 border-amber-300"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: t.paidNow,
          min: "0",
          value: paidAmount,
          onChange: (e) => setPaidAmount(e.target.value)
        }
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.notes), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          placeholder: "Shade, Transport Bilty #, Gate Pass...",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-4 rounded-2xl bg-slate-900 text-white space-y-1.5 text-xs" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between items-center font-extrabold text-base" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Challan Total:"), /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-end" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-amber-400 block" }, formatPKR(totalAmount)), totalWords && /* @__PURE__ */ import_react3.default.createElement("span", { className: "text-[11px] font-bold text-amber-200" }, totalWords.en, " (", totalWords.ur, ")"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex justify-between text-slate-300 pt-1 border-t border-slate-800" }, /* @__PURE__ */ import_react3.default.createElement("span", null, t.balanceDue, ":"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "font-bold" }, formatPKR(balanceDue)))),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function RecordPaymentForm({
    t,
    customers,
    transactions,
    customerAllocations,
    isRTL,
    onClose,
    onSubmit
  }) {
    var _a;
    const [customerId, setCustomerId] = (0, import_react3.useState)(((_a = customers[0]) == null ? void 0 : _a.id) || "");
    const [linkedChallanRef, setLinkedChallanRef] = (0, import_react3.useState)("");
    const [amount, setAmount] = (0, import_react3.useState)("");
    const [paymentMode, setPaymentMode] = (0, import_react3.useState)("Bank Transfer");
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const [notes, setNotes] = (0, import_react3.useState)("");
    const unpaidSales = (transactions || []).filter((tx) => {
      if (tx.voided || tx.type !== "SALE" || tx.customerId !== customerId)
        return false;
      const paid = roundRs(customerAllocations[tx.id] || 0);
      return paid < roundRs(tx.totalAmount || 0);
    });
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ customerId, linkedChallanRef, amount, paymentMode, date, notes });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.recordPayment), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.selectCustomer), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: customerId,
          onChange: (e) => {
            setCustomerId(e.target.value);
            setLinkedChallanRef("");
          },
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        customers.map((c) => /* @__PURE__ */ import_react3.default.createElement("option", { key: c.id, value: c.id }, c.businessName, " (", formatCustomerBalanceText(c.currentBalance, isRTL), ")"))
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Settle Specific Challan (Optional)"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: linkedChallanRef,
          onChange: (e) => setLinkedChallanRef(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "" }, "General FIFO Settlement"),
        unpaidSales.map((s) => {
          const due = roundRs(s.totalAmount || 0) - roundRs(customerAllocations[s.id] || 0);
          return /* @__PURE__ */ import_react3.default.createElement("option", { key: s.id, value: s.ref }, s.ref, " \u2022 Due: ", formatPKR(due));
        })
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: t.amount,
          min: "1",
          required: true,
          value: amount,
          onChange: (e) => setAmount(e.target.value)
        }
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.paymentMode), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: paymentMode,
          onChange: (e) => setPaymentMode(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Cash" }, "Cash (\u0646\u0642\u062F)"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Bank Transfer" }, "Bank Transfer"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Cheque" }, "Cheque"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "JazzCash / EasyPaisa" }, "JazzCash / EasyPaisa")
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.notes), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function NewCustomerForm({ t, onClose, onSubmit }) {
    const [businessName, setBusinessName] = (0, import_react3.useState)("");
    const [contactPerson, setContactPerson] = (0, import_react3.useState)("");
    const [phone, setPhone] = (0, import_react3.useState)("");
    const [cityAddress, setCityAddress] = (0, import_react3.useState)("");
    const [openingBalance, setOpeningBalance] = (0, import_react3.useState)("0");
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ businessName, contactPerson, phone, cityAddress, openingBalance });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.addCustomer), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.businessName), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: businessName,
          onChange: (e) => setBusinessName(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.contactPerson), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: contactPerson,
          onChange: (e) => setContactPerson(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.phone), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: phone,
          onChange: (e) => setPhone(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.cityAddress), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: cityAddress,
          onChange: (e) => setCityAddress(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: t.openingBalance,
          value: openingBalance,
          onChange: (e) => setOpeningBalance(e.target.value)
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  function EditPartyForm({ t, party, onClose, onSubmit }) {
    const [businessName, setBusinessName] = (0, import_react3.useState)(party.businessName || "");
    const [contactPerson, setContactPerson] = (0, import_react3.useState)(party.contactPerson || "");
    const [phone, setPhone] = (0, import_react3.useState)(party.phone || "");
    const [cityAddress, setCityAddress] = (0, import_react3.useState)(party.cityAddress || "");
    const [openingBalance, setOpeningBalance] = (0, import_react3.useState)(String(party.openingBalance || 0));
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ businessName, contactPerson, phone, cityAddress, openingBalance });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, "Edit Party Profile"), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.businessName), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: businessName,
          onChange: (e) => setBusinessName(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.contactPerson), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: contactPerson,
          onChange: (e) => setContactPerson(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.phone), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          value: phone,
          onChange: (e) => setPhone(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.cityAddress), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          value: cityAddress,
          onChange: (e) => setCityAddress(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )), /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: t.openingBalance,
          value: openingBalance,
          onChange: (e) => setOpeningBalance(e.target.value)
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition"
        },
        "Save Party Changes"
      )
    );
  }
  function CustomerDetailModal({
    t,
    customer,
    skus,
    settings,
    isRTL,
    transactions,
    onSaveRate,
    onClose
  }) {
    var _a, _b, _c, _d, _e, _f, _g;
    const coneWeight = Number(settings == null ? void 0 : settings.standardConeWeight) || 2;
    const [selectedSku, setSelectedSku] = (0, import_react3.useState)(((_a = skus[0]) == null ? void 0 : _a.id) || "");
    const [rateKg, setRateKg] = (0, import_react3.useState)(((_d = (_c = customer.customRates) == null ? void 0 : _c[(_b = skus[0]) == null ? void 0 : _b.id]) == null ? void 0 : _d.ratePerKg) || "");
    const [rateCone, setRateCone] = (0, import_react3.useState)(((_g = (_f = customer.customRates) == null ? void 0 : _f[(_e = skus[0]) == null ? void 0 : _e.id]) == null ? void 0 : _g.ratePerCone) || "");
    (0, import_react3.useEffect)(() => {
      var _a2, _b2, _c2, _d2;
      setRateKg(((_b2 = (_a2 = customer.customRates) == null ? void 0 : _a2[selectedSku]) == null ? void 0 : _b2.ratePerKg) || "");
      setRateCone(((_d2 = (_c2 = customer.customRates) == null ? void 0 : _c2[selectedSku]) == null ? void 0 : _d2.ratePerCone) || "");
    }, [selectedSku, customer]);
    return /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-5" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, customer.businessName), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-xs text-slate-500" }, t.currentBalance, ":", " ", /* @__PURE__ */ import_react3.default.createElement("strong", { className: "text-amber-700" }, formatCustomerBalanceText(customer.currentBalance, isRTL)))), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        onClick: onClose,
        className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
      },
      /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
    )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "text-xs font-bold uppercase tracking-wider text-slate-500" }, t.customRates, " (1 Cone = ", coneWeight, " kg)"), /* @__PURE__ */ import_react3.default.createElement(
      "select",
      {
        value: selectedSku,
        onChange: (e) => setSelectedSku(e.target.value),
        className: "w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs font-bold outline-none"
      },
      skus.map((s) => /* @__PURE__ */ import_react3.default.createElement("option", { key: s.id, value: s.id }, s.name))
    ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3" }, /* @__PURE__ */ import_react3.default.createElement(
      AmountInput,
      {
        label: t.ratePerKg,
        value: rateKg,
        onChange: (e) => {
          setRateKg(e.target.value);
          setRateCone(roundRs(Number(e.target.value) * coneWeight));
        },
        className: "bg-white border-slate-200"
      }
    ), /* @__PURE__ */ import_react3.default.createElement(
      AmountInput,
      {
        label: t.ratePerCone,
        value: rateCone,
        onChange: (e) => setRateCone(e.target.value),
        className: "bg-white border-slate-200"
      }
    )), /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        type: "button",
        onClick: () => onSaveRate(customer.id, selectedSku, rateKg, rateCone),
        className: "w-full py-3 rounded-xl bg-slate-900 text-white text-xs font-bold"
      },
      t.saveRate
    )), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h4", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-2" }, t.ledgerHistory), /* @__PURE__ */ import_react3.default.createElement("div", { className: "max-h-56 overflow-y-auto divide-y divide-slate-100 border border-slate-100 rounded-2xl px-4" }, transactions.map((tx) => /* @__PURE__ */ import_react3.default.createElement(
      "div",
      {
        key: tx.id,
        className: `py-3 flex justify-between items-center text-xs ${tx.voided ? "opacity-50 line-through" : ""}`
      },
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "font-bold text-slate-800" }, tx.ref, " \u2022 ", tx.date), /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-slate-500" }, tx.skuName ? `${tx.skuName}${tx.shade ? ` (${tx.shade})` : ""}` : tx.paymentMode || tx.type)),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "text-end" }, /* @__PURE__ */ import_react3.default.createElement(
        "p",
        {
          className: `font-extrabold ${tx.type === "RECEIPT" || tx.type === "SALES_RETURN" ? "text-emerald-600" : "text-slate-900"}`
        },
        tx.type === "RECEIPT" || tx.type === "SALES_RETURN" ? "-" : "+",
        " ",
        formatPKR(tx.totalAmount)
      ))
    )), transactions.length === 0 && /* @__PURE__ */ import_react3.default.createElement("p", { className: "py-6 text-center text-xs text-slate-400" }, t.noRecords))));
  }
  function NewExpenseForm({ t, categoryLabels, onClose, onSubmit }) {
    const [date, setDate] = (0, import_react3.useState)(getRelativeDate(0));
    const [category, setCategory] = (0, import_react3.useState)("labour");
    const [amount, setAmount] = (0, import_react3.useState)("");
    const [paymentMode, setPaymentMode] = (0, import_react3.useState)("Cash");
    const [notes, setNotes] = (0, import_react3.useState)("");
    return /* @__PURE__ */ import_react3.default.createElement(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit({ date, category, amount, paymentMode, notes });
        },
        className: "space-y-5"
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: "font-extrabold text-xl text-slate-900" }, t.actAddExpense), /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "p-2.5 rounded-full bg-slate-100 hover:bg-slate-200"
        },
        /* @__PURE__ */ import_react3.default.createElement(X, { className: "w-5 h-5" })
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, "Expense Category"), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: category,
          onChange: (e) => setCategory(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        Object.entries(categoryLabels).map(([key, label]) => /* @__PURE__ */ import_react3.default.createElement("option", { key, value: key }, label))
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react3.default.createElement(
        AmountInput,
        {
          label: t.amount,
          min: "1",
          required: true,
          value: amount,
          onChange: (e) => setAmount(e.target.value)
        }
      ), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.paymentMode), /* @__PURE__ */ import_react3.default.createElement(
        "select",
        {
          value: paymentMode,
          onChange: (e) => setPaymentMode(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        },
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Cash" }, "Cash"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Bank Transfer" }, "Bank Transfer"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "Cheque" }, "Cheque"),
        /* @__PURE__ */ import_react3.default.createElement("option", { value: "JazzCash / EasyPaisa" }, "JazzCash / EasyPaisa")
      ))),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.date), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "date",
          value: date,
          onChange: (e) => setDate(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm font-semibold outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("label", { className: "block text-xs font-bold text-slate-700 mb-1.5" }, t.notes), /* @__PURE__ */ import_react3.default.createElement(
        "input",
        {
          type: "text",
          required: true,
          placeholder: "Bill #, worker name, repair details...",
          value: notes,
          onChange: (e) => setNotes(e.target.value),
          className: "w-full px-4 py-3.5 rounded-2xl bg-slate-100/90 text-sm outline-none"
        }
      )),
      /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          type: "submit",
          className: "w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold shadow-md transition"
        },
        t.submit
      )
    );
  }
  return __toCommonJS(stdin_exports);
})();
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/defaultAttributes.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/createLucideIcon.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-down-left.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/arrow-up-right.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/ban.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/building-2.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/check.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-alert.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/circle-check.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/clipboard-list.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/clock.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/cog.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/copy.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/download.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/ellipsis-vertical.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/eye.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/factory.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/file-text.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/flask-conical.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/globe.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/history.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/layers.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/layout-dashboard.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/lock-open.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/lock.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/log-out.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/package.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/pen-line.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/plus.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/printer.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/receipt.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/refresh-cw.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/rotate-ccw.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/scale.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/search.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/settings.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/shield-alert.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/shield-check.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/sliders-horizontal.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/smartphone.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trash-2.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trending-down.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/trending-up.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/upload.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/users.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/wallet.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/icons/x.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.511.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

export default App.default;

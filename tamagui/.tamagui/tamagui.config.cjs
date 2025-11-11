var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/tamagui.config.ts
var tamagui_config_exports = {};
__export(tamagui_config_exports, {
  config: () => config
});
module.exports = __toCommonJS(tamagui_config_exports);
var import_core = require("@tamagui/core");
var config = (0, import_core.createTamagui)({
  tokens: (0, import_core.createTokens)({
    size: {
      sm: 38,
      md: 46,
      lg: 60
    },
    space: {
      sm: 15,
      md: 20,
      lg: 25
    },
    radius: {
      sm: 4,
      md: 8,
      lg: 12
    }
  }),
  themes: {
    light: {
      background: "#fff",
      color: "#000"
    },
    // define a Button sub-theme, see the Themes docs for more
    light_Button: {
      background: "#ccc",
      backgroundPress: "#bbb",
      // darker background on press
      backgroundHover: "#ddd",
      // lighter background on hover
      color: "#222"
    }
  }
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  config
});

/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/getUrl.js */ \"./node_modules/css-loader/dist/runtime/getUrl.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);\n// Imports\n\n\n\nvar ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ./fonts/AlanSans-Light.woff */ \"./src/fonts/AlanSans-Light.woff\"), __webpack_require__.b);\nvar ___CSS_LOADER_URL_IMPORT_1___ = new URL(/* asset import */ __webpack_require__(/*! ./fonts/AlanSans-Light.woff2 */ \"./src/fonts/AlanSans-Light.woff2\"), __webpack_require__.b);\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\nvar ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);\nvar ___CSS_LOADER_URL_REPLACEMENT_1___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_1___);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `@font-face {\n  font-family: \"Alan Sans\";\n  src:\n    url(${___CSS_LOADER_URL_REPLACEMENT_0___}) format(\"woff\"),\n    url(${___CSS_LOADER_URL_REPLACEMENT_1___}) format(\"woff2\");\n  font-display: swap;\n  font-weight: 400;\n  font-style: normal;\n}\n\n:root {\n  color-scheme: light;\n  --canvas: #f2f0e8;\n  --surface: #fffefa;\n  --surface-soft: #f7f7f1;\n  --ink: #20332c;\n  --muted: #64736a;\n  --primary: #20594b;\n  --primary-hover: #17473c;\n  --accent: #c97b4b;\n  --border: #d9dfd7;\n  --success: #38745b;\n  --success-soft: #edf5ef;\n  --danger: #a33e36;\n  --danger-soft: #fff2ef;\n  --disabled-bg: #eceee9;\n  --disabled-ink: #7d8981;\n  --focus: #c56c3e;\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nbody {\n  min-width: 320px;\n  margin: 0;\n  background: var(--canvas);\n  color: var(--ink);\n  font-family: \"Alan Sans\", sans-serif;\n  line-height: 1.5;\n}\n\nmain.page-shell {\n  display: grid;\n  grid-template-columns: minmax(240px, 0.78fr) minmax(0, 1.5fr);\n  width: min(1120px, calc(100% - 64px));\n  min-height: 640px;\n  margin: 48px auto;\n  overflow: hidden;\n  background: var(--surface);\n  border: 1px solid #dfe2d9;\n  border-radius: 16px;\n  box-shadow: 0 18px 48px rgb(34 53 44 / 8%);\n}\n\n.intro-panel {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  padding: clamp(2rem, 4vw, 3.5rem);\n  overflow: hidden;\n  background: var(--primary);\n  color: #fffefa;\n}\n\n.intro-panel::after {\n  position: absolute;\n  right: -72px;\n  bottom: 76px;\n  width: 210px;\n  height: 210px;\n  border: 1px solid rgb(255 254 250 / 12%);\n  border-radius: 50%;\n  content: \"\";\n  pointer-events: none;\n}\n\n.intro-kicker,\n.form-overline,\n.intro-index {\n  margin: 0;\n  font-size: 0.72rem;\n  font-weight: 600;\n  letter-spacing: 0.13em;\n  text-transform: uppercase;\n}\n\n.intro-kicker {\n  display: flex;\n  align-items: center;\n  gap: 0.65rem;\n  color: #d8e6db;\n}\n\n.intro-kicker span {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #e6ad70;\n}\n\n.intro-panel h1 {\n  max-width: 8ch;\n  margin: 4.5rem 0 1.1rem;\n  font-size: clamp(2.4rem, 4.2vw, 3.6rem);\n  font-weight: 400;\n  letter-spacing: -0.045em;\n  line-height: 1.05;\n}\n\n.intro-copy {\n  max-width: 31ch;\n  margin: 0;\n  color: #d5e0d9;\n  font-size: 1rem;\n}\n\n.intro-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.85rem;\n  margin-top: 2.5rem;\n  padding-top: 1.15rem;\n  border-top: 1px solid rgb(255 254 250 / 23%);\n}\n\n.intro-note-rule {\n  flex: 0 0 18px;\n  height: 2px;\n  margin-top: 0.65rem;\n  background: #e6ad70;\n}\n\n.intro-note p {\n  max-width: 23ch;\n  margin: 0;\n  color: #d5e0d9;\n  font-size: 0.88rem;\n}\n\n.intro-index {\n  margin-top: 2.2rem;\n  color: #d5e0d9;\n}\n\n.intro-index span {\n  padding: 0 0.4rem;\n  color: #e6ad70;\n}\n\n.signup-form {\n  display: flex;\n  flex-direction: column;\n  gap: 1.35rem;\n  min-width: 0;\n  margin: 0;\n  padding: clamp(1.5rem, 4vw, 3.5rem);\n  background: var(--surface);\n}\n\n.form-header {\n  padding-bottom: 0.2rem;\n}\n\n.form-overline {\n  display: flex;\n  justify-content: space-between;\n  gap: 1rem;\n  color: var(--muted);\n}\n\n.form-overline p {\n  margin: 0;\n}\n\n.form-overline p:last-child span {\n  color: var(--accent);\n}\n\n.form-header h2 {\n  margin: 0.75rem 0 0.2rem;\n  font-size: clamp(1.75rem, 3vw, 2.25rem);\n  font-weight: 400;\n  letter-spacing: -0.035em;\n  line-height: 1.15;\n}\n\n.form-intro {\n  margin: 0;\n  color: var(--muted);\n  font-size: 0.92rem;\n}\n\n.fieldset {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 1rem ;\n  min-width: 0;\n  margin: 0;\n  padding: 1.1rem 0 0;\n  border: 0;\n  border-top: 1px solid var(--border);\n}\n\n.fieldset legend {\n  /* float: none; */\n  width: auto;\n  margin: 0 0 0.9rem;\n  padding: 0;\n  color: var(--ink);\n  font-size: 0.96rem;\n  font-weight: 600;\n}\n\n.fieldset > legend:not(.visually-hidden) {\n  grid-column: 1 / -1;\n}\n\n.fieldset legend.visually-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  margin: -1px;\n  padding: 0;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n.fieldset legend span {\n  margin-right: 0.55rem;\n  color: var(--accent);\n  font-size: 0.7rem;\n  letter-spacing: 0.09em;\n}\n\n.fieldset label {\n  display: block;\n  min-width: 0;\n  color: var(--ink);\n  font-size: 0.86rem;\n  font-weight: 600;\n}\n\n.field-label {\n  display: flex;\n  align-items: baseline;\n  gap: 0.2rem;\n}\n\n.required-mark {\n  color: var(--accent);\n  font-weight: 600;\n}\n\n.fieldset input:not([type=\"radio\"], [type=\"checkbox\"]),\n.fieldset select {\n  display: block;\n  width: 100%;\n  min-width: 0;\n  height: 48px;\n  margin-top: 0.4rem;\n  padding: 0.65rem 0.8rem;\n  border: 1px solid var(--border);\n  border-radius: 7px;\n  background-color: var(--surface);\n  color: var(--ink);\n  font: inherit;\n  font-size: 0.94rem;\n  font-weight: 400;\n  transition:\n    border-color 150ms ease,\n    box-shadow 150ms ease,\n    background-color 150ms ease;\n}\n\n.fieldset input::placeholder {\n  color: #89958d;\n  opacity: 1;\n}\n\n.fieldset select {\n  appearance: none;\n  padding-right: 2.75rem;\n  background-image:\n    linear-gradient(45deg, transparent 50%, var(--muted) 50%),\n    linear-gradient(135deg, var(--muted) 50%, transparent 50%);\n  background-repeat: no-repeat;\n  background-position:\n    calc(100% - 18px) 50%,\n    calc(100% - 13px) 50%;\n  background-size: 5px 5px;\n}\n\n.fieldset select::-ms-expand {\n  display: none;\n}\n\n.fieldset select:open {\n  border-color: var(--primary);\n}\n\n.fieldset :is(input, select)[aria-invalid=\"true\"],\n.fieldset :is(input, select):user-invalid {\n  border-color: var(--danger);\n  background-color: var(--danger-soft);\n}\n\n.fieldset :is(input, select)[aria-invalid=\"false\"],\n.fieldset :is(input, select):user-valid {\n  border-color: var(--success);\n  background-color: var(--success-soft);\n}\n\n.fieldset :is(input, select):focus-visible,\n.signup-form button:focus-visible {\n  outline: 3px solid var(--focus);\n  outline-offset: 3px;\n  box-shadow: 0 0 0 2px var(--surface);\n}\n\n.exceptional {\n  display: block;\n}\n\n.form-group {\n  min-width: 0;\n}\n\n.tel-wrapper {\n  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);\n  gap: 1rem;\n  padding-top: 0;\n  border-top: 0;\n}\n\n.tel-wrapper legend {\n  margin-bottom: 0.75rem;\n}\n\n.error {\n  display: none;\n  color: var(--danger);\n  font-size: 0.8rem;\n  font-weight: 400;\n  line-height: 1.4;\n}\n\n.error:not(:empty) {\n  display: block;\n  margin-top: 0.4rem;\n  padding: 0.45rem 0.65rem;\n  border-left: 2px solid var(--danger);\n  background: var(--danger-soft);\n}\n\n.checkbox {\n  grid-template-columns: 1fr;\n  gap: 0.8rem;\n}\n\n.choice-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.65rem;\n}\n\n.fieldset .choice-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.55rem;\n  min-height: 42px;\n  padding: 0.55rem 0.75rem;\n  border: 1px solid var(--border);\n  border-radius: 7px;\n  background: var(--surface-soft);\n  cursor: pointer;\n  font-weight: 400;\n  transition:\n    border-color 150ms ease,\n    background-color 150ms ease;\n}\n\n.choice-label:focus-within {\n  border-color: var(--primary);\n  background: var(--success-soft);\n}\n\n.fieldset input[type=\"radio\"],\n.fieldset input[type=\"checkbox\"] {\n  width: 17px;\n  height: 17px;\n  margin: 0;\n  accent-color: var(--primary);\n  cursor: pointer;\n}\n\n.fieldset .terms-label {\n  justify-self: start;\n  border-color: transparent;\n  background: transparent;\n  padding-left: 0;\n}\n\n.checkbox > .error {\n  margin-top: -0.3rem;\n}\n\n.signup-form > button {\n  width: 100%;\n  min-height: 50px;\n  margin: 0.2rem 0 0;\n  padding: 0.8rem 1.2rem;\n  border: 1px solid var(--primary);\n  border-radius: 7px;\n  background: var(--primary);\n  color: #fffefa;\n  font: inherit;\n  font-size: 0.96rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition:\n    background-color 150ms ease,\n    border-color 150ms ease,\n    transform 150ms ease;\n}\n\n.signup-form > button:hover {\n  border-color: var(--primary-hover);\n  background: var(--primary-hover);\n}\n\n.signup-form > button:active {\n  transform: translateY(1px);\n}\n\n.signup-form :is(input, select, button):disabled {\n  border-color: #dfe3dd;\n  background-color: var(--disabled-bg);\n  color: var(--disabled-ink);\n  cursor: not-allowed;\n  opacity: 0.75;\n}\n\n.form-error {\n  display: none;\n  color: var(--danger);\n  font-size: 0.88rem;\n}\n\n.form-error:not(:empty) {\n  display: block;\n  margin-top: -0.8rem;\n  text-align: center;\n}\n\n.visually-hidden {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n.dialogWrapper {\n  display: contents;\n}\n\ndialog.dialogClass:not([open]) {\n  display: none;\n}\n\n.dialogClass {\n  position: fixed;\n  inset: 0;\n  display: grid;\n  justify-items: center;\n  gap: 0.6rem;\n  width: min(420px, calc(100vw - 32px));\n  max-width: calc(100vw - 32px);\n  height: fit-content;\n  max-height: calc(100dvh - 32px);\n  margin: auto;\n  padding: clamp(1.5rem, 5vw, 2.25rem);\n  overflow: auto;\n  border: 1px solid var(--border);\n  border-radius: 14px;\n  background: var(--surface);\n  color: var(--ink);\n  box-shadow: 0 20px 60px rgb(22 39 31 / 18%);\n  text-align: center;\n}\n\n.dialogClass::backdrop {\n  background: rgb(24 39 32 / 48%);\n}\n\n.bigImage {\n  display: block;\n  width: 76px;\n  height: 92px;\n  object-fit: contain;\n}\n\n.bigtext {\n  margin: 0.2rem 0 0;\n  font-size: 1.45rem;\n  font-weight: 400;\n  letter-spacing: -0.02em;\n}\n\n.dialog-copy {\n  max-width: 30ch;\n  margin: 0 0 0.8rem;\n  color: var(--muted);\n  font-size: 0.92rem;\n}\n\n.dialog-close {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.55rem;\n  min-height: 42px;\n  padding: 0.55rem 0.9rem;\n  border: 1px solid var(--border);\n  border-radius: 7px;\n  background: var(--surface-soft);\n  color: var(--ink);\n  font: inherit;\n  font-size: 0.9rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.dialog-close:hover {\n  border-color: var(--primary);\n  background: var(--success-soft);\n}\n\n.dialog-close img {\n  width: 14px;\n  height: 14px;\n  object-fit: contain;\n}\n\n.dialog-close:focus-visible {\n  outline: 3px solid var(--focus);\n  outline-offset: 3px;\n}\n\n@media (max-width: 900px) {\n  main.page-shell {\n    grid-template-columns: minmax(215px, 0.72fr) minmax(0, 1.4fr);\n    width: min(100% - 40px, 760px);\n    margin: 28px auto;\n  }\n\n  .intro-panel {\n    padding: 2rem 1.5rem;\n  }\n\n  .signup-form {\n    padding: 2rem 1.5rem;\n  }\n}\n\n@media (max-width: 680px) {\n  main.page-shell {\n    grid-template-columns: minmax(0, 1fr);\n    width: min(100% - 28px, 560px);\n    margin: 14px auto;\n    border-radius: 12px;\n  }\n\n  .intro-panel {\n    min-height: 250px;\n    padding: 1.5rem;\n  }\n\n  .intro-panel h1 {\n    max-width: 14ch;\n    margin-top: 2.3rem;\n    font-size: clamp(2.1rem, 9vw, 2.75rem);\n  }\n\n  .intro-copy {\n    max-width: 46ch;\n    font-size: 0.92rem;\n  }\n\n  .intro-note {\n    margin-top: 1.4rem;\n  }\n\n  .intro-index {\n    display: none;\n  }\n\n  .signup-form {\n    gap: 1.15rem;\n    padding: 1.5rem;\n  }\n}\n\n@media (max-width: 460px) {\n  body {\n    min-width: 320px;\n  }\n\n  main.page-shell {\n    width: calc(100% - 20px);\n  }\n\n  .signup-form {\n    padding: 1.25rem 1rem;\n  }\n\n  .fieldset:not(.tel-wrapper) {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .tel-wrapper {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .form-overline {\n    font-size: 0.64rem;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    scroll-behavior: auto !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://form-validation-project/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://form-validation-project/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/getUrl.js"
/*!********************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/getUrl.js ***!
  \********************************************************/
(module) {

eval("{\n\nmodule.exports = function (url, options) {\n  if (!options) {\n    options = {};\n  }\n  if (!url) {\n    return url;\n  }\n  url = String(url.__esModule ? url.default : url);\n\n  // If url is already wrapped in quotes, remove them\n  if (/^['\"].*['\"]$/.test(url)) {\n    url = url.slice(1, -1);\n  }\n  if (options.hash) {\n    url += options.hash;\n  }\n\n  // Should url be wrapped?\n  // See https://drafts.csswg.org/css-values-3/#urls\n  if (/[\"'() \\t\\n]|(%20)/.test(url) || options.needQuotes) {\n    return \"\\\"\".concat(url.replace(/\"/g, '\\\\\"').replace(/\\n/g, \"\\\\n\"), \"\\\"\");\n  }\n  return url;\n};\n\n//# sourceURL=webpack://form-validation-project/./node_modules/css-loader/dist/runtime/getUrl.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://form-validation-project/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://form-validation-project/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://form-validation-project/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://form-validation-project/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://form-validation-project/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://form-validation-project/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://form-validation-project/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://form-validation-project/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _highFive_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./highFive.svg */ \"./src/highFive.svg\");\n/* harmony import */ var _closeBtn_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../closeBtn.svg */ \"./closeBtn.svg\");\n/* harmony import */ var _validators_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./validators.js */ \"./src/validators.js\");\n\n\n\n\n\nconst Form = document.getElementById(\"signup-form\");\nconst email = document.getElementById(\"email\");\nconst firstName = document.getElementById(\"firstname\");\nconst lastName = document.getElementById(\"lastname\");\nconst countryCode = document.getElementById(\"countryCode\");\nconst telephone = document.getElementById(\"tel\");\nconst country = document.getElementById(\"country\");\nconst Postcode = document.getElementById(\"PostCode\");\nconst password = document.getElementById(\"password\");\nconst confirmPassword = document.getElementById(\"confirmPassword\");\nconst checkboxWrapper = document.getElementById(\"checkbox\");\nconst femaleCheckbox = document.getElementById(\"female\");\nconst maleCheckbox = document.getElementById(\"male\");\nconst termsCheckbox = document.getElementById(\"terms\");\nconst submitButton = document.getElementById(\"btn-submit\");\nconst dialogWrapper = document.querySelector(\".dialogWrapper\");\n(0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.updatePhonePlaceholder)(countryCode, telephone);\nlastName.addEventListener(\"input\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateLastName)(lastName);\n});\nfirstName.addEventListener(\"input\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateFirstName)(firstName);\n});\nemail.addEventListener(\"input\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateEmail)(email);\n});\ncountryCode.addEventListener(\"change\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.updatePhonePlaceholder)(countryCode, telephone);\n  if (telephone.value !== \"\") {\n    (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validatePhoneNumber)(telephone, countryCode);\n  }\n});\ntelephone.addEventListener(\"input\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validatePhoneNumber)(telephone, countryCode);\n});\ncountry.addEventListener(\"change\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateCountry)(country);\n  if (Postcode.value !== \"\") {\n    (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validatePostalCode)(country, Postcode);\n  }\n});\nPostcode.addEventListener(\"input\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validatePostalCode)(country, Postcode);\n});\npassword.addEventListener(\"input\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validatePassword)(password);\n});\nconfirmPassword.addEventListener(\"input\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateConfirmPassword)(password, confirmPassword);\n});\nmaleCheckbox.addEventListener(\"change\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateCheckbox)(\n    checkboxWrapper,\n    maleCheckbox,\n    femaleCheckbox,\n    termsCheckbox,\n  );\n});\nfemaleCheckbox.addEventListener(\"change\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateCheckbox)(\n    checkboxWrapper,\n    maleCheckbox,\n    femaleCheckbox,\n    termsCheckbox,\n  );\n});\ntermsCheckbox.addEventListener(\"change\", () => {\n  (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateCheckbox)(\n    checkboxWrapper,\n    maleCheckbox,\n    femaleCheckbox,\n    termsCheckbox,\n  );\n});\n\nconst dialog = document.createElement(\"dialog\");\nconst image = document.createElement(\"img\");\nconst text = document.createElement(\"h2\");\nconst description = document.createElement(\"p\");\nconst closeIcon = document.createElement(\"img\");\nconst closeLabel = document.createElement(\"span\");\nconst closeButton = document.createElement(\"button\");\ncloseIcon.src = _closeBtn_svg__WEBPACK_IMPORTED_MODULE_2__;\ncloseIcon.alt = \"\";\ncloseIcon.setAttribute(\"aria-hidden\", \"true\");\ndialog.classList.add(\"dialogClass\");\ndialog.setAttribute(\"aria-labelledby\", \"dialog-message\");\nimage.classList.add(\"bigImage\");\nimage.setAttribute(\"aria-hidden\", \"true\");\nimage.src = _highFive_svg__WEBPACK_IMPORTED_MODULE_1__;\nimage.alt = \"\";\ntext.classList.add(\"bigtext\");\ntext.id = \"dialog-message\";\ntext.textContent = \"You’re all set.\";\ndescription.classList.add(\"dialog-copy\");\ndescription.textContent = \"Your form was submitted successfully.\";\ncloseButton.classList.add(\"dialog-close\");\ncloseButton.type = \"button\";\ncloseLabel.textContent = \"Close\";\ncloseButton.append(closeIcon, closeLabel);\ncloseButton.addEventListener(\"click\", () => {\n  dialog.close();\n  Form.reset();\n});\ndialog.append(image, text, description, closeButton);\ndialogWrapper.append(dialog);\n\nForm.addEventListener(\"submit\", (event) => {\n  let message;\n  event.preventDefault();\n  const isValidEmail = (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateEmail)(email);\n  const isValidCountry = (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateCountry)(country);\n  const isValidPostalCode = (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validatePostalCode)(country, Postcode);\n  const isValidPassword = (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validatePassword)(password);\n  const isValidConfirmPassword = (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateConfirmPassword)(\n    password,\n    confirmPassword,\n  );\n  const isValidCheckbox = (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateCheckbox)(\n    checkboxWrapper,\n    maleCheckbox,\n    femaleCheckbox,\n    termsCheckbox,\n  );\n  const isValidFirstName = (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateFirstName)(firstName);\n  const isValidLastName = (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validateLastName)(lastName);\n  const isValidPhoneNumber = (0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.validatePhoneNumber)(telephone, countryCode);\n\n  if (\n    isValidEmail &&\n    isValidCountry &&\n    isValidPostalCode &&\n    isValidPassword &&\n    isValidConfirmPassword &&\n    isValidCheckbox &&\n    isValidFirstName &&\n    isValidLastName &&\n    isValidPhoneNumber\n  ) {\n    message = \"Form submitted successfully!\";\n    dialog.showModal();\n  } else {\n    message = \"Please correct the errors in the form before submitting.\";\n  }\n\n  ;(0,_validators_js__WEBPACK_IMPORTED_MODULE_3__.renderFieldsetError)(submitButton, message);\n});\n\n\n//# sourceURL=webpack://form-validation-project/./src/index.js?\n}");

/***/ },

/***/ "./src/rules.js"
/*!**********************!*\
  !*** ./src/rules.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   digitsCheck: () => (/* binding */ digitsCheck),\n/* harmony export */   nameRegex: () => (/* binding */ nameRegex),\n/* harmony export */   postalRules: () => (/* binding */ postalRules)\n/* harmony export */ });\nconst nameRegex = /^[a-zA-Z\\s'-]+$/;\r\n\r\nconst postalRules = {\r\n  NG: {\r\n    regex: /^\\d{6}$/,\r\n    example: \"100001 (6 digits)\",\r\n  },\r\n\r\n  GH: {\r\n    regex: /^[A-Z]{2}-\\d{3}-\\d{4}$/i,\r\n    example: \"GA-183-8164\",\r\n  },\r\n\r\n  SA: {\r\n    regex: /^\\d{4}$/,\r\n    example: \"2000 (4 digits)\",\r\n  },\r\n\r\n  US: {\r\n    regex: /^\\d{5}(-\\d{4})?$/,\r\n    example: \"12345 or 12345-6789\",\r\n  },\r\n\r\n  GB: {\r\n    regex: /^[A-Z]{1,2}\\d[A-Z\\d]?\\s*\\d[A-Z]{2}$/i,\r\n    example: \"SW1A 1AA\",\r\n  },\r\n\r\n  CH: {\r\n    regex: /^\\d{6}$/,\r\n    example: \"100000 (6 digits)\",\r\n  },\r\n\r\n  DE: {\r\n    regex: /^\\d{5}$/,\r\n    example: \"10115 (5 digits)\",\r\n  },\r\n};\r\n\r\nconst digitsCheck = /[^\\d\\s()-]/;\r\n\r\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://form-validation-project/./src/rules.js?\n}");

/***/ },

/***/ "./src/validators.js"
/*!***************************!*\
  !*** ./src/validators.js ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderFieldsetError: () => (/* binding */ renderFieldsetError),\n/* harmony export */   updatePhonePlaceholder: () => (/* binding */ updatePhonePlaceholder),\n/* harmony export */   validateCheckbox: () => (/* binding */ validateCheckbox),\n/* harmony export */   validateConfirmPassword: () => (/* binding */ validateConfirmPassword),\n/* harmony export */   validateCountry: () => (/* binding */ validateCountry),\n/* harmony export */   validateEmail: () => (/* binding */ validateEmail),\n/* harmony export */   validateFirstName: () => (/* binding */ validateFirstName),\n/* harmony export */   validateLastName: () => (/* binding */ validateLastName),\n/* harmony export */   validatePassword: () => (/* binding */ validatePassword),\n/* harmony export */   validatePhoneNumber: () => (/* binding */ validatePhoneNumber),\n/* harmony export */   validatePostalCode: () => (/* binding */ validatePostalCode)\n/* harmony export */ });\n/* harmony import */ var _rules_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./rules.js */ \"./src/rules.js\");\n\n\nfunction renderFieldsetError(inputElement, message) {\n  const isInput = inputElement.tagName === \"INPUT\";\n  const isSelect = inputElement.tagName === \"SELECT\";\n\n  if (\n    (isInput || isSelect) &&\n    inputElement.type !== \"radio\" &&\n    inputElement.type !== \"checkbox\"\n  ) {\n    inputElement.setAttribute(\"aria-invalid\", message ? \"true\" : \"false\");\n  }\n\n  const errorSpan = document.getElementById(`${inputElement.id}-error`);\n  if (errorSpan) errorSpan.textContent = message;\n}\n\nfunction validateEmail(email) {\n  email.setCustomValidity(\"\");\n  const validity = email.validity;\n  let message = \"\";\n\n  if (validity.valueMissing) {\n    message = \"Email address is required.\";\n  } else if (validity.typeMismatch) {\n    message = \"Please enter a valid email address (e.g., alex@example.com).\";\n  } else if (validity.tooShort) {\n    message = `Email address should be at least ${email.minLength} characters, yours is ${email.value.length} characters`;\n  }\n  email.setCustomValidity(message);\n  renderFieldsetError(email, message);\n  return validity.valid;\n}\n\nfunction validateCountry(country) {\n  country.setCustomValidity(\"\");\n  const validity = country.validity;\n  let message = \"\";\n\n  if (validity.valueMissing) {\n    message = \"Please select your country\";\n  }\n\n  renderFieldsetError(country, message);\n  country.setCustomValidity(message);\n  return validity.valid;\n}\n\nfunction validatePostalCode(country, Postcode) {\n  Postcode.setCustomValidity(\"\");\n  const selectedCountry = country.value;\n  const rule = _rules_js__WEBPACK_IMPORTED_MODULE_0__.postalRules[selectedCountry];\n\n  let message = \"\";\n\n  if (!selectedCountry) {\n    message = \"Please select your country first.\";\n  } else if (!rule) {\n    message =\n      \"Postal code validation is not available for the selected country.\";\n  } else if (Postcode.validity.valueMissing) {\n    message = \"Postal code is required.\";\n  } else {\n    const postalRule = new RegExp(rule.regex);\n    if (!postalRule.test(Postcode.value)) {\n      message = `Please enter a valid ${selectedCountry} Postal Code (e.g., ${rule[\"example\"]}).`;\n    }\n  }\n  Postcode.setCustomValidity(message);\n  renderFieldsetError(Postcode, message);\n  return Postcode.validity.valid;\n}\n\nfunction validatePassword(password) {\n  password.setCustomValidity(\"\");\n  const validity = password.validity;\n  let message = \"\";\n\n  if (validity.valueMissing) {\n    message = \"Password is required.\";\n  } else if (validity.tooShort) {\n    const currentLength = password.value.length;\n    const remaining = 8 - currentLength;\n    const charWord = remaining === 1 ? \"character\" : \"characters\";\n\n    message = `Passwords should be at least 8 characters long. Yours is ${currentLength} long; you need ${remaining} more ${charWord}.`;\n  }\n\n  password.setCustomValidity(message);\n  renderFieldsetError(password, message);\n  return validity.valid;\n}\n\nfunction validateConfirmPassword(password, confirmPassword) {\n  confirmPassword.setCustomValidity(\"\");\n  const validity = confirmPassword.validity;\n  let message = \"\";\n\n  if (validity.valueMissing) {\n    message = \"Please confirm your password.\";\n  } else if (password.value !== confirmPassword.value) {\n    message = \"Passwords do not match.\";\n  }\n\n  confirmPassword.setCustomValidity(message);\n  renderFieldsetError(confirmPassword, message);\n  return validity.valid;\n}\n\nfunction validateCheckbox(\n  checkboxWrapper,\n  maleCheckbox,\n  femaleCheckbox,\n  termsCheckbox,\n) {\n  maleCheckbox.setCustomValidity(\"\");\n  termsCheckbox.setCustomValidity(\"\");\n  let message = \"\";\n\n  if (!femaleCheckbox.checked && !maleCheckbox.checked) {\n    message = \"Please select your gender.\";\n    maleCheckbox.setCustomValidity(message);\n  }\n\n  if (termsCheckbox.validity.valueMissing) {\n    message = \"You must agree to the terms and conditions.\";\n    termsCheckbox.setCustomValidity(message);\n  }\n\n  renderFieldsetError(termsCheckbox, message);\n  return message === \"\";\n}\n\nfunction validateFirstName(firstName) {\n  firstName.setCustomValidity(\"\");\n  const currentLength = firstName.value.length;\n  const remaining = 3 - currentLength;\n  const charWord = remaining === 1 ? \"letter\" : \"letters\";\n  let message = \"\";\n\n  if (firstName.validity.valueMissing) {\n    message = \"First name is required.\";\n  } else if (firstName.validity.tooShort) {\n    message = `First name should be at least 3 characters long. Yours is ${currentLength} long; you need ${remaining} more ${charWord}.`;\n  } else if (!_rules_js__WEBPACK_IMPORTED_MODULE_0__.nameRegex.test(firstName.value)) {\n    message =\n      \"First name can only contain letters, spaces, hyphens, and apostrophes.\";\n  }\n\n  firstName.setCustomValidity(message);\n  renderFieldsetError(firstName, message);\n  return firstName.validity.valid;\n}\n\nfunction validateLastName(lastName) {\n  lastName.setCustomValidity(\"\");\n  const currentLength = lastName.value.length;\n  const remaining = 3 - currentLength;\n  const charWord = remaining === 1 ? \"letter\" : \"letters\";\n  let message = \"\";\n\n  if (lastName.validity.valueMissing) {\n    message = \"Last name is required.\";\n  } else if (lastName.validity.tooShort) {\n    message = `Last name should be at least 3 characters long. Yours is ${currentLength} long; you need ${remaining} more ${charWord}.`;\n  } else if (!_rules_js__WEBPACK_IMPORTED_MODULE_0__.nameRegex.test(lastName.value)) {\n    message =\n      \"Last name can only contain letters, spaces, hyphens, and apostrophes.\";\n  }\n\n  lastName.setCustomValidity(message);\n  renderFieldsetError(lastName, message);\n  return lastName.validity.valid;\n}\n\nfunction updatePhonePlaceholder(countryCode, telephone) {\n  const selectedOption = countryCode.options[countryCode.selectedIndex];\n  telephone.placeholder = selectedOption.dataset.placeholder || \"\";\n}\n\nfunction validatePhoneNumber(telephone, countryCode) {\n  telephone.setCustomValidity(\"\");\n  let message = \"\";\n  const selectedOption = countryCode.options[countryCode.selectedIndex];\n  const minDigits = Number(selectedOption.dataset.min);\n  const maxDigits = Number(selectedOption.dataset.max);\n  const digitsOnly = telephone.value.replace(/\\D/g, \"\");\n\n  if (telephone.validity.valueMissing) {\n    message = \"Phone number is required.\";\n  } else if (_rules_js__WEBPACK_IMPORTED_MODULE_0__.digitsCheck.test(telephone.value)) {\n    message =\n      \"Phone number can only contain digits, spaces, parentheses, and hyphens.\";\n  } else if (digitsOnly.length < minDigits || digitsOnly.length > maxDigits) {\n    message =\n      minDigits === maxDigits\n        ? `Phone number must be exactly ${minDigits} digits long.`\n        : `Phone number must be between ${minDigits} and ${maxDigits} digits long.`;\n  }\n  telephone.setCustomValidity(message);\n  renderFieldsetError(telephone, message);\n  return telephone.validity.valid;\n}\n\n;\n\n\n//# sourceURL=webpack://form-validation-project/./src/validators.js?\n}");

/***/ },

/***/ "./closeBtn.svg"
/*!**********************!*\
  !*** ./closeBtn.svg ***!
  \**********************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"34a403aaf7d9b423c7fa.svg\";\n\n//# sourceURL=webpack://form-validation-project/./closeBtn.svg?\n}");

/***/ },

/***/ "./src/fonts/AlanSans-Light.woff"
/*!***************************************!*\
  !*** ./src/fonts/AlanSans-Light.woff ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"a3b89599dfd45f1ebfd5.woff\";\n\n//# sourceURL=webpack://form-validation-project/./src/fonts/AlanSans-Light.woff?\n}");

/***/ },

/***/ "./src/fonts/AlanSans-Light.woff2"
/*!****************************************!*\
  !*** ./src/fonts/AlanSans-Light.woff2 ***!
  \****************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"806ae146645f1f0bbb2d.woff2\";\n\n//# sourceURL=webpack://form-validation-project/./src/fonts/AlanSans-Light.woff2?\n}");

/***/ },

/***/ "./src/highFive.svg"
/*!**************************!*\
  !*** ./src/highFive.svg ***!
  \**************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"2f4ce4846569eb0581f4.svg\";\n\n//# sourceURL=webpack://form-validation-project/./src/highFive.svg?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			const currentScript = document.currentScript;
/******/ 			if (!currentScript || /^script$/i.test(currentScript.tagName)) {
/******/ 				scriptUrl = currentScript?.src;
/******/ 				if (!scriptUrl) {
/******/ 					const scripts = document.getElementsByTagName("script");
/******/ 					let i = scripts.length;
/******/ 					while (i && (!scriptUrl || !/^https?:/.test(scriptUrl))) scriptUrl = scripts[--i].src;
/******/ 				}
/******/ 			}
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// no installed chunks
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;
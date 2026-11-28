// =====================================================================
//  Ironwood: extra default prefs for the "znver1" build
//  (Lenovo ThinkPad E485: Ryzen 2000U "Raven Ridge", Radeon Vega graphics)
//
//  This file is appended to device-prefs.js when the package is built
//  for this CPU target, so it only lists what differs. A pref set here
//  replaces the same pref from device-prefs.js.
//  These are defaults only; users can still change them in about:config.
// =====================================================================

// ---- Graphics / video ----------------------------------------------
// Nothing changed: hardware rendering and VA-API stay switched on, as in
// device-prefs.js. On Vega graphics, VA-API video decoding comes from
// Mesa (package mesa-va-drivers), not from the Intel drivers; check with
// `vainfo` after installing it.
// Raven Ridge's video block (VCN 1.0) decodes H.264, HEVC and VP9 but
// NOT AV1, so AV1 stays off as in device-prefs.js.

// ---- Memory ----------------------------------------------------------
// The E485 usually has 8-16 GB RAM, part of which goes to the Vega GPU.
pref("browser.cache.memory.capacity", 524288);    // 512 MB RAM cache (KB)
// Unload tabs that have not been used for a while when memory runs low.
pref("browser.tabs.unloadOnLowMemory", true);

// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// ✅ Required for Expo SDK 53 (fix ctx error)
config.transformer.unstable_allowRequireContext = true;

// ✅ Add NativeWind support
module.exports = withNativeWind(config, { input: './global.css' });

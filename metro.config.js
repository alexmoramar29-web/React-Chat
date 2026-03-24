const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(dirname);

module.exports = withNativeWind(config, {input: path.resolve(dirname, 'src/global.css')});
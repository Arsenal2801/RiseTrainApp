module.exports = {
  preset: "react-native",
  setupFilesAfterEnv: ["@testing-library/jest-native/extend-expect"],
  testEnvironment: "jsdom",
  transformIgnorePatterns: [
    "node_modules/(?!(jest-)?react-native|@react-native|@react-navigation|@react-native-community|@react-native-picker|@react-native-async-storage|@react-native-firebase|@react-native-masked-view|@react-native-segmented-control|@react-native-clipboard|@react-native-safe-area-context|@react-native-status-bar|@react-native-vector-icons|@react-native-reanimated|@react-native-svg|@react-native-gesture-handler|@react-native-material|@react-native-google-signin|@react-native-device-info|@react-native-camera|@react-native-image-picker|@react-native-share|@react-native-screens|@react-native-modal|@react-native-picker|@react-native-community/async-storage|@react-native-community/netinfo|@react-native-community/viewpager|@react-native-community/slider|@react-native-community/datetimepicker|@react-native-community/cameraroll|@react-native-community/checkbox|@react-native-community/progress-bar-android|@react-native-community/progress-view|@react-native-community/push-notification-ios|@react-native-community/toolbar-android|@react-native-community/viewpager|@react-native-community/webview|@react-native-community/segmented-control)",
  ],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
};

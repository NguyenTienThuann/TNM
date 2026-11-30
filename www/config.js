// Bản đóng gói APK: chạy hoàn toàn ngoại tuyến nên KHÔNG chứa key Goong (APK có thể bị giải nén và đọc).
window.USER_CONFIG = {
  OFFLINE_MODE: 'only',
  QUIET: true,                                  // true: ẩn các chú thích kỹ thuật (ngoại tuyến, OpenStreetMap...); đặt false để hiện lại
  OFFLINE_GRAPH_URLS: ['data/roads.bin?v=1']    // chỉ có bản thô trong APK
};

const vision = await FilesetResolver.forVisionTasks(
  // path/to/wasm/root
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
);
const faceLandmarker = await faceLandmarker.createFromOptions(vision, {
  baseOptions: {
    modelAssetPath: "./face_landmarker.task",
  },
  runningMode,
});

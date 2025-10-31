const express = require("express");
const multer = require("multer");
const tf = require("@tensorflow/tfjs");
const cocoSsd = require("@tensorflow-models/coco-ssd");
const path = require("path");
const fs = require("fs");
const { createCanvas, loadImage } = require("canvas"); // <- add this

const app = express();
const PORT = 5000;

const upload = multer({ dest: "uploads/" });

let model;

(async () => {
  model = await cocoSsd.load();
  console.log("✅ COCO-SSD model loaded on backend");
})();

app.post("/detect", upload.single("image"), async (req, res) => {
  try {
    const imagePath = path.join(__dirname, req.file.path);

    const image = await loadImage(imagePath); // load image using canvas
    const canvas = createCanvas(image.width, image.height);
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0);

    const imageTensor = tf.browser.fromPixels(canvas); // convert to tensor

    const predictions = await model.detect(imageTensor);

    fs.unlinkSync(imagePath);
    res.json(predictions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Detection failed" });
  }
});

app.use(express.static(path.join(__dirname, "../frontend")));

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

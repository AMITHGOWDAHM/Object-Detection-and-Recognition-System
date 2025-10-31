const fs = require("fs");
const path = require("path");
const tf = require("@tensorflow/tfjs-node");
const cocoSsd = require("@tensorflow-models/coco-ssd");

let model;

// Load model once at startup
(async () => {
  model = await cocoSsd.load();
  console.log("✅ COCO-SSD model loaded");
})();

exports.detectObjects = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No image uploaded" });

    const imagePath = path.join(__dirname, "..", req.file.path);
    const imageBuffer = fs.readFileSync(imagePath);
    const imageTensor = tf.node.decodeImage(imageBuffer);

    const predictions = await model.detect(imageTensor);

    fs.unlinkSync(imagePath); // delete uploaded image
    res.json(predictions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Detection failed" });
  }
};

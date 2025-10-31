const express = require('express');
const multer = require('multer');
const cors = require('cors');
const app = express();
app.use(cors());

const upload = multer({ dest: 'uploads/' });

app.post('/detect', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  // TODO: run detection model on req.file.path
  const detectedObjects = [
    { x: 50, y: 60, width: 120, height: 80, label: 'cat' }
  ];

  res.json(detectedObjects);
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));

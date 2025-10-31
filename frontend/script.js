const fileInput = document.getElementById("imageUpload");
const detectBtn = document.getElementById("detectBtn");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let uploadedImage;

fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  uploadedImage = file;

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);
  };
});

detectBtn.addEventListener("click", async () => {
  if (!uploadedImage) return alert("Please upload an image first!");

  const formData = new FormData();
  formData.append("image", uploadedImage);

  try {
    const response = await fetch("/detect", {
      method: "POST",
      body: formData,
    });

    const predictions = await response.json();
    console.log(predictions);

    // Draw bounding boxes
    predictions.forEach(pred => {
      const [x, y, width, height] = pred.bbox;
      ctx.beginPath();
      ctx.rect(x, y, width, height);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "red";
      ctx.fillStyle = "red";
      ctx.stroke();
      ctx.fillText(
        `${pred.class} (${Math.round(pred.score * 100)}%)`,
        x,
        y > 10 ? y - 5 : 10
      );
    });

  } catch (err) {
    console.error(err);
    alert("Object detection failed.");
  }
});

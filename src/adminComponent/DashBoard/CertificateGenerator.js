export function generateCertificate(name, activity) {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 600;
  const ctx = canvas.getContext("2d");

  // background
  ctx.fillStyle = "#fefefe";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#444";
  ctx.lineWidth = 5;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  ctx.font = "28px Arial";
  ctx.fillStyle = "#222";
  ctx.textAlign = "center";
  ctx.fillText("Certificate of Participation", canvas.width / 2, 150);

  ctx.font = "20px Arial";
  ctx.fillText(`This certifies that`, canvas.width / 2, 220);

  ctx.font = "bold 24px Arial";
  ctx.fillText(name, canvas.width / 2, 270);

  ctx.font = "20px Arial";
  ctx.fillText(`has successfully participated in`, canvas.width / 2, 320);
  ctx.fillText(activity, canvas.width / 2, 360);

  ctx.font = "16px Arial";
  ctx.fillText(
    `Date: ${new Date().toLocaleDateString()}`,
    canvas.width / 2,
    420
  );

  // export as image
  const link = document.createElement("a");
  link.download = `${name}_certificate.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

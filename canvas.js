  const canvas = document.getElementById("canvas1");
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "blue";
  ctx.fillRect(50, 50, 100, 75); // x, y, Breite, Höhe

  ctx.strokeStyle = "red";
ctx.strokeRect(30, 30, 80, 50);
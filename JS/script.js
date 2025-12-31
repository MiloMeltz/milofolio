function show(id) {
    // ซ่อนเนื้อหาทั้งหมด
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    // แสดงอันที่เลือก
    document.getElementById(id).classList.add('active');
  }

  // cursor effect
  const cursor = document.querySelector(".cursor");

let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    currentX += (mouseX - currentX) * 0.20; // ยิ่งน้อย ยิ่งช้า
    currentY += (mouseY - currentY) * 0.20;

    cursor.style.left = currentX + "px";
    cursor.style.top  = currentY + "px";

    requestAnimationFrame(animate);
}

animate();
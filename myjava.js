const nav = document.getElementById('nav');
const toggleBtn = document.getElementById('togglebtn');

toggleBtn.addEventListener("click", () => {
    nav.classList.toggle('collapsed');
});


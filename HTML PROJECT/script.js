// Button alert
document.getElementById("heroBtn").addEventListener("click", () => {
    alert("Welcome! Let's build something amazing 🚀");
});

// Scroll Animation
const elements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

elements.forEach(el => observer.observe(el));
// Dark mode toggle
document.getElementById("darkModeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

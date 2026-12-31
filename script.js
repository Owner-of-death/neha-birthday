// The seven YouTube videos are embedded directly in index.html.
// This small script adds a subtle entrance effect as sections enter view.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.video-card, .message').forEach(el => observer.observe(el));

// Simple fade-in animation when page loads
window.addEventListener('load', function() {
    gsap.from('h1', {
        opacity: 0,
        y: -50,
        duration: 1,
        ease: 'power2.out'
    });
});
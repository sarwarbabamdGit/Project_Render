document.addEventListener('DOMContentLoaded', () => {
    // Add hover effect for glass cards
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Simple fade-in animation for content
    const content = document.querySelector('.content');
    content.style.opacity = '0';
    content.style.transition = 'opacity 0.6s ease-out';

    setTimeout(() => {
        content.style.opacity = '1';
    }, 100);
});

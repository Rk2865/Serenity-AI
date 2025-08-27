// Mobile menu toggle
document.getElementById('menu-toggle').addEventListener('click', function() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
});

// Mood selection
const moodOptions = document.querySelectorAll('.mood-option');
moodOptions.forEach(option => {
    option.addEventListener('click', function() {
        moodOptions.forEach(opt => opt.classList.remove('bg-lavender', 'text-midnight-blue'));
        this.classList.add('bg-lavender', 'text-midnight-blue');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('color-toggle-button');
    const card = document.getElementById('my-card');

    toggleButton.addEventListener('click', () => {
        card.classList.toggle('toggled-color');
    });
});

const newsletterForm = document.querySelector('#newsletter-form');
const formMessage = document.querySelector('#form-message');

newsletterForm.addEventListener('submit', function (event) {
    event.preventDefault();

    formMessage.textContent = 'Demo only — no mailing list connected.';
});

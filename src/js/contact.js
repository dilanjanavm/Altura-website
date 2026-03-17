import Toastify from 'toastify-js';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const btnSubmit = document.getElementById('btn-submit-contact');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    btnSubmit.disabled = true;
    btnSubmit.innerHTML =
      'Sending... <i class="ph ph-spinner text-xl animate-spin" aria-hidden="true"></i>';

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        form
          .querySelectorAll('input, textarea, select')
          .forEach((element) => (element.disabled = true));
        btnSubmit.disabled = true;
        btnSubmit.innerHTML =
          'Message sent <i class="ph ph-check text-xl" aria-hidden="true"></i>';
        Toastify({
          text: '✅ Thank you! Your message has been sent successfully.',
          duration: 5000,
          close: true,
          gravity: 'top', // `top` or `bottom`
          position: 'center', // `left`, `center` or `right`
          stopOnFocus: true, // Prevents dismissing of toast on hover
          style: {
            background: 'linear-gradient(to right, #00b09b, #96c93d)',
          },
        }).showToast();
      } else {
        btnSubmit.disabled = false;
        btnSubmit.innerHTML =
          'Send Message <i class="ph ph-arrow-right text-xl" aria-hidden="true"></i>';
        Toastify({
          text: 'Oops! Something went wrong. Please try again.',
          duration: 5000,
          close: true,
          gravity: 'top', // `top` or `bottom`
          position: 'center', // `left`, `center` or `right`
          stopOnFocus: true, // Prevents dismissing of toast on hover
          style: {
            background: 'linear-gradient(to right, #ff4b4b, #ff0000)',
          },
        }).showToast();
      }
    } catch (error) {
      btnSubmit.disabled = false;
      btnSubmit.innerHTML =
        'Send Message <i class="ph ph-arrow-right text-xl" aria-hidden="true"></i>';
      Toastify({
        text: 'There was an error submitting the form.',
        duration: 5000,
        close: true,
        gravity: 'top', // `top` or `bottom`
        position: 'center', // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
          background: 'linear-gradient(to right, #ff4b4b, #ff0000)',
        },
      }).showToast();
    }
  });
});

/* ============================================
   FTE — Form Validation
   Contact form client-side validation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: {
      el: document.getElementById('field-name'),
      validate: (val) => val.trim().length >= 2,
      message: 'Veuillez entrer votre nom (minimum 2 caractères).'
    },
    email: {
      el: document.getElementById('field-email'),
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      message: 'Veuillez entrer une adresse email valide.'
    },
    subject: {
      el: document.getElementById('field-subject'),
      validate: (val) => val.trim().length >= 3,
      message: 'Veuillez entrer un objet (minimum 3 caractères).'
    },
    message: {
      el: document.getElementById('field-message'),
      validate: (val) => val.trim().length >= 10,
      message: 'Votre message doit contenir au moins 10 caractères.'
    }
  };

  // Real-time validation
  Object.values(fields).forEach(field => {
    if (!field.el) return;
    
    field.el.addEventListener('blur', () => {
      validateField(field);
    });

    field.el.addEventListener('input', () => {
      const group = field.el.closest('.form-group');
      if (group && group.classList.contains('error')) {
        validateField(field);
      }
    });
  });

  function validateField(field) {
    const group = field.el.closest('.form-group');
    const errorEl = group.querySelector('.form-error');
    
    if (!field.validate(field.el.value)) {
      group.classList.add('error');
      if (errorEl) errorEl.textContent = field.message;
      return false;
    } else {
      group.classList.remove('error');
      return true;
    }
  }

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    Object.values(fields).forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    if (isValid) {
      // Show success message
      const successEl = document.querySelector('.form-success');
      if (successEl) {
        successEl.classList.add('show');
        form.reset();
        
        // Hide after 5 seconds
        setTimeout(() => {
          successEl.classList.remove('show');
        }, 5000);
      }

      // In production, this would send to a backend or mailto
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      console.log('Form submitted:', data);
    }
  });
});

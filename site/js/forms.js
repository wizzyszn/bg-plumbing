export function initForms() {
  document.querySelectorAll('form.form').forEach(form => {
    const status = form.querySelector('.form__status');
    const submit = form.querySelector('[type="submit"]');
    const validate = field => {
      let message = '';
      if (!field.value.trim()) message = 'Please complete this field.';
      else if (field.type === 'email' && !field.validity.valid) message = 'Enter a valid email address.';
      else if (field.type === 'tel' && field.value.replace(/\D/g, '').length < 10) message = 'Enter a phone number with at least 10 digits.';
      field.setAttribute('aria-invalid', String(Boolean(message)));
      const error = document.getElementById(`${field.id}-error`);
      if (error) error.textContent = message;
      return !message;
    };
    const fields = [...form.querySelectorAll('[required]')];
    fields.forEach(field => field.addEventListener('blur', () => validate(field)));
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (form.elements.website.value) return;
      const validity = fields.map(validate);
      if (validity.includes(false)) {
        fields[validity.indexOf(false)].focus();
        status.textContent = 'Please check the highlighted fields.';
        return;
      }
      const values = Object.fromEntries(new FormData(form));
      const payload = {
        toEmail: 'bgplumbing77@gmail.com', nombre: values.name, lastname: values.lastName,
        email: values.email, asunto: `Service request from ${values.name} ${values.lastName}`,
        phone: values.phone, address: values.address, service: values.service,
        mensaje: values.message || 'No extra information', color: '1', waytocontact: 'Email',
        img: 'https://firebasestorage.googleapis.com/v0/b/interscopemediacrm.appspot.com/o/Clientes%2FavLBoKr8a0mEGxyXLi9E%2FavLBoKr8a0mEGxyXLi9E_whiteLogo.gif?alt=media&token=64e8cb73-bca3-4e0d-9e54-c87c85b885c9'
      };
      const originalLabel = submit.innerHTML;
      submit.style.minWidth = `${submit.getBoundingClientRect().width}px`;
      submit.disabled = true;
      submit.textContent = 'Sending…';
      status.textContent = 'Sending your request…';
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(form.action, {
          method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(payload), signal: controller.signal
        });
        if (!response.ok) throw new Error('Request failed');
        status.textContent = 'Your request was accepted by our messaging service. For urgent help, call 650-481-5246.';
        form.reset();
        fields.forEach(field => field.removeAttribute('aria-invalid'));
      } catch {
        status.textContent = 'We couldn’t send your request. Your details are still here. Please call 650-481-5246 or email bgplumbing77@gmail.com.';
      } finally {
        clearTimeout(timeout);
        submit.disabled = false;
        submit.innerHTML = originalLabel;
      }
    });
  });
}

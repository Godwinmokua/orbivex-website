/* Orbivex Technologies – Contact Form Validation, Service Preselection & AJAX Submission */
(function () {
  'use strict';

  const form = document.getElementById('inquiryForm');
  if (!form) return;

  const serviceSelect = document.getElementById('service');
  const statusBox = document.getElementById('formStatus');
  const whatsappBtn = document.getElementById('continueWhatsAppBtn');
  const submitBtn = document.getElementById('submitInquiryBtn');

  // Preselect service from URL query parameter (?service=...)
  const params = new URLSearchParams(window.location.search);
  const preService = params.get('service');
  if (preService && serviceSelect) {
    const normalized = preService.trim().toLowerCase();
    Array.from(serviceSelect.options).forEach(function (opt) {
      if (opt.value.toLowerCase() === normalized) {
        serviceSelect.value = opt.value;
      }
    });
  }

  function showStatus(type, message) {
    if (!statusBox) return;
    statusBox.className = 'form-status ' + type;
    statusBox.textContent = message;
  }

  function collectFormData() {
    return {
      name: form.fullName.value.trim(),
      company: form.companyName.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      subject: form.subject.value.trim(),
      service: form.service.value,
      budget: form.budget.value,
      message: form.message.value.trim(),
      privacy: form.privacy.checked,
      csrf_token: form.csrf_token ? form.csrf_token.value : '',
      website: form.website ? form.website.value : ''
    };
  }

  function validateClient(data) {
    if (!data.name) return 'Please enter your full name.';
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return 'Please enter a valid email address.';
    if (!data.phone || data.phone.length < 7) return 'Please enter a valid phone number.';
    if (!data.subject) return 'Please enter a subject.';
    if (!data.service) return 'Please select a service.';
    if (!data.message || data.message.length < 10) return 'Please provide a brief description of your project or inquiry (at least 10 characters).';
    if (!data.privacy) return 'Please agree to the Privacy Policy before submitting.';
    return null;
  }

  // Continue via WhatsApp button (separate from email submission)
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function () {
      const data = collectFormData();
      window.OrbivexWhatsApp.openWithMessage({
        name: data.name || '[Customer Name]',
        email: data.email || '[Customer Email]',
        phone: data.phone || '[Customer Phone]',
        company: data.company || '[Company Name]',
        service: data.service || 'General Inquiry',
        message: data.message || '[Customer Message]'
      });
    });
  }

  // Email submission via backend/send-inquiry.php
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const data = collectFormData();
    const validationError = validateClient(data);

    if (validationError) {
      showStatus('error', validationError);
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Inquiry...';
    }

    try {
      const payload = new URLSearchParams();
      Object.keys(data).forEach(function (key) {
        payload.append(key, data[key]);
      });

      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          'Accept': 'application/json'
        },
        body: payload.toString()
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'We could not send your inquiry right now. Please try again or contact us via WhatsApp.');
      }

      showStatus(
        'success',
        'Thank you, ' + data.name + '! Your inquiry has been sent to Orbivex Technologies. We have also emailed an acknowledgment to ' + data.email + '. Our team will respond shortly.'
      );
      form.reset();
    } catch (err) {
      showStatus(
        'error',
        err.message || 'Unable to send your inquiry at the moment. Please try again or use the WhatsApp button.'
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Inquiry';
      }
    }
  });
})();
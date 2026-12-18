/* Orbivex Technologies – Dynamic WhatsApp Inquiry Builder */
(function () {
  'use strict';

  const WHATSAPP_NUMBER = '254747691046';
  const BASE_URL = 'https://wa.me/' + WHATSAPP_NUMBER;

  function buildWhatsAppMessage(data) {
    const name = (data.name || 'Not provided').trim();
    const email = (data.email || 'Not provided').trim();
    const phone = (data.phone || 'Not provided').trim();
    const company = (data.company || 'Not provided').trim();
    const service = (data.service || 'General Inquiry').trim();
    const message = (data.message || 'I would like more information about your services.').trim();

    return (
      'Hello Orbivex Technologies,\n\n' +
      'I would like to inquire about your ' + service + ' services.\n\n' +
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      'Phone: ' + phone + '\n' +
      'Company: ' + company + '\n\n' +
      'Inquiry:\n' + message + '\n\n' +
      'I would appreciate more information about your services.\n\n' +
      'Thank you.'
    );
  }

  window.OrbivexWhatsApp = {
    number: WHATSAPP_NUMBER,
    baseUrl: BASE_URL,
    buildMessage: buildWhatsAppMessage,
    openWithMessage: function (data) {
      const text = buildWhatsAppMessage(data);
      const url = BASE_URL + '?text=' + encodeURIComponent(text);
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };
})();
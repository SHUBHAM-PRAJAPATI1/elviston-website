'use strict';
const contact = window.ELVISTON_CONTACT || {};
const whatsapp = document.getElementById('whatsapp');
const calling = document.getElementById('call-sales');
const phone = document.getElementById('phone');
const destination = document.getElementById('destination');
const deliveryDate = document.getElementById('date');
const status = document.getElementById('formstatus');
const hasWhatsApp = /^[1-9][0-9]{7,14}$/.test(contact.whatsapp || '');
const hasCalling = /^\+[1-9][0-9]{7,14}$/.test(contact.calling || '');
function validateDetails() {
  const digits = phone.value.replace(/[\s()+-]/g, '');
  phone.setCustomValidity(/^(?:[6-9][0-9]{9}|91[6-9][0-9]{9})$/.test(digits) ? '' : 'Enter a valid 10-digit Indian mobile number, optionally with +91.');
  const other = city.value === 'Other';
  document.getElementById('destination-field').hidden = !other;
  destination.required = other;
  for (const id of ['name', 'company', 'destination']) {
    const field = document.getElementById(id);
    field.setCustomValidity(field.required && !field.value.trim() ? 'Please complete this field.' : '');
  }
  const now = new Date();
  deliveryDate.min = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
}
f.addEventListener('input', validateDetails);
f.addEventListener('change', validateDetails);
validateDetails();
whatsapp.disabled = !hasWhatsApp;
calling.disabled = !hasCalling;
if (hasCalling) calling.textContent = 'Call ' + contact.calling;
if (/^\+[1-9][0-9]{7,14}$/.test(contact.alternateCalling || '')) {
  const alternateCalling = document.createElement('a');
  alternateCalling.id = 'call-sales-alternate';
  alternateCalling.className = 'btn outline';
  alternateCalling.href = 'tel:' + contact.alternateCalling;
  alternateCalling.textContent = 'Call ' + contact.alternateCalling;
  calling.insertAdjacentElement('afterend', alternateCalling);
}
document.getElementById('contact-status').textContent = hasWhatsApp && hasCalling
  ? 'Send your prepared enquiry on WhatsApp, or call sales separately.'
  : hasCalling ? 'Call sales for assistance. WhatsApp enquiries will be available soon; you can prepare, copy and save your enquiry.'
  : 'Contact routing is temporarily unavailable. You can prepare, copy and save your enquiry.';
whatsapp.addEventListener('click', () => {
  validateDetails();
  if (!hasWhatsApp || !f.reportValidity() || !result.classList.contains('show')) return;
  const message = document.getElementById('enquiry-text').value;
  window.open('https://wa.me/' + contact.whatsapp + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  status.textContent = 'Continue in WhatsApp and press Send. This website cannot confirm whether your message was sent.';
});
calling.addEventListener('click', () => {
  if (hasCalling) window.location.href = 'tel:' + contact.calling;
});

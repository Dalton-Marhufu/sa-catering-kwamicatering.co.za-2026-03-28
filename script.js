const form = document.getElementById('quoteForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name') || 'Client';
  const eventType = data.get('eventType') || 'event';
  const guests = data.get('guests') || 'TBC';
  const notes = data.get('notes') || 'No extra notes added yet.';

  note.textContent = `${name}, your enquiry preview for a ${eventType.toLowerCase()} (${guests} guests) is ready: “Hi Kwami Catering, I’d love a quote. ${notes}”.`;
});

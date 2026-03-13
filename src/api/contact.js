// simple mock API module for sending contact messages
export async function sendContact(form) {
  // in a real application this would POST to a backend endpoint
  // e.g. return fetch('/api/contact', { method:'POST', body:JSON.stringify(form) });
  console.log('contact request', form);
  // simulate network latency
  return new Promise((res) => setTimeout(() => res({ ok: true }), 500));
}

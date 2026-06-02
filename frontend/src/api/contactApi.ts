import type { ContactPayload } from '../types/contact';

const BASE = import.meta.env.VITE_API_URL || '/api';

export async function submitContact(payload: ContactPayload): Promise<{ message: string }> {
  const res = await fetch(`${BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Failed to send message');
  }
  return res.json();
}

export async function improveContactMessage(message: string): Promise<{ text: string }> {
  const res = await fetch(`${BASE}/assistant/improve-message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || 'Failed to improve message');
  }
  return data;
}

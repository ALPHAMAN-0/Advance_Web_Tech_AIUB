import axios from 'axios';

// The address of the NestJS backend. The lab uses port 4000.
// Set NEXT_PUBLIC_API_URL to use another address (see the README).
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

// One Axios instance for the whole app, so the address is written in one place.
export const api = axios.create({
  baseURL: API_URL,
});

// Turns the error from a failed Axios call into a list of texts for the screen.
export function getErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError(error)) {
    // The backend answered with an error status such as 400 or 404.
    // NestJS puts the reason in "message": one text, or an array of texts
    // when several validation rules failed.
    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message;
    if (typeof message === 'string') return [message];

    // No answer at all: the backend is not running or cannot be reached.
    if (!error.response) {
      return [`Cannot reach the backend at ${API_URL}. Is it running?`];
    }
  }

  return ['Something went wrong. Please try again.'];
}

// Says if one of the backend messages is about this field. The backend starts a
// validation message with the field name, for example "price must be a positive number".
export function hasFieldError(errors: string[], field: string): boolean {
  return errors.some((message) => message.startsWith(field));
}

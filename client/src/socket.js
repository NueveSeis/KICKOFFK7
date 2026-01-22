import io from 'socket.io-client';

// In a real mobile scenario, 'localhost' on the phone points to the phone itself.
// We need the computer's IP. For now, we'll try to guess based on window.location
// If run locally on same machine, window.location.hostname works.
// We hardcode the port 3000 where our server runs.

// In production (same domain), we can just use relative path or window.location.origin
// In dev, we might be on port 5173 talking to 3000.
const isDev = import.meta.env.DEV;
const SERVER_URL = isDev ? "http://192.168.0.181:3000" : "/";

export const socket = io(SERVER_URL);
export const API_URL = isDev ? "http://192.168.0.181:3000" : "";

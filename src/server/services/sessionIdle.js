// Sign-out after inactivity. The browser signs the user out after SESSION_IDLE_MINUTES (default 50)
// without mouse, keyboard or touch activity, and reports activity to the server about once a minute
// while the user is active. The server is the safety net: it cancels the session if it has heard
// nothing for the same time plus a short grace period.
const DEFAULT_IDLE_MINUTES = 50;
const SERVER_GRACE_MS = 2 * 60 * 1000;
// Record activity at most this often, so ordinary page loads do not write to the database each time.
const ACTIVITY_WRITE_MS = 30 * 1000;

function idleMinutes() {
  const value = Number.parseInt(process.env.SESSION_IDLE_MINUTES, 10);
  return Number.isInteger(value) && value >= 5 && value <= 480 ? value : DEFAULT_IDLE_MINUTES;
}

function serverIdleLimitMs() {
  return idleMinutes() * 60 * 1000 + SERVER_GRACE_MS;
}

module.exports = { idleMinutes, serverIdleLimitMs, ACTIVITY_WRITE_MS };

// role-guard.js
// Simple frontend guard to protect dashboard pages based on stored user role.
(function () {
  function getSession() {
    try {
      const raw = localStorage.getItem('placementor_session');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  // Page can set window.ALLOWED_ROLES = ['recruiter'] for example
  const allowed = window.ALLOWED_ROLES || [];
  if (!allowed.length) return; // nothing to enforce

  const session = getSession();
  if (!session || !session.user || !session.user.role || !allowed.includes(session.user.role)) {
    // Not authorized client-side
    alert('Access denied: you do not have permission to view this page.');
    window.location.href = '/';
  }
})();

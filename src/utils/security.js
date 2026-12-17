// src/utils/security.js — Security utilities for InvestMentor

/**
 * Sanitize user input to prevent XSS attacks
 * NOTE: Only use for displaying in non-React contexts.
 * React's JSX already escapes output by default.
 */
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
    '`': '&#96;',
  };
  return input.replace(/[&<>"'/`]/g, (char) => map[char]);
};

/**
 * Validate email format
 */
export const validateEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * Returns { valid: boolean, errors: string[] }
 */
export const validatePassword = (password) => {
  const errors = [];
  if (password.length < 8) errors.push('Minimal 8 karakter');
  if (!/[A-Z]/.test(password)) errors.push('Minimal 1 huruf besar');
  if (!/[a-z]/.test(password)) errors.push('Minimal 1 huruf kecil');
  if (!/[0-9]/.test(password)) errors.push('Minimal 1 angka');
  return { valid: errors.length === 0, errors };
};

/**
 * Get password strength score (0-4)
 */
export const getPasswordStrength = (password) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(score, 4);
};

/**
 * Decode JWT payload without external library (for expiry check only)
 * WARNING: This does NOT verify the signature — that must be done server-side
 * Handles URL-safe base64 encoding used in JWT tokens
 */
export const decodeTokenPayload = (token) => {
  try {
    if (!token || typeof token !== 'string') return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    // Handle URL-safe base64: replace - with + and _ with /
    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    // Add padding if needed
    const padding = base64.length % 4;
    if (padding) {
      base64 += '='.repeat(4 - padding);
    }

    const payload = JSON.parse(atob(base64));
    return payload;
  } catch {
    return null;
  }
};

/**
 * Check if a JWT token has expired
 * Tokens without exp claim are treated as EXPIRED (secure default)
 */
export const isTokenExpired = (token) => {
  if (!token || typeof token !== 'string') return true;

  const payload = decodeTokenPayload(token);
  // No valid payload or no expiry claim = treat as expired (secure default)
  if (!payload || !payload.exp) return true;

  // Add 10-second buffer to account for clock skew
  return Date.now() >= (payload.exp * 1000) - 10000;
};

/**
 * Simple client-side rate limiter
 */
export const createRateLimiter = (maxAttempts = 5, windowMs = 60000) => {
  const attempts = [];
  
  return () => {
    const now = Date.now();
    while (attempts.length > 0 && now - attempts[0] > windowMs) {
      attempts.shift();
    }
    if (attempts.length >= maxAttempts) {
      return {
        allowed: false,
        retryAfter: Math.ceil((attempts[0] + windowMs - now) / 1000),
      };
    }
    attempts.push(now);
    return { allowed: true, retryAfter: 0 };
  };
};

/**
 * Sanitize object — recursively sanitize all string values
 */
export const sanitizeObject = (obj) => {
  if (typeof obj === 'string') return sanitizeInput(obj);
  if (Array.isArray(obj)) return obj.map(sanitizeObject);
  if (obj && typeof obj === 'object') {
    return Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [key, sanitizeObject(value)])
    );
  }
  return obj;
};

/**
 * Securely clear all authentication data
 */
export const clearAuthData = () => {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('user');
  sessionStorage.clear();
};

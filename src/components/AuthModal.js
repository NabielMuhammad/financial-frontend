import React, { useState, useEffect } from 'react';
import { X, Eye, EyeOff, Shield } from 'lucide-react';
import { validateEmail, validatePassword, getPasswordStrength, createRateLimiter } from '../utils/security';

// Rate limiter: max 5 attempts per 60 seconds
const authLimiter = createRateLimiter(5, 60000);

const AuthModal = ({ isOpen, type, onClose, onSubmit, onSwitchType }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    setErrors({});
    setSubmitError('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  }, [isOpen, type]);

  const validateField = (field, value) => {
    const newErrors = { ...errors };

    switch (field) {
      case 'email':
        if (value && !validateEmail(value)) {
          newErrors.email = 'Format email tidak valid';
        } else {
          delete newErrors.email;
        }
        break;
      case 'password':
        if (type === 'register' && value) {
          const passValid = validatePassword(value);
          if (!passValid.valid) {
            newErrors.password = passValid.errors;
          } else {
            delete newErrors.password;
          }
        }
        break;
      case 'confirmPassword':
        if (value && value !== formData.password) {
          newErrors.confirmPassword = 'Password tidak cocok';
        } else {
          delete newErrors.confirmPassword;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setSubmitError('');
    // Validate on change for register mode
    if (type === 'register') {
      validateField(field, value);
    }
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthLabels = ['', 'Lemah', 'Sedang', 'Kuat', 'Sangat Kuat'];
  const strengthColors = ['bg-dark-700', 'bg-accent-rose', 'bg-accent-amber', 'bg-accent-emerald', 'bg-accent-emerald'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    // Rate limit check
    const limitResult = authLimiter();
    if (!limitResult.allowed) {
      setSubmitError(`Terlalu banyak percobaan. Coba lagi dalam ${limitResult.retryAfter} detik.`);
      return;
    }

    // Validate email
    if (!validateEmail(formData.email)) {
      setSubmitError('Format email tidak valid');
      return;
    }

    // Registration validations
    if (type === 'register') {
      if (!formData.name.trim()) {
        setSubmitError('Nama harus diisi');
        return;
      }
      const passValid = validatePassword(formData.password);
      if (!passValid.valid) {
        setSubmitError('Password: ' + passValid.errors.join(', '));
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setSubmitError('Password tidak cocok');
        return;
      }
    }

    setIsLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      setSubmitError(error.message || 'Terjadi kesalahan. Coba lagi.');
    }
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass-card p-8 max-w-md w-full animate-scale-in relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-dark-400 hover:text-white hover:bg-white/10 transition-all"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 rounded-xl bg-accent-blue/10">
            <Shield className="h-6 w-6 text-accent-blue" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">
              {type === 'login' ? 'Selamat Datang' : 'Buat Akun'}
            </h2>
            <p className="text-dark-500 text-sm">
              {type === 'login' ? 'Masuk ke akun Anda' : 'Daftar untuk memulai'}
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {submitError && (
          <div className="mb-4 p-3 rounded-lg bg-accent-rose/10 border border-accent-rose/20 text-accent-rose text-sm animate-fade-in">
            {submitError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          {type === 'register' && (
            <div>
              <label className="block text-dark-400 text-sm font-medium mb-1.5">Nama</label>
              <input
                type="text"
                placeholder="Nama lengkap"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="input-glow w-full"
                required
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-dark-400 text-sm font-medium mb-1.5">Email</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={(e) => validateField('email', e.target.value)}
              className={`input-glow w-full ${errors.email ? 'border-accent-rose/50 focus:border-accent-rose' : ''}`}
              required
            />
            {errors.email && (
              <p className="text-accent-rose text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-dark-400 text-sm font-medium mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Minimal 8 karakter"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className="input-glow w-full pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300 transition-colors"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {/* Password Strength (Register only) */}
            {type === 'register' && formData.password && (
              <div className="mt-2">
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                        passwordStrength >= level ? strengthColors[passwordStrength] : 'bg-dark-700'
                      }`}
                    />
                  ))}
                </div>
                <p className={`text-xs ${
                  passwordStrength <= 1 ? 'text-accent-rose' :
                  passwordStrength === 2 ? 'text-accent-amber' :
                  'text-accent-emerald'
                }`}>
                  {strengthLabels[passwordStrength]}
                </p>
                {errors.password && Array.isArray(errors.password) && (
                  <ul className="mt-1 space-y-0.5">
                    {errors.password.map((err, i) => (
                      <li key={i} className="text-xs text-dark-500">• {err}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Confirm Password */}
          {type === 'register' && (
            <div>
              <label className="block text-dark-400 text-sm font-medium mb-1.5">Konfirmasi Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Ulangi password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  className={`input-glow w-full pr-10 ${errors.confirmPassword ? 'border-accent-rose/50' : ''}`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-accent-rose text-xs mt-1">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn-glow w-full py-3.5 text-center mt-6 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Memproses...
              </span>
            ) : (
              type === 'login' ? 'Masuk' : 'Buat Akun'
            )}
          </button>
        </form>

        {/* Switch Type */}
        <div className="text-center mt-6">
          <button
            onClick={() => onSwitchType(type === 'login' ? 'register' : 'login')}
            className="text-accent-blue hover:text-accent-cyan transition-colors text-sm"
          >
            {type === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Masuk'}
          </button>
        </div>

        {/* Demo Credentials */}
        {type === 'login' && (
          <div className="mt-5 glass-card-light p-4">
            <p className="text-sm text-dark-400">
              <span className="text-accent-blue font-medium">Demo Account:</span>
              <br />
              Email: <span className="text-dark-300">demo@example.com</span>
              <br />
              Password: <span className="text-dark-300">password</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
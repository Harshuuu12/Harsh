import React, { useState } from 'react';

const Login = () => {
  const [view, setView] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (view === 'signup') {
      const { fullName, email, password, confirmPassword } = form;
      if (!fullName || !email || !password || !confirmPassword) {
        alert('Please fill in all fields.');
        return;
      }
      if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
      }
      alert('Signup successful!');
      // Proceed with signup API call
    }

    if (view === 'login') {
      const { email, password } = form;
      if (!email || !password) {
        alert('Please enter email and password.');
        return;
      }
      alert('Login successful!');
      // Proceed with login API call
    }

    if (view === 'forgot') {
      const { email } = form;
      if (!email) {
        alert('Please enter your email.');
        return;
      }
      alert('Reset link sent!');
      // Proceed with reset password API call
    }
  };

  const renderForm = () => {
    switch (view) {
      case 'signup':
        return (
          <>
            <h2 className="text-2xl font-bold text-center mb-4">Sign Up</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                className="input"
                value={form.fullName}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="input"
                value={form.email}
                onChange={handleChange}
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="input"
                value={form.password}
                onChange={handleChange}
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="input"
                value={form.confirmPassword}
                onChange={handleChange}
              />
              <button type="submit" className="btn-primary">Sign Up</button>
            </form>
            <p className="text-sm text-center mt-4">
              Already have an account?{' '}
              <span className="link" onClick={() => { setView('login'); setForm({}); }}>Login</span>
            </p>
          </>
        );

      case 'forgot':
        return (
          <>
            <h2 className="text-2xl font-bold text-center mb-4">Forgot Password</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="input"
                value={form.email}
                onChange={handleChange}
              />
              <button type="submit" className="btn-primary">Reset Password</button>
            </form>
            <p className="text-sm text-center mt-4">
              Remembered your password?{' '}
              <span className="link" onClick={() => { setView('login'); setForm({}); }}>Login</span>
            </p>
          </>
        );

      default: // login
        return (
          <>
            <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="input"
                value={form.email}
                onChange={handleChange}
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="input"
                value={form.password}
                onChange={handleChange}
              />
              <button type="submit" className="btn-primary">Login</button>
            </form>
            <div className="text-sm text-center mt-4 space-y-2">
              <p>
                Don't have an account?{' '}
                <span className="link" onClick={() => { setView('signup'); setForm({}); }}>Sign Up</span>
              </p>
              <p>
                Forgot password?{' '}
                <span className="link" onClick={() => { setView('forgot'); setForm({}); }}>Reset</span>
              </p>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        {renderForm()}
      </div>
    </div>
  );
};

export default Login;

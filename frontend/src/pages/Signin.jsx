import React, { useState } from 'react';
import { ShipWheelIcon, EyeIcon, EyeOffIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { signUp } from '../lib/api.js';

const Signin = () => {
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      queryClient.invalidateQueries(['authUser']);
      alert('Signup successful!');
    },
    onError: (err) => {
      console.error(err);
      alert('Signup failed. Try again.');
    },
  });

  const handleSignup = (e) => {
    e.preventDefault();
    mutate(signupData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 p-4 sm:p-6 md:p-8" data-theme="forest">
      {/* 🔹 Container width reduced from max-w-5xl → max-w-3xl */}
      <div className="max-w-3xl w-full border border-primary/25 flex flex-col lg:flex-row mx-auto bg-base-100 rounded-2xl shadow-xl overflow-hidden">
        
        {/* LEFT SECTION */}
        <div className="w-full lg:w-1/2 p-6 sm:p-8 flex flex-col justify-center">
          <div className="mb-4 flex items-center gap-2">
            <ShipWheelIcon className="h-9 w-9 text-primary/70" />
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
              TalkEasy
            </span>
          </div>

          {error && <p className="alert alert-error mb-4">{error.message}</p>}

          <form onSubmit={handleSignup} className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-primary/70">Create an Account</h2>
              <p className="text-md opacity-70">Join TalkEasy — your effortless path to fluency!</p>
            </div>

            {/* Full Name */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Full Name</span>
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="input input-bordered w-full"
                value={signupData.fullName}
                onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                required
              />
            </div>

            {/* Email */}
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="example@example.com"
                className="input input-bordered w-full"
                value={signupData.email}
                onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                required
              />
            </div>

            {/* Password */}
            <div className="form-control w-full relative">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="At least 6 characters"
                className="input input-bordered w-full pr-10"
                value={signupData.password}
                onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-11 text-gray-500 hover:text-primary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
              </button>
            </div>

            {/* Terms */}
            <div className="form-control">
              <label className="label cursor-pointer justify-start gap-2">
                <input type="checkbox" className="checkbox checkbox-primary" required />
                <span className="text-sm text-gray-600">I agree to the Terms and Conditions</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary w-full py-3 text-white"
              disabled={isPending}
            >
              {isPending ? 'Loading...' : 'Sign Up'}
            </button>

            {error && <p className="text-red-500 text-sm text-center">{error.message}</p>}

            <div className="flex justify-center gap-1">
              <span className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-primary hover:underline">
                  Login
                </Link>
              </span>
            </div>
          </form>
        </div>

        {/* RIGHT SECTION */}
        <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary/20 to-secondary/30 items-center justify-center">
          <img
            src="/Video call-bro.png"
            alt="TalkEasy Illustration"
            className="w-3/4 h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Signin;

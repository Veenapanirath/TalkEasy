

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShipWheelIcon } from 'lucide-react'


import useLogin from '../Hooks/useLogin'

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  })


  // const { mutate: loginmutation, isLoading, error } = useMutation({
  //   mutationFn: login,
  //   onSuccess: () => {
  //     queryClient.invalidateQueries(['authUser'])
  //     toast.success('Login successful! 🎉')   // ✅ Show success toast
  //   },
  //   onError: (error) => {
  //     toast.error(error.response?.data?.message || "Login failed 😕")  // ✅ Error toast
  //   },
  // })
  const {isLoading,error,loginmutation}=useLogin();

  const handleLogin = (e) => {
    e.preventDefault()
    loginmutation(loginData)
  }

  return (
    <div
      className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
      data-theme="forest"
    >
      <div className="border-2 border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl rounded-xl shadow-xl overflow-hidden mx-auto bg-base-100">

        {/* LEFT SECTION */}
        <div className="w-full lg:w-1/2 p-6 sm:p-8 flex flex-col justify-center">
          <div className="mb-6 flex items-center justify-start gap-2">
            <ShipWheelIcon className="h-9 w-9 text-primary/70" />
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
              TalkEasy
            </span>
          </div>

          {error && (
            <p className="alert alert-error mb-4">{error.message}</p>
          )}

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Welcome Back</h2>
            <p className="text-md opacity-70">
              Log in to your account to access your personalized learning journey.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="input input-bordered w-full"
                  value={loginData.email}
                  onChange={(e) =>
                    setLoginData({ ...loginData, email: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <input
                  type="password"
                  placeholder="Password"
                  className="input input-bordered w-full"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Login"}
              </button>

              <p className="text-center">
                Don't have an account?{" "}
                <Link to="/signup" className="link link-primary font-semibold">
                  Sign up
                </Link>
              </p>
            </form>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary/20 to-secondary/30 flex-col items-center justify-center p-6 text-center">
          <img
            src="/Video call-bro.png"
            alt="TalkEasy Illustration"
            className="w-3/4 h-auto drop-shadow-lg"
          />
          <p className="mt-6 text-lg font-semibold text-primary/80 tracking-wide">
            Continue your language journey with{" "}
            <span className="text-secondary font-bold">TalkEasy</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login

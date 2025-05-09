import React, { useState } from "react";

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);

  const handleToggle = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="container py-5">
      <div className="mx-auto" style={{ maxWidth: "400px" }}>
        <h1 className="mb-4 text-center">{isLogin ? "Login" : "Sign Up"}</h1>

        <form>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email:
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password:
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Enter your password"
            />
          </div>

          {!isLogin && (
            <div className="mb-3">
              <label htmlFor="confirmPassword" className="form-label">
                Confirm Password:
              </label>
              <input
                type="password"
                className="form-control"
                id="confirmPassword"
                placeholder="Confirm your password"
              />
            </div>
          )}

          <button
            type="submit"
            className={`btn w-100 ${isLogin ? "btn-success" : "btn-primary"}`}
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {isLogin && (
          <div className="text-center mt-3">
            <button className="btn btn-primary" onClick={handleToggle}>
              Sign Up
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginSignup;

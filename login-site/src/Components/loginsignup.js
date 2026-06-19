import { useState } from 'react';
import './LoginSignup.css';

function LoginSignup() {

  const [action, setAction] = useState("Sign Up");

  return (
    <div className="container">

      <div className="header">
        <h1>{action}</h1>
      </div>

      <div className="inputs">

        {action === "Sign Up" && (
          <input
            type="text"
            placeholder="Enter your name"
          />
        )}

        <input
          type="email"
          placeholder="Enter your email"
        />

        <input
          type="password"
          placeholder="Enter your password"
        />

      </div>

      {action === "Login" && (
        <p className="forgot">
          Forgot Password?
        </p>
      )}

      <div className="buttons">

        <button
          className={action === "Sign Up" ? "active" : ""}
          onClick={() => setAction("Sign Up")}
        >
          Sign Up
        </button>

        <button
          className={action === "Login" ? "active" : ""}
          onClick={() => setAction("Login")}
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default LoginSignup;
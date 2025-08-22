import React, { useState } from "react";
import useAuthActions from "../auth/useAuth";

const SignInUp = () => {
  const { signInEmailPassword, signUpEmailPassword, user } = useAuthActions();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (isSignUp) {
        await signUpEmailPassword(email, password);
      } else {
        await signInEmailPassword(email, password);
      }
    } catch (err) {
      setError(err.message || "Error");
    }
  };

  return (
    <div>
      <h2>{isSignUp ? "Sign Up" : "Sign In"}</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required/>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required/>
        <button type="submit">{isSignUp ? "Sign Up" : "Sign In"}</button>
      </form>
      <button onClick={() => setIsSignUp(!isSignUp)}>
        {isSignUp ? "Already have an account? Sign In" : "New user? Sign Up"}
      </button>
      {error && <p style={{color:"red"}}>{error}</p>}
      {user && <p>Welcome, {user.email}!</p>}
    </div>
  );
};

export default SignInUp;
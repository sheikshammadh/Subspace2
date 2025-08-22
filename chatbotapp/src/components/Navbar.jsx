import React from "react";
import useAuthActions from "../auth/useAuth";

const Navbar = () => {
  const { user, signOut } = useAuthActions();

  return (
    <nav>
      <h1>Chatbot App</h1>
      {user && (
        <button onClick={signOut}>Sign Out ({user.email})</button>
      )}
    </nav>
  );
};

export default Navbar;
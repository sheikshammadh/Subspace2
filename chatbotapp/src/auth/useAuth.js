import { useAuth } from "./AuthProvider";

export default function useAuthActions() {
  const { nhost, user } = useAuth();

  const signInEmailPassword = async (email, password) => {
    return nhost.auth.signIn({ email, password });
  };

  const signUpEmailPassword = async (email, password) => {
    return nhost.auth.signUp({ email, password });
  };

  const signOut = async () => {
    return nhost.auth.signOut();
  };

  return {
    signInEmailPassword,
    signUpEmailPassword,
    signOut,
    user,
  };
}
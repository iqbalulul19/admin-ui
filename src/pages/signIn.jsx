import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/Layouts/AuthLayout";
import FormSignIn from "../components/Fragments/FormSignIn";
import { loginService } from "../services/authService";
import { AuthContext } from "../context/authContext";

function SignIn() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (email, password) => {
    try {
      const res = await loginService(email, password);
      const token = res?.refreshToken ?? res?.accessToken ?? res?.token;
      if (!token) return;

      login(token);
      navigate("/");
    } catch (err) {
      console.error(err?.msg || err);
    }
  };

  return (
    <AuthLayout>
      <FormSignIn onSubmit={handleLogin} />
    </AuthLayout>
  );
}

export default SignIn;
import { useState, useEffect } from "react";
import catImg from "../assets/images/cat.png";
import { useAuth } from "../components/AuthContext";
import { useNavigate } from "react-router-dom";
import { useMessage } from "../components/MessageProvider";

export default function LogInView() {
  const { addMessage } = useMessage();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try{
      await login(email, password);
      addMessage("You logged in successfully!", false)
      navigate("/");
    } catch (error) {
      addMessage("Couldn't log in! " + error.response.data, true);
    }
  }

  return (
    <section className="w-full h-screen flex flex-col items-center justify-center bg-bg-main font-plus-jakarta-sans">
      <img
        src={catImg}
        style={{ width: 150, userSelect: false }}
        alt="cat's head and tail"
      />
      <form
        onSubmit={handleLogin}
        className="flex flex-col text-center items-center gap-3.5 text-text-main px-8"
      >
        <h2 className="font-bold text-5xl mb-1.5">Log In First</h2>
        <input
          type="email"
          placeholder="Login"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
          onChange={(e) => setPassword(e.target.value)}
          value={password}
        />
        <button
          className="bg-text-main text-white px-3.5 py-2 rounded-lg font-semibold text-lg"
          type="submit"
        >
          Log In
        </button>
      </form>
    </section>
  );
}

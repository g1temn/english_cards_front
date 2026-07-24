import { useState } from "react";
import { useNavigate } from "react-router-dom";
import catImg from "../assets/images/cat.png";
import { authService } from "../api/authService";
import { useMessage } from "../components/MessageProvider";

export default function SignUpView() {
  const { addMessage } = useMessage();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatedPassword, setRepeatedPassword] = useState("");

  const handleRegistering = async (e) => {
    e.preventDefault();

    try {
      if (password === repeatedPassword) {
        await authService.register(username, email, password);
        addMessage("Registered a new user successfully!", false);
        navigate("/log-in");
      } else {
        addMessage("Passwords are not matching!", true);
      }
    } catch (error) {
      addMessage("Couldn't register a user! " + error.response.data, true);
    }
  };
  return (
    <section className="w-full h-screen flex flex-col items-center justify-center bg-bg-main font-plus-jakarta-sans">
      <img
        src={catImg}
        style={{ width: 150, userSelect: false }}
        alt="cat's head and tail"
      />
      <form
        onSubmit={handleRegistering}
        className="flex flex-col text-center items-center gap-3.5 text-text-main px-8"
      >
        <h2 className="font-bold text-5xl mb-1.5">Sign Up First</h2>
        <input
          type="text"
          placeholder="Username"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Repeat password"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
          value={repeatedPassword}
          onChange={(e) => setRepeatedPassword(e.target.value)}
        />
        <button
          className="bg-text-main text-white px-3.5 py-2 rounded-lg font-semibold text-lg"
          type="submit"
        >
          Sign Up
        </button>
      </form>
    </section>
  );
}

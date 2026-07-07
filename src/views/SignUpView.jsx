import catImg from "../assets/images/cat.png";

export default function SignUpView() {
  return (
    <section className="w-full h-screen flex flex-col items-center justify-center bg-bg-main font-plus-jakarta-sans">
      <img
        src={catImg}
        style={{ width: 150, userSelect: false }}
        alt="cat's head and tail"
      />
      <form
        action="POST"
        className="flex flex-col text-center items-center gap-3.5 text-text-main px-8"
      >
        <h2 className="font-bold text-5xl mb-1.5">Sign Up First</h2>
        <input
          type="text"
          placeholder="Name"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
        />
        <input
          type="text"
          placeholder="Surname"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
        />
        <input
          type="text"
          placeholder="Login"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
        />
        <input
          type="text"
          placeholder="Password"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
        />
        <input
          type="text"
          placeholder="Repeat password"
          className="w-full bg-white rounded-lg px-5 py-3 font-medium text-text-main"
          required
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

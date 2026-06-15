import welcomeBackImg from "../assets/images/welcomeBack.png";

import FormSubmitBtn from "../components/FormSubmitBtn";
import FormTextInput from "../components/FormTextInput";

export default function LogInView() {
  return (
    <section className="w-full h-screen flex flex-row gap-4 items-center justify-center bg-bg-main font-plus-jakarta-sans">
      <img src={welcomeBackImg} alt="welcome back" className="w-110 h-auto" />
      <form method="POST" className="flex flex-col items-center gap-8 text-xl">
        <h3 className="font-bold text-6xl text-text-main">Log in first</h3>
        <FormTextInput placeholderText="login" isPassword={false} />
        <FormTextInput placeholderText="password" isPassword={true} />
        <FormSubmitBtn
          btnTitle="Submit"
          btnBgColor="tomato"
          btnForeColor="white"
        />
      </form>
    </section>
  );
}

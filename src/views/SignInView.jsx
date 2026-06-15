import letUsKnowWhoYouAreImg from "../assets/images/letUsKnowWhoYouAre.png";

import FormSubmitBtn from "../components/FormSubmitBtn";
import FormTextInput from "../components/FormTextInput";

export default function SignInView() {
  return (
    <section className="w-full h-screen flex flex-row gap-4 items-center justify-center bg-bg-main font-plus-jakarta-sans">
      <img
        src={letUsKnowWhoYouAreImg}
        alt="welcome back"
        className="w-110 h-auto"
      />
      <form method="POST" className="flex flex-col items-center gap-8 text-xl">
        <h3 className="font-bold text-6xl text-text-main">Sign in first</h3>
        <FormTextInput placeholderText="login" isPassword={false} />
        <FormTextInput placeholderText="password" isPassword={true} />
        <FormTextInput
          placeholderText="confirm entered password"
          isPassword={true}
        />
        <FormSubmitBtn
          btnTitle="Submit"
          btnBgColor="lightblue"
          btnForeColor="white"
        />
      </form>
    </section>
  );
}

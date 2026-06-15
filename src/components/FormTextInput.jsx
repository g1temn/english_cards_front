export default function FormTextInput(props) {
  const { placeholderText, isPassword } = props;
  return (
    <input
      type={isPassword ? "password" : "text"}
      placeholder={placeholderText}
      className="w-full px-4 py-3 bg-green-50 rounded-sm border-2 border-text-main"
    />
  );
}

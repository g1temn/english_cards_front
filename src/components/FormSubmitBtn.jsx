export default function FormSubmitBtn(props) {
  const { btnTitle, btnBgColor, btnForeColor } = props;
  return (
    <button
      className="w-6/12 font-medium rounded-sm px-0.5 py-2 hover:brightness-85 transition ease-in duration-150 bg-green-50"
      style={{ backgroundColor: btnBgColor, color: btnForeColor }}
      type="submit"
    >
      {btnTitle}
    </button>
  );
}

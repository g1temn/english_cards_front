export default function GeneralInfoCard(props) {
  const { cardIcon, cardTitle, cardValue } = props;

  return (
    <div className="h-40 w-full font-plus-jakarta-sans rounded-lg bg-text-main text-white flex flex-col gap-3.5 items-center justify-center drop-shadow-sm">
      <div className="font-medium text-xl flex flex-row gap-1.5 items-center justify-center">
        {cardTitle} {cardIcon}
      </div>
      <div className="font-extrabold text-6xl">
        {cardValue}
      </div>
    </div>
  );
}

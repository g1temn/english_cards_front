export default function AddNewCardView() {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center gap-3.5 bg-bg-main font-plus-jakarta-sans">
      <h2 className="font-bold text-3xl">Add another card</h2>
      <input
        type="text"
        placeholder="title"
        className="w-3/4 border-2 rounded-sm px-3.5 py-3 font-normal bg-amber-50 text-text-main sm:w-1/2 lg:w-1/3"
      />
      <input
        type="text"
        placeholder="phonetics"
        className="w-3/4 border-2 rounded-sm px-3.5 py-3 font-normal bg-amber-50 text-text-main sm:w-1/2 lg:w-1/3"
      />
      <textarea
        placeholder="meaning"
        className="w-3/4 h-40 border-2 rounded-sm px-3.5 py-3 font-normal bg-amber-50 text-text-main sm:w-1/2 lg:w-1/3"
      />
      <button className="bg-bg-main text-text-main border-text-main border-2 px-4 py-2.5 font-normal rounded-sm">Autocomplete</button>
      <button className="bg-text-main text-white px-4 py-2.5 font-bold rounded-sm">Add new card</button>
    </section>
  );
}

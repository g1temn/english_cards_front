import cardsImg from "../assets/images/cards.png"
import bookImg from "../assets/images/book.png"

import CardsView from "./CardsView";


export default function Home() {
  return (
    <>
    <section className="font-plus-jakarta-sans w-full min-h-screen flex flex-row items-center justify-center gap-4 text-text-main bg-bg-main">
      <div className="flex flex-col gap-4 text-right">
        <h1 className="text-6xl font-bold">
          English <br /> Cards
        </h1>
        <p className="font-light text-text-accent">
          The best motherfu*ker way <br /> to learn new vocabulary <br /> if you have no money and degnity
        </p>
      </div>
      <img src={cardsImg} alt="cards" className="w-50 h-auto" />
      <img src={bookImg} alt="book" className="w-42 h-auto" />
    </section>
    <CardsView />
    </>
  );
}

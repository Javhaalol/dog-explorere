import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { Hero } from "./components/hero";
import { End } from "./components/end";
import { Mid } from "./components/mid";
export default function Home() {
  return (
    <div className="">
      <Header />
      <main className="w-full bg-zinc-950">
        <div className="flex flex-col w-full">
          <Hero />
          <Mid />
          <End />
        </div>
      </main>
      <Footer />
    </div>
  );
}

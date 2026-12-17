import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageEffects from "../../components/PageEffects";
import "../../styles/kitchen.css";

export const metadata = {
  title: "Kitchen | La Sala",
  description: "From flour and eggs to handmade pasta: a look inside the La Sala kitchen.",
};

export default function KitchenPage() {
  return (
    <>
      <Header route="kitchen" />
      <main>
      <section className={"hero"}>
        <img src={"/images/kitchen-hands-mixing-eggs-and-flour-on-a-wooden-worktop.webp"} alt={"Hands mixing eggs and flour on a wooden worktop"} fetchPriority={"high"} />
        <div className={"hero-copy"}>
          <h1>{"In the"}<br />{"kitchen."}</h1>
          <p>{"It begins with flour, eggs and a pair of hands. The rest takes time."}</p>
        </div>
      </section>
      <section className={"story"}>
        <h2 className={"reveal"}>{"Made fresh."}<br />{"Every day."}</h2>
        <div className={"reveal"}>
          <p>{"Before the doors open, the worktop is already dusted with flour. We mix the dough and roll it by hand, preparing fresh pasta for the day ahead."}</p>
          <p>{"Simple ingredients. A little care. No shortcuts."}</p>
        </div>
      </section>
      <section className={"process"}>
        <div className={"process-inner"}>
          <div className={"process-heading"}>
            <h2 className={"reveal"}>{"From dough"}<br />{"to dinner."}</h2>
            <p>{"Three moments in the kitchen, from the first sheet of pasta to the last plate."}</p>
          </div>
          <article className={"stage reveal"}>
            <div className={"photo"}>
              <img src={"/images/kitchen-fresh-pasta-sheet-being-passed-through-a-hand-cranked-mac.webp"} alt={"Fresh pasta sheet being passed through a hand-cranked machine"} loading={"lazy"} decoding={"async"} />
            </div>
            <div>
              <h3>{"Roll it."}</h3>
              <p>{"The dough is worked by hand and rolled into sheets on the same worn table, ready to be cut and shaped."}</p>
            </div>
          </article>
          <article className={"stage reveal"}>
            <div className={"photo"}>
              <img src={"/images/kitchen-hands-shaping-fresh-ravioli-on-a-wooden-board.webp"} alt={"Hands shaping fresh ravioli on a wooden board"} loading={"lazy"} decoding={"async"} />
            </div>
            <div>
              <h3>{"Shape it."}</h3>
              <p>{"Different shapes, different textures. Each one gives the sauce something to hold on to."}</p>
            </div>
          </article>
          <article className={"stage reveal"}>
            <div className={"photo"}>
              <img src={"/images/kitchen-chef-tossing-fresh-tagliatelle-in-a-saut-pan.webp"} alt={"Chef tossing fresh tagliatelle in a sauté pan"} loading={"lazy"} decoding={"async"} />
            </div>
            <div>
              <h3>{"Serve it."}</h3>
              <p>{"Pasta is cooked to order and sauces are finished just before the bowl reaches your table."}</p>
            </div>
          </article>
        </div>
      </section>
      <section className={"routine"}>
        <div className={"routine-image reveal"}>
          <img src={"/images/kitchen-golden-fresh-tagliatelle-hanging-from-a-wooden-drying-rac.webp"} alt={"Golden fresh tagliatelle hanging from a wooden drying rack"} loading={"lazy"} decoding={"async"} />
        </div>
        <div>
          <h2 className={"reveal"}>{"Rolled at dawn."}<br />{"Gone by close."}</h2>
          <p>{"We make a fixed amount of fresh pasta each day. When the dough is finished, the kitchen switches to dried. Book ahead for the full menu."}</p>
          <a className={"btn"} href={"/menu"}>{"Explore the menu"}</a>
        </div>
      </section>
    </main>
      <Footer route="kitchen" />
      <button className={"top"} aria-label={"Back to top"} tabIndex={-1}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.2"} viewBox={"0 0 16 16"}><path d={"M8 14V2M3 7l5-5 5 5"}></path></svg>{"Top"}</button>
      <PageEffects route="kitchen" />
    </>
  );
}

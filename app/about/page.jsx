import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageEffects from "../../components/PageEffects";
import "../../styles/about.css";

export const metadata = {
  title: "Our story | La Sala",
  description: "The people, ingredients and daily craft behind La Sala.",
};

export default function AboutPage() {
  return (
    <>
      <a className={"skip"} href={"#main"}>{"Skip to content"}</a>
      <Header route="about" />
      <main id={"main"}>
      <section className={"hero"}>
        <div>
          <div className={"label"}>{"Fresh pasta. Open doors."}</div>
          <h1><span>{"Our"}</span><span>{"story."}</span></h1>
          <p>{"A little flour on the worktop. A little more time at the table."}</p>
        </div>
        <div className={"collage"}>
          <img alt={"Hand-cut fresh tagliatelle on a floured board"} className={"mainpic"} decoding={"async"} loading={"eager"} src={"/images/about-hand-cut-fresh-tagliatelle-on-a-floured-board.webp"} />
          <img alt={"Friends passing a bowl of pasta"} className={"smallpic"} decoding={"async"} loading={"eager"} src={"/images/about-friends-passing-a-bowl-of-pasta.webp"} />
          <img alt={"Fresh pappardelle nest"} className={"ingredient"} decoding={"async"} loading={"eager"} src={"/images/about-fresh-pappardelle-nest.webp"} />
          <div className={"seal"}>{"MADE"}<br />{"BY HAND"}</div>
        </div>
      </section>
      <section className={"story"}>
        <div>
          <div className={"label"}>{"The idea"}</div>
          <h2 className={"reveal"}>{"Made by hand."}<br />{"Meant to be"}<br />{"shared."}</h2>
        </div>
        <div className={"copy reveal"}>
          <p>{"At La Sala, pasta is more than what arrives on the plate. It is the rhythm of the kitchen: flour on the worktop, dough worked by hand and sauces finished when you order."}</p>
          <p>{"No complicated rules. No need for a special occasion. Just a good bowl of pasta, something to pass around, and time to enjoy it."}</p>
        </div>
      </section>
      <section className={"craft"}>
        <div className={"label"}>{"The craft"}</div>
        <h2 className={"reveal"}>{"From flour"}<br />{"to fork."}</h2>
        <div className={"craftgrid"}>
          <div className={"craftvisual"}>
            <img alt={"Eggs and flour being mixed into dough"} className={"active"} decoding={"async"} loading={"lazy"} src={"/images/about-eggs-and-flour-being-mixed-into-dough.webp"} />
            <img alt={"Ravioli shaped by hand"} decoding={"async"} loading={"lazy"} src={"/images/about-ravioli-shaped-by-hand.webp"} />
            <img alt={"Chef plating steaming tagliatelle"} decoding={"async"} loading={"lazy"} src={"/images/about-chef-plating-steaming-tagliatelle.webp"} />
          </div>
          <div>
            <article className={"step"} data-step={"0"}>
              <div className={"label"}>{"Begin"}</div>
              <h3>{"Flour & hands."}</h3>
              <p>{"Fresh dough, worked and rolled by hand. The day starts at the worktop."}</p>
            </article>
            <article className={"step"} data-step={"1"}>
              <div className={"label"}>{"Prepare"}</div>
              <h3>{"Care & time."}</h3>
              <p>{"Fresh shapes made for the day, with attention to the texture of the dough and the balance of the sauce."}</p>
            </article>
            <article className={"step"} data-step={"2"}>
              <div className={"label"}>{"Serve"}</div>
              <h3>{"To the table."}</h3>
              <p>{"Cooked to order, ready to enjoy and made to be shared."}</p>
            </article>
          </div>
        </div>
      </section>
      <section className={"values"}>
        <div className={"label"}>{"What matters"}</div>
        <h2 className={"reveal"}>{"Three things we believe in."}</h2>
        <div className={"value"}>
          <h3>{"Fresh."}</h3>
          <p>{"Fresh dough and careful preparation."}</p>
        </div>
        <div className={"value"}>
          <h3>{"Honest."}</h3>
          <p>{"Good ingredients that do the talking."}</p>
        </div>
        <div className={"value"}>
          <h3>{"Shared."}</h3>
          <p>{"Pull up a chair and stay a little longer."}</p>
        </div>
      </section>
      <section className={"people"}>
        <div>
          <div className={"label"}>{"The people"}</div>
          <h2 className={"reveal"}>{"Care in every little detail."}</h2>
          <p>{"Behind every bowl is a team that cares about the small things: the texture of the dough, the warmth of a welcome and the moment a dish reaches your table."}</p>
        </div>
        <div>
          <img alt={"Chef plating fresh pasta in the kitchen"} className={"portrait"} decoding={"async"} loading={"lazy"} src={"/images/about-chef-plating-fresh-pasta-in-the-kitchen.webp"} />
          <div className={"caption"}>{"FROM OUR KITCHEN, WITH CARE."}</div>
        </div>
      </section>
      <section className={"table"}>
        <div className={"label"}>{"The La Sala feeling"}</div>
        <h2 className={"reveal"}>{"Room for"}<br />{"one more."}</h2>
        <div className={"wide"}>
          <img alt={"Friends sharing pasta at the table"} decoding={"async"} loading={"lazy"} src={"/images/about-friends-sharing-pasta-at-the-table.webp"} />
        </div>
        <p>{"The table is better when there is room for everyone."}</p>
      </section>
    </main>
      <Footer route="about" />
      <button aria-label={"Back to top"} className={"top"}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.2"} viewBox={"0 0 16 16"}><path d={"M8 14V2M3 7l5-5 5 5"}></path></svg>{"Top"}</button>
      <PageEffects route="about" />
    </>
  );
}

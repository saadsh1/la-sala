import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageEffects from "../../components/PageEffects";
import "../../styles/menu.css";

export const metadata = {
  title: "Menu | La Sala",
  description: "Explore La Sala’s fresh pasta, starters, desserts and drinks.",
};

export default function MenuPage() {
  return (
    <>
      <Header route="menu" />
      <main>
      <section className={"hero"}>
        <div className={"hero-grid"}>
          <div className={"hero-text"}>
            <h1><span>{"The"}</span>{" "}<span>{"Menu."}</span></h1>
            <p>{"Pasta rolled by hand, cooked to order and served at one long table."}</p>
          </div>
          <div className={"hero-art"}>
            <img className={""} src={"/images/plate-tartufo.webp"} alt={"Handmade pasta with porcini and truffle"} decoding={"async"} loading={"eager"} />
          </div>
        </div>
        <div className={"jump"} aria-label={"Menu sections"}>
          <button data-jump={"pasta"}>{"Pasta"}<svg viewBox={"0 0 16 16"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M8 2v12M3 9l5 5 5-5"}></path></svg></button>
          <button data-jump={"starter"}>{"To start"}<svg viewBox={"0 0 16 16"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M8 2v12M3 9l5 5 5-5"}></path></svg></button>
          <button data-jump={"dessert"}>{"Dessert"}<svg viewBox={"0 0 16 16"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M8 2v12M3 9l5 5 5-5"}></path></svg></button>
          <button data-jump={"drink"}>{"Drinks"}<svg viewBox={"0 0 16 16"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M8 2v12M3 9l5 5 5-5"}></path></svg></button>
        </div>
      </section>
      <section id={"pasta"} className={"pasta"}>
        <div className={"section-head"}>
          <h2 className={"reveal"}>{"Six plates."}<br />{"No shortcuts."}</h2>
          <p>{"Fresh pasta made each day, with ingredients that do the talking."}</p>
        </div>
        <div className={"menu-grid"}>
          <article className={"dish reveal"}>
            <img className={"dish-photo"} src={"/images/plate-carbonara.webp"} alt={"Carbonara"} decoding={"async"} loading={"lazy"} />
            <div className={"dish-copy"}>
              <div className={"dish-head"}>
                <h3>{"Carbonara"}</h3>
                <span className={"price"}>{"$19"}</span>
              </div>
              <p>{"Rigatoni, crisp guanciale, egg yolk and aged parmigiano. Finished with cracked black pepper and no cream."}</p>
            </div>
          </article>
          <article className={"dish reveal"}>
            <img className={"dish-photo"} src={"/images/plate-nero.webp"} alt={"Nero"} decoding={"async"} loading={"lazy"} />
            <div className={"dish-copy"}>
              <div className={"dish-head"}>
                <h3>{"Nero"}</h3>
                <span className={"price"}>{"$26"}</span>
              </div>
              <p>{"Squid-ink linguine tossed with garlic, chilli and parsley, topped with whole prawns and a wedge of lemon."}</p>
            </div>
          </article>
          <article className={"dish reveal"}>
            <img className={"dish-photo"} src={"/images/plate-tartufo.webp"} alt={"Tartufo"} decoding={"async"} loading={"lazy"} />
            <div className={"dish-copy"}>
              <div className={"dish-head"}>
                <h3>{"Tartufo"}</h3>
                <span className={"price"}>{"$28"}</span>
              </div>
              <p>{"Wide ribbons with seared porcini, shaved black truffle and a soft yolk to break at the table."}</p>
            </div>
          </article>
          <article className={"dish reveal"}>
            <img className={"dish-photo"} src={"/images/plate-limone.webp"} alt={"Limone"} decoding={"async"} loading={"lazy"} />
            <div className={"dish-copy"}>
              <div className={"dish-head"}>
                <h3>{"Limone"}</h3>
                <span className={"price"}>{"$18"}</span>
              </div>
              <p>{"Trofie in lemon, olive oil and parmigiano, with toasted pine nuts and torn basil."}</p>
            </div>
          </article>
          <article className={"dish reveal"}>
            <img className={"dish-photo"} src={"/images/plate-pomodoro.webp"} alt={"Pomodoro"} decoding={"async"} loading={"lazy"} />
            <div className={"dish-copy"}>
              <div className={"dish-head"}>
                <h3>{"Pomodoro"}</h3>
                <span className={"price"}>{"$17"}</span>
              </div>
              <p>{"Spaghetti in slow-cooked tomato with roasted cherry tomatoes, basil and olive oil. The simple one, done properly."}</p>
            </div>
          </article>
          <article className={"dish reveal"}>
            <img className={"dish-photo"} src={"/images/plate-basilico.webp"} alt={"Basilico"} decoding={"async"} loading={"lazy"} />
            <div className={"dish-copy"}>
              <div className={"dish-head"}>
                <h3>{"Basilico"}</h3>
                <span className={"price"}>{"$18"}</span>
              </div>
              <p>{"Trofie in basil pesto crushed by hand, with pine nuts and shaved parmigiano."}</p>
            </div>
          </article>
        </div>
        <p className={"note"}>{"We make a fixed amount of fresh pasta each day. Book ahead for the full menu."}</p>
      </section>
      <div className={"beyond-wrap"}>
        <section className={"beyond"}>
          <div className={"section-head"}>
            <h2 className={"reveal"}>{"Before, after"}<br />{"& in between."}</h2>
          </div>
          <div className={"extras"}>
            <article className={"extra reveal"} id={"starter"}>
              <img className={"extra-photo"} src={"/images/burrata.webp"} alt={"Burrata"} decoding={"async"} loading={"lazy"} />
              <div className={"extra-copy"}>
                <span className={"course"}>{"starter"}</span>
                <div className={"dish-head"}>
                  <h3>{"Burrata"}</h3>
                  <span className={"price"}>{"$14"}</span>
                </div>
                <p>{"Torn burrata, blistered cherry tomatoes, basil and olive oil. A starter for the table."}</p>
              </div>
            </article>
            <article className={"extra reveal"} id={"dessert"}>
              <img className={"extra-photo"} src={"/images/tiramisu.webp"} alt={"Tiramisu"} decoding={"async"} loading={"lazy"} />
              <div className={"extra-copy"}>
                <span className={"course"}>{"dessert"}</span>
                <div className={"dish-head"}>
                  <h3>{"Tiramisu"}</h3>
                  <span className={"price"}>{"$9"}</span>
                </div>
                <p>{"Espresso-soaked savoiardi and mascarpone under a thick dusting of cocoa. Our dessert."}</p>
              </div>
            </article>
            <article className={"extra reveal"} id={"drink"}>
              <img className={"extra-photo"} src={"/images/spritz.webp"} alt={"Spritz"} decoding={"async"} loading={"lazy"} />
              <div className={"extra-copy"}>
                <span className={"course"}>{"drink"}</span>
                <div className={"dish-head"}>
                  <h3>{"Spritz"}</h3>
                  <span className={"price"}>{"$11"}</span>
                </div>
                <p>{"Bitter orange, prosecco and soda over ice, served in a big goblet."}</p>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
      <Footer route="menu" />
      <button className={"top"} aria-label={"Back to top"} tabIndex={-1}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.2"} viewBox={"0 0 16 16"}><path d={"M8 14V2M3 7l5-5 5 5"}></path></svg>{"Top"}</button>
      <PageEffects route="menu" />
    </>
  );
}

import Header from "../components/Header";
import Footer from "../components/Footer";
import PageEffects from "../components/PageEffects";
import "../styles/home.css";

export const metadata = {
  title: "La Sala – Fresh pasta restaurant",
  description: "Handmade fresh pasta, cooked to order and shared at one long table.",
};

export default function HomePage() {
  return (
    <>
      <Header route="home" />
      <section className={"hero"} id={"top"}>
      <h1 aria-label={"Fresh pasta"}><span className={"ln split"} aria-hidden={"true"}><span className={"w"}><span className={"c"}>{"F"}</span><span className={"c"}>{"r"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"s"}</span><span className={"c"}>{"h"}</span></span></span><span className={"ln split"} aria-hidden={"true"}><span className={"w"}><span className={"c"}>{"P"}</span><span className={"c"}>{"a"}</span><span className={"c"}>{"s"}</span><span className={"c"}>{"t"}</span><span className={"c"}>{"a"}</span></span></span></h1>
      <div className={"hplate"}>
        <img data-img={"plate-carbonara"} alt={"Rigatoni carbonara with crisp guanciale"} src={"/images/plate-carbonara.webp"} />
      </div>
      <div className={"hing"} data-d={".3"} style={{"left": "5%", "top": "14%", "width": "min(24vmin,240px)"}}>
        <img data-img={"ing-tomato-vine"} alt={""} src={"/images/ing-tomato-vine.webp"} />
      </div>
      <div className={"hing"} data-d={".5"} style={{"right": "6%", "top": "12%", "width": "min(22vmin,220px)"}}>
        <img data-img={"ing-parmesan"} alt={""} src={"/images/ing-parmesan.webp"} />
      </div>
      <div className={"hing"} data-d={".4"} style={{"left": "9%", "bottom": "22%", "width": "min(16vmin,160px)"}}>
        <img data-img={"ing-garlic"} alt={""} src={"/images/ing-garlic.webp"} />
      </div>
      <div className={"hing"} data-d={".25"} style={{"right": "8%", "bottom": "24%", "width": "min(20vmin,200px)"}}>
        <img data-img={"ing-lemon-half"} alt={""} src={"/images/ing-lemon-half.webp"} />
      </div>
      <div className={"hing"} data-d={".6"} style={{"left": "44%", "top": "7%", "width": "min(18vmin,180px)"}}>
        <img data-img={"ing-chili"} alt={""} src={"/images/ing-chili.webp"} />
      </div>
      <div className={"hfoot fade"}>
        <p>{"Pasta rolled by hand every morning, cooked to order and served at one long table."}</p>
        <a className={"btn"} href={"/menu"}>{"See the menu"}</a>
      </div>
    </section>
      <div className={"mq"} aria-hidden={"true"}>
      <div className={"mq-in"}>
        <span>{"Carbonara"}</span>
        <span>{"Nero"}</span>
        <span>{"Tartufo"}</span>
        <span>{"Limone"}</span>
        <span>{"Pomodoro"}</span>
        <span>{"Basilico"}</span>
      </div>
    </div>
      <section className={"menu"} id={"menu"}>
      <div className={"wrap"}>
        <h2 className={"split big"}><span className={"w"}><span className={"c"}>{"S"}</span><span className={"c"}>{"i"}</span><span className={"c"}>{"x"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"p"}</span><span className={"c"}>{"l"}</span><span className={"c"}>{"a"}</span><span className={"c"}>{"t"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"s"}</span><span className={"c"}>{","}</span></span>{" "}<span className={"w"}><span className={"c"}>{"n"}</span><span className={"c"}>{"o"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"s"}</span><span className={"c"}>{"h"}</span><span className={"c"}>{"o"}</span><span className={"c"}>{"r"}</span><span className={"c"}>{"t"}</span><span className={"c"}>{"c"}</span><span className={"c"}>{"u"}</span><span className={"c"}>{"t"}</span><span className={"c"}>{"s"}</span></span></h2>
        <div className={"mgrid"}>
          <div className={"list"} id={"list"}>
            <button type={"button"} className={"dish on"} aria-pressed={"true"}>{"Carbonara"}<small>{"$19"}</small></button>
            <button type={"button"} className={"dish"} aria-pressed={"false"}>{"Nero"}<small>{"$26"}</small></button>
            <button type={"button"} className={"dish"} aria-pressed={"false"}>{"Tartufo"}<small>{"$28"}</small></button>
            <button type={"button"} className={"dish"} aria-pressed={"false"}>{"Limone"}<small>{"$18"}</small></button>
            <button type={"button"} className={"dish"} aria-pressed={"false"}>{"Pomodoro"}<small>{"$17"}</small></button>
            <button type={"button"} className={"dish"} aria-pressed={"false"}>{"Basilico"}<small>{"$18"}</small></button>
          </div>
          <div className={"side"}>
            <div className={"stage"}>
              <img id={"plate"} alt={"Carbonara"} src={"/images/plate-carbonara.webp"} />
              <img className={"ing"} alt={""} src={"/images/ing-guanciale.webp"} style={{"left": "-6%", "top": "2%", "width": "30%", "transform": "rotate(-18deg)"}} />
              <img className={"ing"} alt={""} src={"/images/ing-egg-yolk.webp"} style={{"left": "74%", "top": "-3%", "width": "27%", "transform": "rotate(14deg)"}} />
              <img className={"ing"} alt={""} src={"/images/ing-parmesan.webp"} style={{"left": "78%", "top": "64%", "width": "29%", "transform": "rotate(28deg)"}} />
              <img className={"ing"} alt={""} style={{"display": "none"}} />
            </div>
            <div className={"info"} id={"info"}>
              <p id={"dd"}>{"Rigatoni, crisp guanciale, egg yolk and aged parmigiano. Finished with cracked black pepper and no cream."}</p>
              <div className={"row"}>
                <span id={"dp"}>{"$19"}</span>
                <a className={"btn"} href={"/visit"}>{"Reserve a table"}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
      <section className={"make"} id={"kitchen"}>
      <div className={"mpic"}>
        <img data-img={"rolling"} alt={"Floured hands rolling out yellow pasta dough on a wooden table"} src={"/images/rolling.webp"} />
      </div>
      <h2 className={"mt"} aria-label={"Flour. Eggs. Hands."}><span>{"Flour."}</span><span>{"Eggs."}</span><span>{"Hands."}</span></h2>
      <p className={"mp"}>{"Every sheet is rolled on the same worn table, an hour before we open."}</p>
    </section>
      <section className={"also"}>
      <div className={"wrap"}>
        <h2 className={"split big"}><span className={"w"}><span className={"c"}>{"B"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"f"}</span><span className={"c"}>{"o"}</span><span className={"c"}>{"r"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{","}</span></span>{" "}<span className={"w"}><span className={"c"}>{"a"}</span><span className={"c"}>{"f"}</span><span className={"c"}>{"t"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"r"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"a"}</span><span className={"c"}>{"n"}</span><span className={"c"}>{"d"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"i"}</span><span className={"c"}>{"n"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"b"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"t"}</span><span className={"c"}>{"w"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"n"}</span></span></h2>
        <div className={"agrid"}>
          <article className={"ac"}>
            <div className={"aw"}>{"Burrata"}</div>
            <img data-img={"burrata"} alt={"Burrata with cherry tomatoes and basil"} src={"/images/burrata.webp"} />
            <p>{"Torn burrata, blistered cherry tomatoes, basil and olive oil. A starter for the table."}</p>
            <span className={"ap"}>{"$14"}</span>
          </article>
          <article className={"ac"}>
            <div className={"aw"}>{"Tiramisu"}</div>
            <img data-img={"tiramisu"} alt={"Tiramisu dusted with cocoa"} src={"/images/tiramisu.webp"} />
            <p>{"Espresso-soaked savoiardi and mascarpone under a thick dusting of cocoa. Our dessert."}</p>
            <span className={"ap"}>{"$9"}</span>
          </article>
          <article className={"ac"}>
            <div className={"aw"}>{"Spritz"}</div>
            <img data-img={"spritz"} alt={"Orange spritz in a goblet"} src={"/images/spritz.webp"} />
            <p>{"Bitter orange, prosecco and soda over ice, served in a big goblet. Our drink."}</p>
            <span className={"ap"}>{"$11"}</span>
          </article>
        </div>
      </div>
    </section>
      <section className={"chef"}>
      <div className={"wrap cgrid"}>
        <div className={"arch"}>
          <img data-img={"chef"} alt={"Smiling chef with flour on his apron in front of blue and white tiles"} src={"/images/chef.webp"} />
        </div>
        <div>
          <h2 className={"split big"}><span className={"w"}><span className={"c"}>{"F"}</span><span className={"c"}>{"l"}</span><span className={"c"}>{"o"}</span><span className={"c"}>{"u"}</span><span className={"c"}>{"r"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"o"}</span><span className={"c"}>{"n"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"t"}</span><span className={"c"}>{"h"}</span><span className={"c"}>{"e"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"a"}</span><span className={"c"}>{"p"}</span><span className={"c"}>{"r"}</span><span className={"c"}>{"o"}</span><span className={"c"}>{"n"}</span><span className={"c"}>{","}</span></span>{" "}<span className={"w"}><span className={"c"}>{"e"}</span><span className={"c"}>{"v"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"r"}</span><span className={"c"}>{"y"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"m"}</span><span className={"c"}>{"o"}</span><span className={"c"}>{"r"}</span><span className={"c"}>{"n"}</span><span className={"c"}>{"i"}</span><span className={"c"}>{"n"}</span><span className={"c"}>{"g"}</span><span className={"c"}>{"."}</span></span></h2>
          <p>{"The dough is mixed before the doors open and rolled by hand all day. What we don’t finish by close, we don’t serve tomorrow."}</p>
          <a className={"btn"} href={"/visit"}>{"Meet us at the table"}</a>
        </div>
      </div>
    </section>
      <section className={"room"} id={"room"}>
      <div className={"pic"}>
        <img data-img={"la-sala"} alt={"The dining room with a long wooden table, olive trees and copper pans in the open kitchen"} src={"/images/la-sala.webp"} />
      </div>
      <h2 aria-label={"Long table. Loud kitchen."}><span className={"r1"}>{"Long table."}</span><span className={"r2"}>{"Loud kitchen."}</span></h2>
      <p>{"Come hungry and bring people. The room seats forty at a single table under brass lamps, with the kitchen open at the far end."}</p>
    </section>
      <section className={"gather"}>
      <div className={"gpic"}>
        <img data-img={"group"} alt={"Friends laughing as they pass a bowl of pasta across the table"} src={"/images/group.webp"} />
      </div>
      <h2 className={"gt"} aria-label={"Pass the bowl."}><span>{"Pass"}</span><span>{"the bowl."}</span></h2>
    </section>
      <section className={"feast"}>
      <div className={"fpic"}>
        <img data-img={"feast"} alt={"A table covered with pasta, burrata, tiramisu, bread and wine by candlelight"} src={"/images/feast.webp"} />
      </div>
      <div className={"ft"}>
        <h2 className={"big"}>{"Feed the whole table"}</h2>
        <p>{"Sharing plates, sides and dessert, brought out as they’re ready. Tell us your group size when you book."}</p>
        <a className={"btn"} href={"/visit"}>{"Book the feast"}</a>
      </div>
    </section>
      <section className={"share"}>
      <div className={"wrap sgrid"}>
        <div className={"bw"}>
          <img className={"bd"} data-img={"board"} alt={"Olive wood board"} src={"/images/board.webp"} />
          <img className={"si"} data-img={"ing-truffle"} alt={""} style={{"left": "12%", "top": "16%", "width": "34%"}} src={"/images/ing-truffle.webp"} />
          <img className={"si"} data-img={"ing-porcini"} alt={""} style={{"right": "10%", "top": "26%", "width": "28%"}} src={"/images/ing-porcini.webp"} />
          <img className={"si"} data-img={"ing-parmesan"} alt={""} style={{"left": "34%", "bottom": "12%", "width": "32%"}} src={"/images/ing-parmesan.webp"} />
        </div>
        <div>
          <h2 className={"split big"}><span className={"w"}><span className={"c"}>{"R"}</span><span className={"c"}>{"o"}</span><span className={"c"}>{"l"}</span><span className={"c"}>{"l"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"d"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"a"}</span><span className={"c"}>{"t"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"d"}</span><span className={"c"}>{"a"}</span><span className={"c"}>{"w"}</span><span className={"c"}>{"n"}</span><span className={"c"}>{"."}</span></span>{" "}<span className={"w"}><span className={"c"}>{"G"}</span><span className={"c"}>{"o"}</span><span className={"c"}>{"n"}</span><span className={"c"}>{"e"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"b"}</span><span className={"c"}>{"y"}</span></span>{" "}<span className={"w"}><span className={"c"}>{"c"}</span><span className={"c"}>{"l"}</span><span className={"c"}>{"o"}</span><span className={"c"}>{"s"}</span><span className={"c"}>{"e"}</span><span className={"c"}>{"."}</span></span></h2>
          <p>{"We make a fixed amount of fresh pasta each day. When the dough is finished, the kitchen switches to dried. Book ahead to get the full menu."}</p>
          <a className={"btn"} href={"/visit"}>{"Reserve a table"}</a>
        </div>
      </div>
    </section>
      <Footer route="home" />
      <button className={"totop"} id={"totop"} aria-label={"Back to top"} tabIndex={-1}><svg viewBox={"0 0 16 16"} fill={"none"} stroke={"currentColor"} strokeWidth={"2.2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M8 14V2M3 7l5-5 5 5"}></path></svg>{"Top"}</button>
      <PageEffects route="home" />
    </>
  );
}

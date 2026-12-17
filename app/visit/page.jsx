import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageEffects from "../../components/PageEffects";
import "../../styles/visit.css";

export const metadata = {
  title: "Visit | La Sala",
  description: "Plan your visit to La Sala and prepare a reservation request.",
};

export default function VisitPage() {
  return (
    <>
      <Header route="visit" />
      <main>
      <section className={"hero"}>
        <div className={"hero-copy"}>
          <h1>{"See you"}<br />{"at the"}<br />{"table."}</h1>
          <p>{"Come hungry, bring people and make yourself at home."}</p>
          <button type={"button"} className={"btn"} data-book="">{"Book a table "}<svg aria-hidden={"true"} viewBox={"0 0 16 16"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d={"M2 8h12M9 3l5 5-5 5"}></path></svg></button>
        </div>
        <div className={"hero-photo"}>
          <img src={"/images/visit-contemporary-italian-fine-dining-interior-with-sculptural-a.webp"} alt={"Contemporary Italian fine-dining interior with sculptural arches and white linen table settings"} fetchPriority={"high"} />
        </div>
      </section>
      <section className={"details"}>
        <div className={"visit-location reveal"}>
          <h2>{"Plan"}<br />{"your visit."}</h2>
          <img className={"location-image"} src={"/images/visit-refined-cream-stone-restaurant-entrance-with-cobalt-blue-ar.webp"} alt={"Refined cream stone restaurant entrance with cobalt blue architectural accent"} loading={"lazy"} decoding={"async"} width={"1122"} height={"1402"} />
        </div>
        <div className={"facts reveal"}>
          <div className={"fact"}>
            <h3>{"Find us."}</h3>
            <p>{"12 Via della Sala"}<small>{"La Sala restaurant"}</small></p>
          </div>
          <div className={"fact"}>
            <h3>{"Hours."}</h3>
            <p>{"Tuesday to Sunday"}<br />{"5 pm to 11 pm"}<small>{"Closed Mondays"}</small></p>
          </div>
          <div className={"fact"}>
            <h3>{"Contact."}</h3>
            <p><a href={"mailto:ciao@lasala.example"}>{"ciao@lasala.example"}</a></p>
          </div>
        </div>
      </section>
      <section className={"booking"} id={"booking"}>
        <div className={"booking-inner"}>
          <div className={"booking-copy reveal"}>
            <h2>{"There’s a"}<br />{"seat for you."}</h2>
            <p>{"Let us know when you’re coming and how many chairs to pull up. Fresh pasta is made in limited quantities each day."}</p>
            <p className={"tiny"}>{"Reservation requests are not confirmed bookings. This demo prepares an email request; a live booking service and real contact address have not been connected."}</p>
            <img className={"reservation-image"} src={"/images/visit-elegant-plated-pasta-on-a-cobalt-rimmed-porcelain-plate-wit.webp"} alt={"Elegant plated pasta on a cobalt-rimmed porcelain plate with white linen and polished cutlery"} loading={"lazy"} decoding={"async"} width={"1448"} height={"1086"} />
          </div>
          <form className={"form reveal"} id={"reservation"}>
            <div className={"fields"}>
              <div className={"field"}>
                <label htmlFor={"date"}>{"Preferred date"}</label>
                <input type={"date"} id={"date"} name={"date"} required />
              </div>
              <div className={"field"}>
                <label htmlFor={"time"}>{"Preferred time"}</label>
                <select id={"time"} name={"time"} required defaultValue={""}>
                  <option value={""} disabled>{"Select a time"}</option>
                  <option value={"17:00"}>{"5:00 pm"}</option>
                  <option value={"17:30"}>{"5:30 pm"}</option>
                  <option value={"18:00"}>{"6:00 pm"}</option>
                  <option value={"18:30"}>{"6:30 pm"}</option>
                  <option value={"19:00"}>{"7:00 pm"}</option>
                  <option value={"19:30"}>{"7:30 pm"}</option>
                  <option value={"20:00"}>{"8:00 pm"}</option>
                  <option value={"20:30"}>{"8:30 pm"}</option>
                  <option value={"21:00"}>{"9:00 pm"}</option>
                  <option value={"21:30"}>{"9:30 pm"}</option>
                  <option value={"22:00"}>{"10:00 pm"}</option>
                  <option value={"22:30"}>{"10:30 pm"}</option>
                </select>
              </div>
              <div className={"field"}>
                <label htmlFor={"guests"}>{"Guests"}</label>
                <input id={"guests"} name={"guests"} type={"number"} min={"1"} max={"40"} defaultValue={"2"} required />
              </div>
              <div className={"field"}>
                <label htmlFor={"name"}>{"Your name"}</label>
                <input id={"name"} name={"name"} autoComplete={"name"} placeholder={"Full name"} required />
              </div>
              <div className={"field full"}>
                <label htmlFor={"email"}>{"Email address"}</label>
                <input id={"email"} name={"email"} type={"email"} autoComplete={"email"} placeholder={"you@example.com"} required />
              </div>
              <div className={"field full"}>
                <label htmlFor={"notes"}>{"Anything we should know? "}<span>{"(optional)"}</span></label>
                <textarea id={"notes"} name={"notes"} placeholder={"Dietary requirements, special occasion, accessibility…"}></textarea>
              </div>
            </div>
            <button className={"btn"} type={"submit"}>{"Prepare reservation request "}<svg aria-hidden={"true"} viewBox={"0 0 16 16"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"}><path d={"M2 8h12M9 3l5 5-5 5"}></path></svg></button>
            <p className={"fine"}>{"No information is sent automatically."}</p>
            <div className={"result"} id={"result"} hidden>
              <h3>{"Your request."}</h3>
              <p>{"Review your details. Nothing has been sent or confirmed."}</p>
              <pre id={"summary"}></pre>
              <button type={"button"} className={"btn"} id={"copy"}>{"Copy request"}</button>
              <a className={"btn"} id={"draft"} href={"mailto:ciao@lasala.example"}>{"Open email draft"}</a>
              <div id={"status"} role={"status"} className={"status"}></div>
            </div>
          </form>
        </div>
      </section>
    </main>
      <Footer route="visit" />
      <button className={"top"} aria-label={"Back to top"} tabIndex={-1}><svg aria-hidden={"true"} fill={"none"} stroke={"currentColor"} strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2.2"} viewBox={"0 0 16 16"}><path d={"M8 14V2M3 7l5-5 5 5"}></path></svg>{"Top"}</button>
      <PageEffects route="visit" />
    </>
  );
}

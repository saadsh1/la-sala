import Navigation from "./Navigation";

export default function Header({ route }) {
  return (
    <header className="nav" id={["menu", "kitchen", "visit"].includes(route) ? "top" : undefined}>
      <a className="brand" href={route === "home" ? "#top" : "/"}>La Sala</a>
      <Navigation route={route} />
      {route === "visit" ? (
        <button type="button" className="btn" data-book="">Reserve</button>
      ) : (
        <a className="btn" href="/visit">Reserve</a>
      )}
    </header>
  );
}

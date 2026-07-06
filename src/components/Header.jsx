import { Link } from "react-router-dom";

export default function Header() {
  return (
    <>
      <div className="flex justify-center items-center gap-11">
        <Link to="/">Homepage</Link>
        <Link to="/AboutPage">AboutPage</Link>
        <Link to="/Contactpage">Contactpage</Link>
        <Link to="ProductsPage">ProductsPage</Link>
      </div>
    </>
  );
}

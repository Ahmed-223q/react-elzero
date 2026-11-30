import NavBar from "./NavBar";
import "./Header.css"
function Header() {
  return (
    <>
      <header className="site-header">
        <div>
          <a className="site-logo" href="/">
            Elzero Web School
          </a>
        </div>
        <NavBar />
      </header>
    </>
  );
}
export default Header;

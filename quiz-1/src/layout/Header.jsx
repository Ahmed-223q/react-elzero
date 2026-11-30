import "./style/Header.css";
import NavBar from "./Navbar";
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

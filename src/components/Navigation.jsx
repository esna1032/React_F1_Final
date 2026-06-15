function Navigation({ currentPage, onPageChange }) {
  return (
    <header className="navigation">
      <button className="brand" onClick={() => onPageChange("home")}>
        New
      </button>

      <nav className="nav-menu">
        <button
          className={currentPage === "home" ? "active" : ""}
          onClick={() => onPageChange("home")}
        >
          Home
        </button>

        <button onClick={() => onPageChange("gallery")}>Gallery</button>
        <button onClick={() => onPageChange("facetime")}>FaceTime</button>
        <button onClick={() => onPageChange("music")}>Music</button>
      </nav>
    </header>
  );
}

export default Navigation;
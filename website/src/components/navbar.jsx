function Navbar() {
  return (
    <header>
      <nav className="navbar">
        <a href="index.html" className="logo">
          <span>🛡️</span>
          CyberGuard
        </a>
        <div className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <ul className="nav-links">
          <li><a href="index.html">Accueil</a></li>
          <li><a href="threats.html">Menaces</a></li>
          <li><a href="quiz.html">Quiz</a></li>
          <li><a href="tips.html">Conseils</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
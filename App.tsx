import "./App.css";

function App() {
  return (
    <div className="container">
      <nav className="navbar">
        <h1>My Fashion Store</h1>

        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero">
        <h2>Welcome to my fashion store</h2>

        <p>
          I sell luaxry shoes for everyone
        </p>

        <button>Get Started</button>
      </section>
    </div>
  );
}

export default App;
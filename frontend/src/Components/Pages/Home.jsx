import React, { useState } from "react";
import "./Home.css";
import {useNavigate} from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const images = [
    "https://img.freepik.com/premium-photo/kid-building-robot-cartoon-flat-vector-illustration-boy-using-tools-mechanical-construction_1036687-15123.jpg?w=2000",
    "https://as2.ftcdn.net/v2/jpg/05/62/35/13/1000_F_562351320_VF0I9kIVrPwvZx7iRNe76Y7ezPntfXXa.jpg",
    "https://www.fegno.com/wp-content/uploads/2023/07/custom-software-development-services.jpg",
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <nav className="navbar">
     
        <div className="logo">MyApp</div>
    
        <ul className="nav-links">
          <li>Home</li>
          <li>Features</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <button className="login-btn" onClick={() => navigate("/profile")}>
          Profile
        </button>
      </nav>

      <section className="hero">
        <h1>Build Something Amazing</h1>

        <div className="carousel">
          <img
            src={images[current]}
            alt="banner"
            className="carousel-img"
          />

          <button className="prev" onClick={prevSlide}>
            ❮
          </button>

          <button className="next" onClick={nextSlide}>
            ❯
          </button>

          <div className="dots">
            {images.map((_, index) => (
              <span
                key={index}
                className={current === index ? "dot active" : "dot"}
                onClick={() => setCurrent(index)}
              ></span>
            ))}
          </div>
        </div>

        <button className="hero-btn">Get Started</button>

        <div className="glass-card">
          <h2>Welcome Back</h2>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 MyApp. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h1 className="logo">MyPortfolio</h1>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#biodata">Biodata</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <div className="hero-text">
          <h2>Hi, I’m <span className="highlight">Azahra Cynthia</span></h2>
          <p>Seorang siswa SMK yang suka belajar teknologi, desain, dan coding.</p>
          <a href="#biodata" className="btn">Lihat Selengkapnya</a>
        </div>
        <div className="hero-img">
          <img src="https://i.pinimg.com/originals/17/dd/ff/17ddff4599febc0fdb6f8419a2c3cd07.jpg" alt="Foto Profil" />
        </div>
      </section>

      <section id="biodata" className="biodata">
        <h2>Biodata</h2>
        <div className="bio-card">
          <p><strong>Nama:</strong> Azahra Cynthia Latifa</p>
          <p><strong>Kelas:</strong> XII SIJA 1</p>
          <p><strong>Sekolah:</strong> SMK Negeri 7 Semarang</p>
          <p><strong>Hobi:</strong> Melukis, Musik, Membaca</p>
        </div>
      </section>

      <section id="skills" className="skills">
        <h2>Keterampilan</h2>
        <ul>
          <li>HTML, CSS, JavaScript</li>
          <li>React JS (Dasar)</li>
          <li>Konfigurasi Jaringan (Debian, DHCP, DNS)</li>
          <li>Desain Grafis (Canva, Photoshop dasar)</li>
        </ul>
      </section>

      <section id="contact" className="contact">
        <h2>Kontak</h2>
        <p>Email: <a href="mailto:azzahracynthial@gmail.com">azzahracynthial@gmail.com</a></p>
        <p>WhatsApp: <a href="https://wa.me/628123456789">+62 812-3456-789</a></p>
      </section>

      <footer className="footer">
        <p>© 2025 Azahra Cynthia. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;

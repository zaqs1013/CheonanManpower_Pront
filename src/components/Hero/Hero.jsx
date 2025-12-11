import "./Hero.css";
import Particles from "react-tsparticles";

export default function Hero() {
  return (
    <section id="hero" className="hero-section">

      <Particles
        id="tsparticles"
        className="particles-bg"
        options={{
          background: { color: "#0d1033" },
          particles: {
            number: { value: 50 },
            size: { value: 3 },
            move: { speed: 1 },
            links: { enable: true, color: "#4da7ff" },
            opacity: { value: 0.7 }
          }
        }}
      />

      <div className="hero-overlay">
        <h1>천안 전문 인력 공급 서비스</h1>
        <p>기업과 구직자를 연결하는 전문 인력 매칭 플랫폼</p>

        <div className="hero-buttons">
          <button className="btn-primary">기업 인력 요청</button>
          <button className="btn-outline">구직 신청</button>
        </div>
      </div>
    </section>
  );
}

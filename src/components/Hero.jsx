import React from 'react';
import './Hero.css';
import avatar from '../assets/1.jpg';

const Hero = () => {
  return (
    <section id="about" className="hero container animate-fade-in">
      <div className="hero-content">
        <div className="hero-text">
          {/* <h3 className="greeting">Hi there, I'm</h3> */}
          <h1>PHAM HUU <span className="text-accent">BINH</span></h1>
          <h2 className="role text-accent-light">Frontend Developer Intern</h2>

          <p className="description">
            Sinh viên Công nghệ Phần mềm tại <strong>Đại học Đông Á</strong> (GPA 3.0/4.0, 2023–2027), với niềm đam mê xây dựng giao diện web hiện đại và tối ưu hiệu năng.
          </p>
          <p className="description" style={{ marginTop: '0.75rem' }}>
            Có kiến thức nền tảng về <strong>Python, Java, JavaScript (ES6+)</strong> và kinh nghiệm thực tế với <strong>HTML5, CSS3, React</strong> thông qua thực tập tại <strong>COWI Group</strong> — nơi tôi đã thiết kế landing page responsive và xây dựng API backend với Express.js & MongoDB.
          </p>
          <p className="description" style={{ marginTop: '0.75rem' }}>
            Mục tiêu: Phát triển các ứng dụng web chuyên nghiệp, thân thiện người dùng và sẵn sàng đóng góp trong môi trường nhóm năng động.
          </p>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num text-accent">3.0</span>
              <span className="stat-label">GPA / 4.0</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-num text-accent">2+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-num text-accent">3mo</span>
              <span className="stat-label">Internship</span>
            </div>
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">Xem Dự án</a>
            <a href="#contact" className="btn btn-ghost">Liên hệ tôi</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow-box glass-card">
            <img src={avatar} alt="Pham Huu Binh" className="avatar-full" />
            <div className="avatar-overlay">
              <h3>Frontend Dev</h3>
              <p>React &amp; UI Architecture</p>
            </div>
          </div>

          {/* Floating badges */}
          <div className="floating-badge badge-1 glass-card">React JS</div>
          <div className="floating-badge badge-2 glass-card">UI/UX</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

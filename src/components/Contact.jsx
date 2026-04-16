import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact container animate-fade-in">
      <div className="contact-card glass-card">
        <h2 className="section-title" style={{ marginBottom: '1rem' }}>Kết Nối <span className="text-accent">Cùng Tôi</span></h2>
        <p className="contact-desc">
          Tôi luôn sẵn sàng cho những cơ hội mới, hợp tác phát triển dự án hoặc chỉ đơn giản là một cuộc trò chuyện về công nghệ.
        </p>
        <div className="contact-info">
          <p><strong>Email:</strong> phbinh0903@gmail.com</p>
          <p><strong>Phone:</strong> +84376674073</p>
          <p><strong>Location:</strong> An Hai, Da Nang City</p>
        </div>
        <a href="mailto:phbinh0903@gmail.com" className="btn btn-primary contact-btn">Gửi lời chào</a>
      </div>
    </section>
  );
};

export default Contact;

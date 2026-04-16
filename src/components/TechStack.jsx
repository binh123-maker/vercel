import React from 'react';
import './TechStack.css';

const categories = [
  {
    title: 'Ngôn ngữ',
    items: [
      { name: 'JavaScript', symbol: 'JS', color: '#f7df1e' },
      { name: 'Python', symbol: 'Py', color: '#3776ab' },
      { name: 'Java', symbol: 'Ja', color: '#ed8b00' }
    ]
  },
  {
    title: 'Framework/Library',
    items: [
      { name: 'React', symbol: 'Re', color: '#61dafb' },
      { name: 'Django', symbol: 'Dj', color: '#092e20' },
      { name: 'Express.js', symbol: 'Ex', color: '#ffffff' },
      { name: 'HTML5 & CSS3', symbol: 'UI', color: '#e34f26' }
    ]
  },
  {
    title: 'Database',
    items: [
      { name: 'SQL Server', symbol: 'SQL', color: '#cc292b' },
      { name: 'MongoDB', symbol: 'MG', color: '#47a248' }
    ]
  },
  {
    title: 'Tool',
    items: [
      { name: 'Git/GitHub', symbol: 'Git', color: '#f05032' },
      { name: 'VS Code', symbol: 'VS', color: '#007acc' },
      { name: 'Postman', symbol: 'PM', color: '#ff6c37' }
    ]
  }
];

const TechStack = () => {
  return (
    <section id="skills" className="techstack container">
      <div className="tech-header text-right">
        <div className="eyebrow glass-card">NĂNG LỰC</div>
        <h2 className="section-title">Hệ sinh thái <span>Công nghệ.</span></h2>
      </div>

      <div className="tech-grid">
        {categories.map((category, index) => (
          <div key={index} className="tech-column">
            <h3 className="column-title">
              <span className="dot"></span> {category.title}
            </h3>
            <div className="tech-items">
              {category.items.map((item, idx) => (
                <div key={idx} className="tech-card glass-card">
                  <span className="tech-symbol" style={{ color: item.color }}>{item.symbol}</span>
                  <span className="tech-name">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;

import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav style={{ padding: '1rem', backgroundColor: '#222', color: '#fff' }}>
      <a href="#about" style={{ margin: '0 1rem', color: '#fff', textDecoration: 'none' }}>About</a>
      <a href="#projects" style={{ margin: '0 1rem', color: '#fff', textDecoration: 'none' }}>Projects</a>
      <a href="#contact" style={{ margin: '0 1rem', color: '#fff', textDecoration: 'none' }}>Contact</a>
    </nav>
  );
};

export default Navbar;


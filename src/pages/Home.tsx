import React from 'react';
import ProjectCard from '../components/ProjectCard';
import '../styles/Home.css';

const Home: React.FC = () => {
  return (
    <div>
      <div style={{ textAlign: 'center', padding: '2rem' }}>
        <h1>Hi, I’m James 👋</h1>
        <p>Welcome to my portfolio built with React + TypeScript!</p>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}>
          <ProjectCard title="Project 1" description="This is a description of project 1." />
          <ProjectCard title="Project 2" description="This is a description of project 2." />
          <ProjectCard title="Project 3" description="This is a description of project 3." />
        </div>

        <div id="about" style={{ padding: '4rem', backgroundColor: '#f4f4f4' }}>
          <h2>About Me</h2>
          <p>I’m James, a developer and creator building projects with React and TypeScript.</p>
        </div>

        <div id="projects" style={{ padding: '4rem', backgroundColor: '#e0e0e0' }}>
          <h2>Projects</h2>
          <p>Here are some of the projects I’ve worked on.</p>
        </div>

        <div id="contact" style={{ padding: '4rem', backgroundColor: '#ccc' }}>
          <h2>Contact</h2>
          <p>Get in touch via email: james@example.com</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

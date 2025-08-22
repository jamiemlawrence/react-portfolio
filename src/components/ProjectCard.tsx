import React from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '1rem',
      borderRadius: '8px',
      marginBottom: '1rem',
      backgroundColor: '#fff',
      maxWidth: '300px'
    }}>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
};

export default ProjectCard;

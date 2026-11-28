import Card from '../Tools/Cards';
import { useStaggerReveal, useReveal } from '../Tools/useStaggerReveal';
import projectData from '../../../Cards.json';
import './Section2.css';

const ProjectsSection = () => {
  const setCardRef = useStaggerReveal(projectData.length, 100);
  const headerRef = useReveal();

  return (
    <section id="projects">
      <div className="container">
        <div className="section-header" ref={headerRef}>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of projects I&apos;ve built and contributed to
          </p>
        </div>

        <div className="projects-grid">
          {projectData.map((project, index) => (
            <div className="project-card" ref={setCardRef(index)} key={project.title}>
              <Card
                title={project.title}
                description={project.description}
                image={project.image}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

import Card from '../Tools/Cards';
import { useStaggerReveal, useReveal } from '../Tools/useStaggerReveal';
import educationData from '../../../Education.json';
import './Education.css';

const EducationSection = () => {
  const setCardRef = useStaggerReveal(educationData.length, 90);
  const headerRef = useReveal();

  return (
    <section id="education">
      <div className="container">
        <div className="section-header" ref={headerRef}>
          <h2 className="section-title">Master Education</h2>
          <p className="section-subtitle">
            Academic background and postgraduate studies
          </p>
        </div>

        <div className="education-grid">
          {educationData.map((item, index) => (
            <div className="education-card" ref={setCardRef(index)} key={item.title}>
              <Card
                title={item.title}
                description={item.description}
                image={item.image}
                link={item.link}
                ctaLabel="View Credential"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;

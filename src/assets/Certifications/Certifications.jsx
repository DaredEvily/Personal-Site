import Card from '../Tools/Cards';
import { useStaggerReveal, useReveal } from '../Tools/useStaggerReveal';
import certificationRaw from '../../../Certifications.json';
import bitsImage from '../bits.jpg';
import techImage from '../tech.jpg';
import mosImage from '../mos.png';
import './Certifications.css';

// Map imported (bundled) images to certification data so they
// resolve correctly after the Vite production build on Vercel.
const assetImages = [bitsImage, techImage, mosImage];
const IMAGE_POSITIONS = ['left 35%', 'left 35%', 'center 55%'];

const certificationData = certificationRaw.map((cert, index) => ({
  ...cert,
  image: assetImages[index] || cert.image,
  imagePosition: IMAGE_POSITIONS[index] || 'center center',
}));

const CertificationsSection = () => {
  const setCardRef = useStaggerReveal(certificationData.length, 100);
  const headerRef = useReveal();

  return (
    <section id="certifications">
      <div className="container">
        <div className="section-header" ref={headerRef}>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Credentials and achievements in software and IT
          </p>
        </div>

        <div className="certifications-grid">
          {certificationData.map((cert, index) => (
            <div className="certification-card" ref={setCardRef(index)} key={cert.title}>
              <Card
                title={cert.title}
                description={cert.description}
                image={cert.image}
                link={cert.link}
                imagePosition={cert.imagePosition}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;

import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <p>&copy; {currentYear} Ahmed Gamal. All rights reserved.</p>
      </div>
    </footer>
  );
}

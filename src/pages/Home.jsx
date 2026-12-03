import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Home() {
  // Style pour l'image de fond (on utilise une image libre de droits)
      const heroStyle = {
    backgroundImage: "linear-gradient(rgba(44, 30, 22, 0.7), rgba(44, 30, 22, 0.7)), url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "75vh",
    borderRadius: "15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    marginTop: "20px",
    boxShadow: "0 10px 25px rgba(62, 39, 35, 0.2)" // Ombre teintée marron
  };

  return (
    <Container>
      <div style={heroStyle}>
        <div className="text-center px-4">
          <h1 className="display-3 fw-bold mb-3">Bienvenue au Coffee Shop </h1>
          <p className="lead mb-4" style={{ fontSize: "1.2rem" }}>
            Gérez votre catalogue de cafés et pâtisseries en toute simplicité. 
            Suivez vos stocks et vos revenus potentiels en temps réel.
          </p>
          <div className="d-flex gap-3 justify-content-center">
            <Button as={Link} to="/catalogue" variant="light" size="lg" className="fw-bold px-4">
              Voir le Catalogue
            </Button>
            <Button as={Link} to="/statistiques" variant="outline-light" size="lg" className="px-4">
              Voir les Stats
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
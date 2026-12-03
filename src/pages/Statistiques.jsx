import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Table, Badge } from "react-bootstrap";

export default function Statistiques({ products }) {
  // État pour l'horodatage
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // 🌟 useEffect : Met à jour l'heure à chaque fois que la liste des produits change
  useEffect(() => {
    setLastUpdate(new Date());
  }, [products]);

  // Calcul des KPIs
  const totalArticles = products.reduce((sum, p) => sum + p.stock, 0);
  const chiffreAffaires = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
  const prixMoyen = products.length > 0 
    ? products.reduce((sum, p) => sum + p.price, 0) / products.length 
    : 0;
  
  // Trouver le produit avec la plus grande valeur en stock
  const topProduit = [...products].sort((a, b) => (b.price * b.stock) - (a.price * a.stock))[0];

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Tableau de bord </h2>
        <span className="text-muted small">
          Dernière mise à jour : {lastUpdate.toLocaleTimeString("fr-FR")}
        </span>
      </div>

      {/* Cartes KPIs */}
      <Row className="mb-4">
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center shadow-sm h-100 border-0 bg-light">
            <Card.Body>
              <Card.Title className="text-muted small text-uppercase">CA Potentiel</Card.Title>
              <h3 className="fw-bold text-success">{chiffreAffaires.toFixed(2)} TND</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center shadow-sm h-100 border-0 bg-light">
            <Card.Body>
              <Card.Title className="text-muted small text-uppercase">Articles en Stock</Card.Title>
              <h3 className="fw-bold text-primary">{totalArticles}</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center shadow-sm h-100 border-0 bg-light">
            <Card.Body>
              <Card.Title className="text-muted small text-uppercase">Prix Moyen</Card.Title>
              <h3 className="fw-bold text-dark">{prixMoyen.toFixed(2)} TND</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6} className="mb-3">
          <Card className="text-center shadow-sm h-100 border-0 bg-light">
            <Card.Body>
              <Card.Title className="text-muted small text-uppercase">Références</Card.Title>
              <h3 className="fw-bold text-warning">{products.length}</h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Tableau du Top Produit */}
      <h4 className="mb-3">Produit avec la plus forte valeur en stock 🏆</h4>
      {topProduit ? (
        <Table striped bordered hover responsive className="shadow-sm bg-white">
          <thead className="table-dark">
            <tr>
              <th>Produit</th>
              <th>Catégorie</th>
              <th>Prix Unitaire</th>
              <th>Stock</th>
              <th>Valeur Totale</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="fw-bold">{topProduit.image} {topProduit.name}</td>
              <td><Badge bg="secondary">{topProduit.category}</Badge></td>
              <td>{topProduit.price.toFixed(2)} TND</td>
              <td>{topProduit.stock}</td>
              <td className="fw-bold text-success">
                {(topProduit.price * topProduit.stock).toFixed(2)} TND
              </td>
            </tr>
          </tbody>
        </Table>
      ) : (
        <p className="text-muted">Aucun produit dans le catalogue.</p>
      )}
    </Container>
  );
}
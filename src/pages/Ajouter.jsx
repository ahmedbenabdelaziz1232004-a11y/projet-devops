import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button, Card } from "react-bootstrap";

export default function Ajouter({ onAdd }) {
  const navigate = useNavigate();

  // État local du formulaire
  const [formData, setFormData] = useState({
    name: "",
    category: "Coffee",
    price: "",
    stock: "",
    image: "☕"
  });

  // Fonction pour gérer les changements dans les inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Fonction de soumission
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // On convertit le prix et le stock en nombres
    const newProduct = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock, 10)
    };

    // On envoie le produit au parent (App.jsx)
    onAdd(newProduct);

    // 🌟 REDIRECTION PROGRAMMATIQUE (useNavigate)
    navigate("/catalogue"); 
  };

  return (
    <Container className="mt-4" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4 fw-bold text-center">Ajouter un produit </h2>
      
      <Card className="shadow-sm">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            
            <Form.Group className="mb-3">
              <Form.Label>Nom du produit</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Ex: Mocha"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

                        <Form.Group className="mb-3">
              <Form.Label>Catégorie</Form.Label>
              <Form.Select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Bakery">Bakery</option>
                <option value="Branded">Branded</option>
                <option value="Coffee">Coffee</option>
                <option value="Coffee beans">Coffee beans</option>
                <option value="Drinking Chocolate">Drinking Chocolate</option>
                <option value="Flavours">Flavours</option>
                <option value="Loose Tea">Loose Tea</option>
                <option value="Packaged Chocolate">Packaged Chocolate</option>
                <option value="Tea">Tea</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Emoji (Image)</Form.Label>
              <Form.Select
                name="image"
                value={formData.image}
                onChange={handleChange}
              >
                <option value="☕">☕ Café</option>
                <option value="🥛">🥛 Lait / Latte</option>
                <option value="🍵">🍵 Thé</option>
                <option value="🥐">🥐 Croissant</option>
                <option value="🧁">🧁 Muffin</option>
                <option value="🥪">🥪 Sandwich</option>
              </Form.Select>
            </Form.Group>

            <div className="d-flex gap-3 mb-4">
              <Form.Group className="w-50">
                <Form.Label>Prix (TND)</Form.Label>
                <Form.Control
                  type="number"
                  step="0.1"
                  name="price"
                  placeholder="Ex: 3.5"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="w-50">
                <Form.Label>Stock</Form.Label>
                <Form.Control
                  type="number"
                  name="stock"
                  placeholder="Ex: 50"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </div>

            <Button variant="dark" type="submit" className="w-100 py-2 fw-bold">
              Enregistrer le produit
            </Button>

          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
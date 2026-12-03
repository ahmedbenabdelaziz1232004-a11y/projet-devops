import { Row, Col, Form } from "react-bootstrap";
import { categories } from "../data/products"; // On importe tes vraies catégories

export default function FilterBar({ search, setSearch, category, setCategory }) {
  return (
    <Row className="mb-4 shadow-sm p-3 bg-white rounded">
      <Col md={8} className="mb-2 mb-md-0">
        <Form.Control
          type="text"
          placeholder="🔍 Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Col>
      <Col md={4}>
        <Form.Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Toutes">Toutes les catégories</option>
          {/* On boucle sur tes 9 catégories pour créer les options */}
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </Form.Select>
      </Col>
    </Row>
  );
}
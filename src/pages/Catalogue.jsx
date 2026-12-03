import { useState } from "react";
import { Container, Row, Col, Alert } from "react-bootstrap";
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/FilterBar";

export default function Catalogue({ products, onDelete }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "Toutes" || product.category === category;
    return matchSearch && matchCategory; 
  });

  return (
    <Container className="mt-4">
      <h2 className="mb-4 fw-bold">Notre Catalogue </h2>

      <FilterBar 
        search={search} 
        setSearch={setSearch} 
        category={category} 
        setCategory={setCategory} 
      />

      <Row>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Col key={product.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <ProductCard product={product} onDelete={onDelete} />
            </Col>
          ))
        ) : (
          <Col xs={12}>
            <Alert variant="warning" className="text-center">
              Aucun produit ne correspond à votre recherche. 🕵️‍♂️
            </Alert>
          </Col>
        )}
      </Row>
    </Container>
  );
}
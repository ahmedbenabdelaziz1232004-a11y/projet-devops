import { Card, Badge, Button } from "react-bootstrap";

export default function ProductCard({ product, onDelete }) {
  return (
    <Card className="h-100 shadow-sm text-center product-card">
      <Card.Body>
        <div style={{ fontSize: "3rem" }}>{product.image}</div>
        <Card.Title className="mt-2">{product.name}</Card.Title>
        <Badge bg="secondary" className="mb-2">
          {product.category}
        </Badge>
        <Card.Text className="fw-bold fs-5 text-dark">
          {product.price.toFixed(2)} TND
        </Card.Text>
        <Card.Text className="text-muted small">
          Stock : {product.stock}
        </Card.Text>
        <Button 
          variant="outline-danger" 
          size="sm" 
          className="w-100 mt-2"
          onClick={() => onDelete(product.id)}
        >
          Supprimer
        </Button>
      </Card.Body>
    </Card>
  );
}
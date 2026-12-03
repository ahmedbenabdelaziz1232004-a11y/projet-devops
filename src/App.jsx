import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import { initialProducts } from "./data/products";

// Pages temporaires (on les créera juste après)
import Home from "./pages/Home";
import Catalogue from "./pages/Catalogue";
import Ajouter from "./pages/Ajouter";
import Statistiques from "./pages/Statistiques";

function App() {
  // 1. Lifting State Up : on centralise les produits ici
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("coffee_products");
    return saved ? JSON.parse(saved) : initialProducts;
  });

  // 2. useEffect : synchronisation avec le localStorage
  useEffect(() => {
    localStorage.setItem("coffee_products", JSON.stringify(products));
  }, [products]);

  // 3. Ajout immuable d'un produit
  const addProduct = (newProduct) => {
    setProducts((prev) => [...prev, { ...newProduct, id: Date.now() }]);
  };

  // 4. Suppression immuable d'un produit
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route 
          path="/catalogue" 
          element={<Catalogue products={products} onDelete={deleteProduct} />} 
        />
        <Route 
          path="/ajouter" 
          element={<Ajouter onAdd={addProduct} />} 
        />
        <Route 
          path="/statistiques" 
          element={<Statistiques products={products} />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
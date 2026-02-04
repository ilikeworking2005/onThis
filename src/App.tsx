
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import VendorSpace from "./pages/VendorSpace";
import ProductsPage from "./pages/ProductsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vendor-space" element={<VendorSpace />} />
        <Route path="/products/:productId" element={<ProductsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

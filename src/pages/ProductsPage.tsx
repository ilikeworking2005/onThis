
import { useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { fakeProducts } from "../data/fakeProducts";

export default function ProductPage() {
    const { productId } = useParams(); // { productId: "p1" } for /products/p1 [web:185]

    const product = fakeProducts.find((p) => p.id === productId);

    return (
        <MainLayout>
            {!product ? (
                <div>
                    <h2>Product not found</h2>
                    <p>No product matches id: {productId}</p>
                </div>
            ) : (
                <div>
                    <h2>{product.title}</h2>
                    <p>₹{product.price}</p>
                </div>
            )}
        </MainLayout>
    );
}

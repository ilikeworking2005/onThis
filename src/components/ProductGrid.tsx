
interface Product {
    id: string;
    title: string;
    price: string;
    image_url: string;
}

interface ProductGridProps {
    products: Product[];     // FROM DB
    layout: '4x2' | '3x3' | '2x4';  // CSS CLASS
}

export default function ProductGrid({ products, layout }: ProductGridProps) {
    return (
        <div className={`product-grid-${layout}`}>
            {products.map((product) => (
                <div key={product.id} className="product-card">
                    <img src={product.image_url} alt={product.title} />
                    <div className="product-overlay">
                        <div>{product.title}</div>
                        <div>{product.price}</div>
                    </div>
                </div>
            ))}
        </div>
    );
}

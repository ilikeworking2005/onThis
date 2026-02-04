
import MainLayout from "../layouts/MainLayout";
import ProductGrid from "../components/ProductGrid";

import { fakeProducts } from "../data/fakeProducts";

function Home() {
    return (
        <MainLayout>
            {/* This is what used to be INSIDE main-content before */}
            <div className="page-header">
                <h2>Latest Drops</h2>
                <p>Newest thrift finds</p>
            </div>

            <ProductGrid products={fakeProducts} layout="4x2" />
        </MainLayout>
    );
}

export default Home;

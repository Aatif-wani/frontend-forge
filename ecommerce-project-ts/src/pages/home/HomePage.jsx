import axios from 'axios';
import { useEffect, useState } from 'react'
import './HomePage.css';
import { ProductsGrid } from './ProductsGrid';
import { Header } from '../../components/Header';
export function HomePage({ cart , loadCart}) {
    const [products, setProducts] = useState([]);

    //to run the data only once not every time the home page reloads we will use use effect

    useEffect(() => {
        axios.get('/api/products')
            .then((response) => {
                setProducts(response.data);
            });

    }, [])



    return (
        <>
            <title>Ecommerce Project</title>
            <link rel="icon" type="image/png" href="home-favicon.png" />


            <Header cart={cart} />

            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart} />
            </div>
        </>
    );
}


import React from 'react';
import Header from '../../components/Header';
import HeroBanner from './HeroBanner';
import CategoryMenu from './CategoryMenu';
import ProductGrid from './ProductGrid';
import NewProducts from './NewProducts';
import LatestBlog from './LatestBlog';
import Footer from '../../components/Footer';

const Home = () => {
    return (
        <div className="home-page">
            <Header />
            <HeroBanner />
            <CategoryMenu />
            <NewProducts />
            <ProductGrid />
            <LatestBlog />
            <Footer />
        </div>
    );
};

export default Home;
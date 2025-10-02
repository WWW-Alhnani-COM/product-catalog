// src/pages/Home/components/FeaturedProducts/FeaturedProducts.jsx
import React from 'react';
import useProducts from '../../../hooks/useProducts';
import ProductList from '../../../components/products/ProductList/ProductList';
import styles from './FeaturedProducts.module.css';

const FeaturedProducts = () => {
  const { products, loading, error } = useProducts();

  // عرض أول 6 منتجات فقط على الصفحة الرئيسية
  const featuredProducts = products.slice(0, 6);

  return (
    <section className={styles.featuredProducts}>
      <h2>Featured Products</h2>
      <ProductList products={featuredProducts} loading={loading} error={error} />
    </section>
  );
};

export default FeaturedProducts;
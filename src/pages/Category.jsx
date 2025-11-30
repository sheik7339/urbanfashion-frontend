import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import api from '../api';

export default function Category() {
  const { type } = useParams(); // men, women, kids
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Assuming backend has a filter endpoint like ?category=men
    api
      .get('products/', { params: { category: type } })
      .then((res) => {
        setProducts(res.data.results || res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [type]);

  return (
    <div className="pt-20 min-h-screen bg-secondary">
      <h1 className="text-4xl font-heading text-primary text-center my-8 capitalize">
        {type} Collection
      </h1>
      {loading ? (
        <div className="flex justify-center py-12"><span className="text-cta">Loading…</span></div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

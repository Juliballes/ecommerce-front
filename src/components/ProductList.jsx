import React from 'react';
import products from '../data/products.json';
import CardProductos from './CardProductos';
import './ProductList.css';

const ProductList = () => {
  return (
    <div className="product-list-container">
      <h2 className="product-list-title">Nuestros Productos</h2>

      <div className="products-grid">
        {products.map((product) => (
          <CardProductos key={product.id} product={product}>

            {/* children condicionales: se renderizan solo si el producto cumple la condición */}

            {/* Si entregaGratis es true, muestra el badge de envío gratis */}
            {product.entregaGratis && (
              <span className="badge badge-envio">Envío gratis</span>
            )}

            {/* Si compraInternacional es true, muestra el badge de compra internacional */}
            {product.compraInternacional && (
              <span className="badge badge-internacional">Compra internacional</span>
            )}

          </CardProductos>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
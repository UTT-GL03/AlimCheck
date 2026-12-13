import { useEffect, useState } from 'react'
import { Link } from 'react-router'

const backendUrl = window.location.hostname.endsWith('.app.github.dev')
  ? `${window.location.protocol}//${window.location.hostname.replace(
      '-80.app.github.dev',
      '-5984.app.github.dev'
    )}`
  : 'http://localhost:5984'

function ProductList() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch(`${backendUrl}/alimcheck/_all_docs?include_docs=true`)
      .then(response => response.json())
      .then(data => {
        setProducts(data.rows.map(row => row.doc))
      })
  }, [])

  return (
    <main className="container">
      <h2>Produits alimentaires</h2>

      <div className="product-grid">
        {products.map((product) => (
          <article key={product._id}>
            <header>
              <strong>{product.category}</strong>
            </header>

            <h3>
              <Link to={`/products/${product._id}`}>
                {product.name}
              </Link>
            </h3>

            <p>{product.brand}</p>

            <small>
              Nutri-Score : {product.nutriScore}
            </small>
          </article>
        ))}
      </div>
    </main>
  )
}

export default ProductList
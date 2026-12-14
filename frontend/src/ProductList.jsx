import { useEffect, useState } from 'react'
import { Link } from 'react-router'

const backendUrl = '/api'

function ProductList() {
  const [products, setProducts] = useState([])
  const [bookmark, setBookmark] = useState(null)

  const loadProducts = (currentBookmark = null) => {
    const body = {
      selector: {
        name: {
          $gt: '',
        },
      },
      sort: [
        {
          name: 'asc',
        },
      ],
      limit: 20,
      fields: [
        '_id',
        'name',
        'brand',
        'category',
        'nutriScore',
      ],
    }

    if (currentBookmark) {
      body.bookmark = currentBookmark
    }

    fetch(`${backendUrl}/alimcheck/_find`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })
      .then(response => response.json())
      .then(data => {
        setProducts(data.docs)
        setBookmark(data.bookmark)
      })
  }

  useEffect(() => {
    loadProducts()
  }, [])

  return (
    <>
      <h1>Produits</h1>

      {products.map(product => (
        <article key={product._id}>
          <h2>
            <Link to={`/products/${product._id}`}>
              {product.name}
            </Link>
          </h2>

          <p>Marque : {product.brand}</p>
          <p>Catégorie : {product.category}</p>
          <p>Nutri-Score : {product.nutriScore}</p>
        </article>
      ))}

      <button onClick={() => loadProducts(bookmark)}>
        Suivant
      </button>
    </>
  )
}

export default ProductList
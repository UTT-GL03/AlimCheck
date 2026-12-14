import { useEffect, useState } from 'react'
import { Link } from 'react-router'

const backendUrl = '/api'

function ProductList() {
  const [products, setProducts] = useState([])
  const [bookmark, setBookmark] = useState(null)

  const [searchInput, setSearchInput] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const getUpperBound = (value) => {
    if (!value) {
      return null
    }

    const lastCharacter = value[value.length - 1]
    const nextCharacter = String.fromCharCode(
      lastCharacter.charCodeAt(0) + 1
    )

    return value.slice(0, -1) + nextCharacter
  }

  const loadProducts = (currentBookmark = null, term = searchTerm) => {
    let selector

    if (term) {
      selector = {
        name: {
          $gte: term,
          $lt: getUpperBound(term),
        },
      }
    } else {
      selector = {
        name: {
          $gt: '',
        },
      }
    }

    const body = {
      selector,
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

  const handleSearch = (event) => {
    event.preventDefault()

    const term = searchInput.trim()

    setSearchTerm(term)
    setBookmark(null)

    loadProducts(null, term)
  }

  const handleReset = () => {
    setSearchInput('')
    setSearchTerm('')
    setBookmark(null)

    loadProducts(null, '')
  }

  useEffect(() => {
    loadProducts(null, '')
  }, [])

  return (
    <>
      <h1>Produits</h1>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={searchInput}
          onChange={event => setSearchInput(event.target.value)}
        />

        <button type="submit">
          Rechercher
        </button>

        <button type="button" onClick={handleReset}>
          Réinitialiser
        </button>
      </form>

      {products.length === 0 && (
        <p>Aucun produit trouvé.</p>
      )}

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

      {products.length > 0 && (
        <button onClick={() => loadProducts(bookmark, searchTerm)}>
          Suivant
        </button>
      )}
    </>
  )
}

export default ProductList
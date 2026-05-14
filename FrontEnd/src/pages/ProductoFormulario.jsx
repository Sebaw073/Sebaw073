import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './ProductoFormulario.css'

function ProductoFormulario() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)

  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    descripcion: '',
    categoria: '',
    stock: '',
    imagen: '',
  })
  const [loading, setLoading] = useState(isEditing)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isEditing) return

    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/productos/${id}`)
        if (!res.ok) throw new Error('Producto no encontrado')
        const data = await res.json()
        setFormData({
          nombre: data.nombre,
          precio: String(data.precio),
          descripcion: data.descripcion,
          categoria: data.categoria,
          stock: String(data.stock),
          imagen: data.imagen,
        })
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id, isEditing])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const payload = {
      nombre: formData.nombre,
      precio: Number(formData.precio),
      descripcion: formData.descripcion,
      categoria: formData.categoria,
      stock: Number(formData.stock),
      imagen: formData.imagen,
    }

    try {
      const url = isEditing
        ? `http://localhost:5000/api/productos/${id}`
        : 'http://localhost:5000/api/productos'
      const method = isEditing ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Error al guardar el producto')
      }

      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <section className="form-container">
        <p className="form-loading">Cargando...</p>
      </section>
    )
  }

  if (error && !formData.nombre && isEditing) {
    return (
      <section className="form-container">
        <p className="form-error">{error}</p>
        <button className="form-cancel-btn" onClick={() => navigate('/')}>
          Volver a Tienda
        </button>
      </section>
    )
  }

  return (
    <section className="form-container">
      <h1 className="form-title">
        {isEditing ? 'Editar Producto' : 'Nuevo Producto'}
      </h1>
      <form className="product-form" onSubmit={handleSubmit}>
        <label className="form-label">
          Nombre
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="form-input"
          />
        </label>

        <label className="form-label">
          Precio ($)
          <input
            type="number"
            name="precio"
            value={formData.precio}
            onChange={handleChange}
            required
            min="0.01"
            step="0.01"
            className="form-input"
          />
        </label>

        <label className="form-label">
          Categoría
          <input
            type="text"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            required
            className="form-input"
          />
        </label>

        <label className="form-label">
          Descripción
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            required
            className="form-textarea"
            rows={4}
          />
        </label>

        <label className="form-label">
          Stock
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            required
            min="0"
            step="1"
            className="form-input"
          />
        </label>

        <label className="form-label">
          URL de Imagen
          <input
            type="url"
            name="imagen"
            value={formData.imagen}
            onChange={handleChange}
            required
            className="form-input"
            placeholder="https://..."
          />
        </label>

        {formData.imagen && (
          <div className="form-preview">
            <img
              src={formData.imagen}
              alt="Vista previa"
              className="form-preview-img"
            />
          </div>
        )}

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="form-cancel-btn"
            onClick={() => navigate('/')}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="form-submit-btn"
            disabled={submitting}
          >
            {submitting
              ? 'Guardando...'
              : isEditing
              ? 'Guardar Cambios'
              : 'Crear Producto'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default ProductoFormulario

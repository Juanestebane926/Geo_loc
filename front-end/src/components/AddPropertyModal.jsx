import { useState } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'

/**
 * Componente interno: escucha clicks en el mapa y llama onPick con (lat, lon).
 * No renderiza nada visible — solo registra el evento.
 */
function LocationPicker({ onPick }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng)
    },
  })
  return null
}

export function AddPropertyModal({ onClose, onSaved }) {
  const [coords, setCoords] = useState(null)
  const [form, setForm] = useState({ title: '', description: '', price: '', areaHectares: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!coords) {
      setError('Primero hacé click en el mapa para marcar la ubicación del predio.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const res = await fetch('/api/v1/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          description: form.description || null,
          price: Number(form.price),
          areaHectares: Number(form.areaHectares),
          latitude: coords.lat,
          longitude: coords.lon,
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        throw new Error(body?.detail ?? res.status)
      }
      onSaved()
    } catch (err) {
      setError(err.message || 'Error al guardar. Verificá que el backend esté corriendo.')
      setSaving(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="modal-close" aria-label="Cerrar" onClick={onClose}>✕</button>
        <h3 className="modal-title">Registrar propiedad</h3>

        <p className="modal-hint">
          {coords
            ? `📍 ${coords.lat.toFixed(5)}°, ${coords.lon.toFixed(5)}° — ubicación marcada.`
            : 'Paso 1: hacé click en el mapa para marcar la ubicación exacta del predio.'}
        </p>

        <div className="modal-map-wrap">
          <MapContainer
            center={[4.638, -75.571]}
            zoom={9}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationPicker onPick={(lat, lon) => setCoords({ lat, lon })} />
            {coords && <Marker position={[coords.lat, coords.lon]} />}
          </MapContainer>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Título del predio *"
            required
            maxLength={150}
            value={form.title}
            onChange={handleChange}
          />
          <input
            name="description"
            placeholder="Descripción (opcional)"
            value={form.description}
            onChange={handleChange}
          />
          <input
            name="price"
            type="number"
            placeholder="Precio en COP (ej. 850000000) *"
            required
            min="1"
            value={form.price}
            onChange={handleChange}
          />
          <input
            name="areaHectares"
            type="number"
            placeholder="Área en hectáreas (ej. 12.5) *"
            required
            min="0.01"
            step="0.01"
            value={form.areaHectares}
            onChange={handleChange}
          />
          {error && <p className="modal-error">{error}</p>}
          <button type="submit" className="btn btn-gold" disabled={saving}>
            {saving ? 'Guardando…' : 'Registrar propiedad'}
          </button>
        </form>
      </div>
    </div>
  )
}

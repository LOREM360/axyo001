import React, { useState, useEffect } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import { useApp } from '../context'

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

export function GlobeView() {
  const { events } = useApp()
  const [zoom, setZoom] = useState(1)
  const [center, setCenter] = useState<[number, number]>([10, 30]) // Longitude, Latitude

  // Focus on Europe by default
  useEffect(() => {
    setCenter([10, 48])
    setZoom(3)
  }, [])

  return (
    <div className="w-full h-full relative overflow-hidden bg-ink-950 flex flex-col">
      <div className="absolute top-6 left-6 z-10 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10">
        <h3 className="text-lg font-bold text-white mb-1">Global Tour Map</h3>
        <p className="text-white/50 text-[12px]">Zoom in to see exact locations and dates</p>
        <div className="flex items-center gap-2 mt-4">
          <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded text-white text-[12px]" onClick={() => { setZoom(z => z * 1.5) }}>Zoom In</button>
          <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded text-white text-[12px]" onClick={() => { setZoom(z => z / 1.5) }}>Zoom Out</button>
        </div>
      </div>

      <div className="flex-1 w-full h-full cursor-grab active:cursor-grabbing">
        <ComposableMap
          projection="geoOrthographic"
          projectionConfig={{
            scale: 250,
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <ZoomableGroup 
            zoom={zoom} 
            center={center} 
            onMoveEnd={({ coordinates, zoom }) => {
              setCenter(coordinates as [number, number])
              setZoom(zoom)
            }}
          >
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#1e1e1e"
                    stroke="#333333"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { fill: "#2a2a2a", outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>

            {events.map((e) => (
              <Marker key={e.id} coordinates={[e.venue.lng, e.venue.lat]}>
                <g transform="translate(-12, -24)">
                  <path
                    fill={e.status === 'cancelled' ? '#f87171' : e.status === 'option' || e.status === 'hold' ? '#fbbf24' : '#a3e635'}
                    d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"
                  />
                  <circle cx="12" cy="10" r="3" fill="white" />
                </g>
                {zoom > 4 && (
                  <text
                    textAnchor="middle"
                    y={15}
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "4px", fill: "white", fontWeight: "bold" }}
                  >
                    {e.venue.city}
                  </text>
                )}
                {zoom > 6 && (
                  <text
                    textAnchor="middle"
                    y={22}
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "3px", fill: "rgba(255,255,255,0.7)" }}
                  >
                    {e.title} · {new Date(e.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })}
                  </text>
                )}
              </Marker>
            ))}
          </ZoomableGroup>
        </ComposableMap>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { importLibrary } from '@googlemaps/js-api-loader'

export const usePlaces = () => {
  const [placesLibrary, setPlacesLibrary] = useState<google.maps.PlacesLibrary>()

  useEffect(() => {
    if (!placesLibrary) {
      importLibrary('places').then(places => setPlacesLibrary(places))
    }
  }, [placesLibrary])
  return placesLibrary
}

'use client'

import useGeocoder from '@/util/useGelocation'
import { usePlaces } from '@/util/usePlaces'

export default function Example() {
  const geocoder = useGeocoder()
  const places = usePlaces()

  console.log({ geocoder, places })

  return (
    <div className="mx-auto h-screen w-52 pt-20">
      {JSON.stringify(Boolean(geocoder?.geocode))}
      {JSON.stringify(Boolean(places?.AutocompleteSuggestion))}
    </div>
  )
}

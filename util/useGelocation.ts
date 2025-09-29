import { useEffect, useState } from 'react';
import { importLibrary } from './importLibrary';

const useGeocoder = () => {
  const [geocoder, setGeocoder] = useState<google.maps.Geocoder | null>(null);

  useEffect(() => {
    if (!geocoder) {
      importLibrary('geocoding').then((geocoder) =>
        setGeocoder(new geocoder.Geocoder())
      );
    }
  }, [geocoder]);

  return geocoder;
};

export default useGeocoder;

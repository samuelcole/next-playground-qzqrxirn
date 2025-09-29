import { setOptions, importLibrary } from '@googlemaps/js-api-loader';

const loader = setOptions({
  key: 'TEST',
  v: 'weekly',
  libraries: ['places', 'geocoding'],
});

export { importLibrary };

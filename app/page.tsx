import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Transition,
} from '@headlessui/react';
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';
import useGeocoder from '../util/useGelocation';

const people = [
  { id: 1, name: 'Tom Cook' },
  { id: 2, name: 'Wade Cooper' },
  { id: 3, name: 'Tanya Fox' },
  { id: 4, name: 'Arlene Mccoy' },
  { id: 5, name: 'Devon Webb' },
];

export default function Example() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(people[1]);

  const geocoder = useGeocoder();

  return <div className="mx-auto h-screen w-52 pt-20">hello world</div>;
}

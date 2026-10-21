import Babylonian from './Babylonian';
import Attribute from '@civ-clone/core-civilization/Attribute';
import { instance as attributeRegistryInstance } from '@civ-clone/core-civilization/AttributeRegistry';

Object.entries({
  people: 'Babylonian',
  nation: 'Babylon',
  colors: ['#C9A86A', '#1D3B6E'],
}).forEach(([name, value]: [string, any]): void =>
  attributeRegistryInstance.register(new Attribute(Babylonian, name, value))
);

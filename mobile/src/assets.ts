import type { ImageSourcePropType } from 'react-native';
import type { Item } from './types';

export const brandMark = require('../assets/roosevelt.jpg');
export const pantryFonts = {
  Manrope: require('../assets/fonts/Manrope-Regular.ttf'),
  ManropeSemiBold: require('../assets/fonts/Manrope-SemiBold.ttf'),
  ManropeBold: require('../assets/fonts/Manrope-Bold.ttf'),
};

// Bundled catalog illustrations keyed by the lot name and category returned by Java.
const foodPhotos: Record<string, ImageSourcePropType> = {
  rice: require('../assets/pantry/rice.jpg'),
  'long grain white rice': require('../assets/pantry/rice.jpg'),
  pasta: require('../assets/pantry/pasta.jpg'),
  'fresh milk': require('../assets/pantry/milk.jpg'),
  'canned tomato soup': require('../assets/pantry/canned-tomato-soup.jpg'),
  'cooking oil': require('../assets/pantry/cooking-oil.jpg'),
  'wheat flour': require('../assets/pantry/wheat-flour.jpg'),
  'whole bread': require('../assets/pantry/whole-bread.jpg'),
  'canned beans': require('../assets/pantry/beans.jpg'),
  'canned black beans': require('../assets/pantry/beans.jpg'),
  'rolled oats': require('../assets/pantry/oats.jpg'),
};

const hygienePhotos: Record<string, ImageSourcePropType> = {
  'bar soap': require('../assets/pantry/bar-soap.jpg'),
  'dish soap': require('../assets/pantry/dish-soap.jpg'),
  'laundry detergent': require('../assets/pantry/laundry-detergent.jpg'),
  'sanitary pads': require('../assets/pantry/sanitary-pads.jpg'),
  'shampoo': require('../assets/pantry/shampoo.jpg'),
  'toilet paper': require('../assets/pantry/toilet-paper.jpg'),
  'toothbrush': require('../assets/pantry/toothbrush.jpg'),
  'toothpaste': require('../assets/pantry/toothpaste.jpg'),
};

export function productPhoto(item: Pick<Item, 'name' | 'category'>, large: boolean) {
  const name = item.name.toLowerCase().trim();
  if (item.category === 'Hygiene') return hygienePhotos[name];
  if (large && (name === 'rice' || name === 'long grain white rice')) return require('../assets/pantry/rice-shelf.jpg');
  return foodPhotos[name];
}

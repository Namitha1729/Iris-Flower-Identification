export const species = {
  setosa: { name: 'Iris setosa', common: 'Arctic iris', color: '#7f9d9a', description: 'A compact species with distinctive proportions and broad, upright petals.', image: '/flowers/setosa.svg' },
  versicolor: { name: 'Iris versicolor', common: 'Harlequin blueflag', color: '#8c88a9', description: 'A variable wetland iris, often recognised by its blue-violet flower.', image: '/flowers/versicolor.svg' },
  virginica: { name: 'Iris virginica', common: 'Virginia iris', color: '#a68c9d', description: 'A tall North American iris with elegant violet-blue blooms.', image: '/flowers/virginica.svg' },
};

export const datasetSummary = [
  { label: 'Observations', value: '150', note: 'Classic Iris dataset' },
  { label: 'Species classes', value: '03', note: '50 observations each' },
  { label: 'Input features', value: '04', note: 'Morphological measurements' },
  { label: 'Samples per class', value: '50', note: 'Balanced class distribution' },
];

export const mockHistory = [
  { id: 'DEMO-1042', species: 'Iris setosa', key: 'setosa', date: 'Today · 09:42', values: '5.1 / 3.5 / 1.4 / 0.2', demo: true },
  { id: 'DEMO-1038', species: 'Iris versicolor', key: 'versicolor', date: 'Yesterday · 16:18', values: '6.0 / 2.7 / 4.5 / 1.5', demo: true },
];

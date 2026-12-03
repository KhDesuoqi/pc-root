export const categories = [
  {
    slug: 'laptops',
    name: 'Laptops',
    shortDesc: 'Ultrabooks, creator workstations, and high-refresh gaming laptops.',
    heroSubtitle:
      'Engineered for portability, coding, creative workflows, and high-frame-rate gaming.',
    subtypes: ['All', 'Ultrabook', 'Workstation', 'Gaming'],
    itemCountLabel: '4 Models',
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    shortDesc: 'Mechanical keyboards, ergonomic mice, hubs, and studio headsets.',
    heroSubtitle:
      'Tactile peripherals and desk essentials built for comfort and precision.',
    subtypes: ['All', 'Keyboard', 'Mouse', 'Audio', 'Dock'],
    itemCountLabel: '4 Models',
  },
  {
    slug: 'monitors',
    name: 'Monitors',
    shortDesc: '4K color-accurate displays, ultrawides, and fast IPS gaming panels.',
    heroSubtitle:
      'Crisp resolution, low blue-light comfort, and fluid refresh rates for every desk.',
    subtypes: ['All', '4K IPS', 'Ultrawide', 'Gaming'],
    itemCountLabel: '4 Models',
  },
  {
    slug: 'components',
    name: 'PC Components',
    shortDesc: 'NVMe SSDs, DDR5 memory kits, GPUs, and quiet liquid cooling.',
    heroSubtitle:
      'Reliable core hardware to build or upgrade your custom desktop rig.',
    subtypes: ['All', 'Storage', 'Memory', 'Graphics', 'Cooling'],
    itemCountLabel: '4 Models',
  },
];

export function getCategoryBySlug(slug) {
  return categories.find((cat) => cat.slug === slug);
}

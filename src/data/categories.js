export const categories = [
  {
    id: 'cargadores',
    name: 'Cargadores',
    slug: 'cargadores',
    image: 'https://images.unsplash.com/photo-1626143508000-4b0a5b0b0b0b?w=800&q=80',
    description: 'Cargadores USB, inalámbricos y cargadores rápidos',
    subcategories: ['USB', 'Inalámbrico', 'Carga rápida'],
  },
  {
    id: 'auriculares',
    name: 'Auriculares',
    slug: 'auriculares',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    description: 'Auriculares inalámbricos TWS de calidad premium',
    subcategories: ['TWS', 'Over-ear', 'In-ear'],
  },
  {
    id: 'belleza',
    name: 'Belleza',
    slug: 'belleza',
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800&q=80',
    description: 'Secadores, planchas, espejos y accesorios de belleza',
    subcategories: ['Secadores', 'Planchas', 'Espejos'],
  },
  {
    id: 'hogar',
    name: 'Hogar',
    slug: 'hogar',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    description: 'Electrodomésticos y accesorios para el hogar',
    subcategories: ['Cocina', 'Limpieza', 'Organización'],
  },
  {
    id: 'iluminacion',
    name: 'Iluminación',
    slug: 'iluminacion',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    description: 'Luces LED, linternas y barras de iluminación',
    subcategories: ['LED', 'Emergencia', 'Decoración'],
  },
  {
    id: 'termos',
    name: 'Termos',
    slug: 'termos',
    image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80',
    description: 'Vasos térmicos, termos y accesorios para bebidas',
    subcategories: ['Vasos', 'Termos', 'Combos'],
  },
  {
    id: 'joystick',
    name: 'Joystick',
    slug: 'joystick',
    image: 'https://images.unsplash.com/photo-1593640408182-31c228f6c73f?w=800&q=80',
    description: 'Joysticks para PS3 y PS4, resistentes y cómodos',
    subcategories: ['PS3', 'PS4'],
  },
]

export const getCategoryBySlug = (slug) =>
  categories.find((c) => c.slug === slug)

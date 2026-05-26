export const categories = [
  {
    id: 'tecnologia',
    name: 'Tecnología',
    slug: 'tecnologia',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    description: 'Laptops, tablets, monitores y periféricos',
    subcategories: ['Laptops', 'Tablets', 'Monitores', 'Teclados', 'Webcams'],
  },
  {
    id: 'audio',
    name: 'Audio',
    slug: 'audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    description: 'Auriculares, parlantes y soundbars premium',
    subcategories: ['Auriculares', 'Parlantes', 'Soundbars', 'Earbuds'],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    slug: 'gaming',
    image: 'https://images.unsplash.com/photo-1593640408182-31c228f6c73f?w=800&q=80',
    description: 'Periféricos, sillas y accesorios gamer',
    subcategories: ['Mouse', 'Teclados', 'Headsets', 'Sillas', 'Mousepads'],
  },
  {
    id: 'hogar',
    name: 'Hogar',
    slug: 'hogar',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    description: 'Electrodomésticos y equipamiento para el hogar',
    subcategories: ['Air Fryers', 'Aspiradoras', 'Cafeteras', 'Licuadoras'],
  },
  {
    id: 'smart-home',
    name: 'Smart Home',
    slug: 'smart-home',
    image: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800&q=80',
    description: 'Iluminación, seguridad y domótica inteligente',
    subcategories: ['Smart Speakers', 'Cámaras IP', 'Luces LED', 'Termostatos'],
  },
  {
    id: 'accesorios',
    name: 'Accesorios',
    slug: 'accesorios',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80',
    description: 'Cargadores, hubs, soportes y más',
    subcategories: ['Power Banks', 'Hubs USB-C', 'Cargadores', 'Soportes'],
  },
]

export const getCategoryBySlug = (slug) =>
  categories.find((c) => c.slug === slug)

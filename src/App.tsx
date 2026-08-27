import { useMemo, useState } from 'react';
import { ChevronRight, Flame, MapPin, Minus, Phone, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DEFAULT_MENU_DATA, Dish } from './data/menuData';

const WHATSAPP_NUMBER = '51963718645';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Av.+Juana+de+Arco+103,+Zapallal,+Puente+Piedra';
type CartItem = Pick<Dish, 'nombre' | 'precio'> & { cantidad: number };

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState(DEFAULT_MENU_DATA[0].id);
  const [showSummary, setShowSummary] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const cartCount = cart.reduce((sum, item) => sum + item.cantidad, 0);
  const total = useMemo(() => cart.reduce((sum, item) => sum + Number(item.precio.replace(/[^\d.]/g, '')) * item.cantidad, 0), [cart]);
  const addToCart = (dish: Dish) => setCart(items => {
    const current = items.find(item => item.nombre === dish.nombre);
    return current ? items.map(item => item.nombre === dish.nombre ? { ...item, cantidad: item.cantidad + 1 } : item) : [...items, { nombre: dish.nombre, precio: dish.precio, cantidad: 1 }];
  });
  const updateQuantity = (name: string, delta: number) => setCart(items => items.flatMap(item => {
    if (item.nombre !== name) return [item];
    const cantidad = item.cantidad + delta;
    return cantidad > 0 ? [{ ...item, cantidad }] : [];
  }));
  const goTo = (id: string) => {
    setActiveCategory(id);
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const checkout = () => {
    const order = cart.map(item => `• ${item.cantidad} × ${item.nombre} (${item.precio})`).join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola Granja del Cazador, deseo pedir:\n\n${order}\n\n*Total: S/. ${total.toFixed(2)}*`)}`, '_blank');
  };

  return <div className="site-shell">
    <header className="topbar">
      <a href="#inicio" className="brand" aria-label="Granja del Cazador, inicio"><img src="/assets/logo-granja-del-cazador.png" alt="Granja del Cazador" /></a>
      <div className="header-actions">
        <a href={MAPS_URL} target="_blank" rel="noreferrer" aria-label="Ver ubicación"><MapPin size={19} /></a>
        <button className="cart-button" onClick={() => cartCount && setShowSummary(true)} aria-label="Ver pedido"><ShoppingBag size={20} />{cartCount > 0 && <b>{cartCount}</b>}</button>
      </div>
    </header>
    <div className="ticker"><Flame size={15} /> POLLOS A LA BRASA · PARRILLAS · SABOR QUE SE CAZA <span>· PEDIDOS AL 963 718 645 ·</span></div>
    <main id="inicio">
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow">Desde Zapallal</p><h1>El fuego en su<br /><em>mejor punto.</em></h1><p>Pollos doraditos, parrillas y los clásicos peruanos que reúnen a todos.</p><a className="hero-cta" href="#menu">Ver la carta <ChevronRight size={18} /></a></div>
        <img className="hero-food" src="/assets/plato-01.jpg" alt="Especialidad de la casa" /><div className="fire-stamp"><Flame size={16} /><span>Desde<br />1999</span></div>
      </section>
      <section className="quick-info" aria-label="Información del restaurante">
        <a href={`tel:+${WHATSAPP_NUMBER}`}><Phone size={18} /><span>Pedidos<br /><strong>963 718 645</strong></span></a>
        <a href={MAPS_URL} target="_blank" rel="noreferrer"><MapPin size={18} /><span>Av. Juana de Arco N° 103<br /><strong>Zapallal · Puente Piedra</strong></span></a>
      </section>
      <section className="featured" aria-label="Especialidades"><div><p className="eyebrow">Favoritos de la casa</p><h2>Para compartir</h2></div><div className="feature-list"><span><b>1 pollo</b> con papas, ensalada y cremas</span><strong>S/. 58</strong></div></section>
      <nav id="menu" className="category-nav" aria-label="Categorías del menú">{DEFAULT_MENU_DATA.map(category => <button key={category.id} onClick={() => goTo(category.id)} className={activeCategory === category.id ? 'active' : ''}>{category.nombre}</button>)}</nav>
      <div className="menu-content">
        {DEFAULT_MENU_DATA.map(category => <section id={`cat-${category.id}`} className="menu-section" key={category.id}>
          <div className="section-heading"><p className="eyebrow">La carta</p><h2>{category.nombre}</h2><div /></div>
          <div className="dish-grid">{category.items.map(dish => <article className="dish-card" key={dish.nombre}>
            <button className="dish-image" onClick={() => setSelectedImage(dish.imagen)} aria-label={`Ampliar foto de ${dish.nombre}`}><img src={dish.imagen} alt={dish.nombre} loading="lazy" /><span>Ver foto</span></button>
            <div className="dish-body"><h3>{dish.nombre}</h3><p>{dish.descripcion}</p><div className="dish-bottom"><strong>{dish.precio}</strong><button onClick={() => addToCart(dish)} aria-label={`Añadir ${dish.nombre}`}><Plus size={18} /></button></div></div>
          </article>)}</div>
        </section>)}
      </div>
      <section className="review"><Star size={21} fill="currentColor" /><div><h2>¿Cómo estuvo todo?</h2><p>Tu opinión nos ayuda a seguir sirviendo lo mejor.</p></div><button>Déjanos tu reseña</button></section>
    </main>
    <footer><img src="/assets/logo-granja-del-cazador.png" alt="Granja del Cazador" /><p>Pollos y parrillas con sabor de casa.</p><small>© 2026 Granja del Cazador</small></footer>
    <AnimatePresence>{cartCount > 0 && !showSummary && <motion.button initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} className="floating-cart" onClick={() => setShowSummary(true)}><ShoppingBag size={19} /><span>{cartCount} {cartCount === 1 ? 'plato' : 'platos'} en tu pedido</span><b>Ver pedido <ChevronRight size={17} /></b></motion.button>}</AnimatePresence>
    <AnimatePresence>{showSummary && <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.section className="order-sheet" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}><button className="close" onClick={() => setShowSummary(false)}><X /></button><p className="eyebrow">Tu selección</p><h2>Tu pedido</h2><div className="order-items">{cart.map(item => <div key={item.nombre}><div><b>{item.nombre}</b><span>{item.precio}</span></div><div className="quantity"><button onClick={() => updateQuantity(item.nombre, -1)}><Minus size={15} /></button><b>{item.cantidad}</b><button onClick={() => updateQuantity(item.nombre, 1)}><Plus size={15} /></button></div></div>)}</div><div className="order-total"><span>Total a pagar</span><strong>S/. {total.toFixed(2)}</strong></div><button className="whatsapp" onClick={checkout}>Enviar pedido por WhatsApp <ChevronRight /></button></motion.section></motion.div>}</AnimatePresence>
    <AnimatePresence>{selectedImage && <motion.div className="image-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedImage(null)}><img src={selectedImage} alt="Plato ampliado" /><button onClick={() => setSelectedImage(null)}><X /></button></motion.div>}</AnimatePresence>
  </div>;
}

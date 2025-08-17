import ProductCard from './Components/ProductCard'

function App() {
  const arcanas = [
    {
      id: 1,
      image: "/images/QP1.jpg",
      name: "The Eminence of Ristul (Queen of Pain)",
      price: "3499",
      description: "Transforms Queen of Pain with new model, fiery wings, animations, and effects."
      
    },
    {
      id: 2,
      image: "/images/PA.png",
      name: "Manifold Paradox (Phantom Assassin)",
      price: 3499,
      description: "Dual-wielded blades, new animations, effects, and custom voice lines."
    },
    {
      id: 3,
      image: "/images/TB.png",
      name: "Fractal Horns of Inner Abysm (Terrorblade)",
      price: 3499,
      description: "Fiery demon wings, glowing horns, and custom Metamorphosis effects."
    },
    {
      id: 4,
      image: "/images/LINA.png",
      name: "Fiery Soul of the Slayer (Lina)",
      price: 3499,
      description: "Lina engulfed in fire with custom animations and fiery kill streaks."
    },
    {
      id: 5,
      image: "/images/SF.png",
      name: "Demon Eater (Shadow Fiend)",
      price: "3499",
      description: "Shadow Fiend engulfed in darkness with custom animations and demon effects."
    },
    {
      id: 6,
      image: "/images/ZEUS.png",
      name: "Tempest Helm of the Thundergod (Zeus)",
      price: 3499,
      description: "Transforms Zeus with lightning effects, custom model, and voice lines."
    },
  ];

  const handleBuy = (arcanaName) => {
    console.log(`💎 You purchased: ${arcanaName}`);
  };

  return (
    <div>
      <h1>💎 Dota 2 Arcana Shop</h1>
      <div className="product-grid">
        {arcanas.map(item => (
          <ProductCard 
            key={item.id}
            image={item.image}
            name={item.name}
            price={item.price}
            description={item.description}
            onBuy={handleBuy}
          />
        ))}
      </div>
    </div>
  );
}

export default App;


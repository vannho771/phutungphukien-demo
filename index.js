
import { useState } from 'react';

export default function Home() {
  const [products, setProducts] = useState([
    { name: 'Bộ lọc dầu MG5', price: 450000, image: '/oil-filter.jpg' },
    { name: 'Gạt mưa MG ZS', price: 250000, image: '/wiper.jpg' }
  ]);

  const [form, setForm] = useState({ name: '', price: '', image: '' });

  const addProduct = () => {
    if (form.name && form.price && form.image) {
      setProducts([...products, { ...form, price: parseInt(form.price) }]);
      setForm({ name: '', price: '', image: '' });
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Auto Parts Marketplace</h1>
      <div style={{ marginBottom: 20 }}>
        <input placeholder="Tên sản phẩm" value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Giá" type="number" value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Link ảnh" value={form.image}
          onChange={e => setForm({ ...form, image: e.target.value })} />
        <button onClick={addProduct}>Đăng sản phẩm</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {products.map((p, i) => (
          <div key={i} style={{ border: '1px solid #ccc', padding: 10 }}>
            <img src={p.image} alt={p.name} style={{ width: '100%' }} />
            <h3>{p.name}</h3>
            <p>{p.price.toLocaleString()} VND</p>
          </div>
        ))}
      </div>
    </div>
  );
}

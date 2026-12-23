import { useState } from 'react'
import './App.css'

const urunler = [
  { ad: 'Patterned Women Jacket', aciklama: 'Premium quality', dosya: '01' },
  { ad: 'Men Jacket', aciklama: 'Fine craftsmanship and quality', dosya: '02' },
  { ad: 'Men Leather Jacket', aciklama: 'Classic leather jacket', dosya: '03' },
  { ad: 'Women Dress', aciklama: 'Elegant and comfortable', dosya: '04' },
  { ad: 'Men Vest', aciklama: 'Workwear vest', dosya: '05' },
  { ad: 'Men Coat', aciklama: 'Workwear coat', dosya: '06' },
  { ad: 'Women Leather Jacket', aciklama: 'Soft leather, tailored fit', dosya: '07' },
  { ad: 'Men Coat', aciklama: 'Warm winter coat', dosya: '08' },
  { ad: 'Men Leather Jacket', aciklama: 'Biker style leather jacket', dosya: '09' },
  { ad: 'Red Top', aciklama: 'Casual top', dosya: '10' },
  { ad: 'Khaki Top', aciklama: 'Casual top', dosya: '11' },
  { ad: 'Fleece Jacket', aciklama: 'Soft and warm', dosya: '12' },
  { ad: 'Women Jacket', aciklama: 'Everyday jacket', dosya: '13' },
  { ad: 'Women Tracksuit Bottom', aciklama: 'Comfortable fit', dosya: '14' },
]

const urunFotolari = import.meta.glob('../src/assets/urunler/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })
const galeriFotolari = import.meta.glob('./assets/galeri/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })

function fotoBul(liste, no) {
  const anahtar = Object.keys(liste).find((k) => {
    const dosya = k.split('/').pop().replace(/\.[^.]+$/, '')
    return dosya === no
  })
  return anahtar ? liste[anahtar] : null
}

const heroStil = {
  backgroundImage: 'linear-gradient(rgba(13,36,56,0.82), rgba(13,36,56,0.82)), url("' + Object.values(galeriFotolari)[0] + '")',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
}

const fotoStil = {
  width: '100%',
  height: '250px',
  objectFit: 'cover',
  borderRadius: '10px',
  display: 'block',
  marginBottom: '14px',
}

function App() {
  const [menuAcik, setMenuAcik] = useState(false)
  const whatsapp = 'https://wa.me/905530627872'

  function formGonder(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const mesaj = 'Name: ' + f.get('name') + '\nE-mail: ' + f.get('email') + '\nCountry: ' + f.get('country') + '\n\n' + f.get('message')
    window.open(whatsapp + '?text=' + encodeURIComponent(mesaj), '_blank')
  }

  return (
    <>
      <header className="header">
        <div className="container header-ic">
          <a href="#top" className="logo">ORTEX <span>GLOBAL</span></a>
          <button className="menu-btn" onClick={() => setMenuAcik(!menuAcik)}>☰</button>
          <nav className={menuAcik ? 'nav acik' : 'nav'}>
            <a href="#products">Products</a>
            <a href="#gallery">Workshop</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="top" className="hero" style={heroStil}>
        <div className="container">
          <p className="etiket">APPAREL MANUFACTURER · TURKEY</p>
          <h1>Turkish Apparel Manufacturer for Wholesale &amp; Private Label</h1>
          <p className="alt">
            We produce all kinds of garments in our own workshop in Istanbul.
            Bulk orders, custom designs and your own brand label.
          </p>
          <div className="hero-btns">
            <a href={whatsapp} className="btn" target="_blank" rel="noreferrer">Get a Quote on WhatsApp</a>
            <a href="#products" className="btn btn-cizgili">View Products</a>
          </div>
        </div>
      </section>

      <section id="products" className="bolum">
        <div className="container">
          <h2>Our Products</h2>
          <p className="aciklama">Ready to produce in bulk for your order.</p>
          <div className="grid">
            {urunler.map((u, i) => (
              <div className="kart" key={i}>
                {fotoBul(urunFotolari, u.dosya) && (
                  <img src={fotoBul(urunFotolari, u.dosya)} alt={u.ad} style={fotoStil} />
                )}
                <h3>{u.ad}</h3>
                <p>{u.aciklama}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="bolum gri">
        <div className="container">
          <h2>Our Workshop</h2>
          <p className="aciklama">Photos from our production facility in Istanbul.</p>
          <div className="grid">
            {Object.values(galeriFotolari).map((foto, i) => (
              <img key={i} src={foto} alt="ORTEX GLOBAL" style={fotoStil} />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bolum">
        <div className="container iki-kolon">
          <div>
            <h2 className="sol">Contact</h2>
            <p>📞 WhatsApp: +90 553 062 78 72</p>
            <p>✉️ hsnmzgn7256@gmail.com</p>
            <p>📍 Istanbul, Turkey</p>
            <a href={whatsapp} className="btn" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          </div>
          <form className="form" onSubmit={formGonder}>
            <input name="name" type="text" placeholder="Your name / Company" required />
            <input name="email" type="email" placeholder="E-mail" required />
            <input name="country" type="text" placeholder="Country" />
            <textarea name="message" rows="5" placeholder="Which products, how many pieces per style, target price..." required></textarea>
            <button type="submit" className="btn">Send on WhatsApp</button>
          </form>
        </div>
      </section>

      <a href={whatsapp} className="wa" target="_blank" rel="noreferrer" aria-label="WhatsApp">💬</a>

      <footer className="footer">
        © {new Date().getFullYear()} ORTEX GLOBAL — Apparel Manufacturer, Turkey
      </footer>
    </>
  )
}

export default App

import { useState } from 'react'
import './App.css'

const urunler = [
  { ad: 'T-Shirts & Polos', aciklama: 'Single jersey, cotton and blends, prints and embroidery', dosya: '10' },
  { ad: 'Hoodies & Sweatshirts', aciklama: 'Fleece and french terry, zip and pullover', dosya: '01' },
  { ad: 'Jackets & Outerwear', aciklama: 'Bomber, puffer, fleece and padded styles', dosya: '08' },
  { ad: 'Leather Garments', aciklama: 'Leather jackets and shirts, lined and unlined', dosya: '03' },
  { ad: 'Workwear', aciklama: 'Vests, trousers and work jackets with utility details', dosya: '05' },
  { ad: 'Dresses', aciklama: 'Casual and printed dresses, woven and knit', dosya: '04' },
  { ad: 'Trousers & Denim', aciklama: 'Joggers, chinos, jeans and sweatpants', dosya: '06' },
  { ad: 'Men & Women Coats', aciklama: 'Wool and padded coats for all seasons', dosya: '02' },
]

const kapasite = [
  { deger: '50,000+', etiket: 'Pieces per month' },
  { deger: '245', etiket: 'Machines' },
  { deger: '300', etiket: 'Operators' },
  { deger: '5', etiket: 'Days for samples' },
]

const tesisler = [
  { ad: 'Istanbul', aciklama: 'Own production facility — 45 machines, 50 operators. Cutting, sewing, finishing and packing.' },
  { ad: 'Batman', aciklama: 'Partner facility — 200 machines, 250 operators. High-volume production.' },
  { ad: 'Partner workshops', aciklama: 'Additional capacity for overflow and specialised processes.' },
]

const kapsam = [
  { ad: 'Private Label', aciklama: 'Your own designs, patterns, labels, hangtags and packaging.' },
  { ad: 'Cut, Make & Trim', aciklama: 'We cut, sew and finish to your specifications.' },
  { ad: 'Printing & Embroidery', aciklama: 'Screen print, DTG, sublimation and embroidery.' },
  { ad: 'Sampling', aciklama: 'Sample pieces ready in about 5 days, before bulk production.' },
  { ad: 'Quality Control', aciklama: 'Every order checked and measured before packing.' },
  { ad: 'Packing & Shipping', aciklama: 'Carton packing and worldwide delivery.' },
]

const surec = [
  { no: '01', ad: 'Inquiry', aciklama: 'Send your design, quantity and target price.' },
  { no: '02', ad: 'Quotation', aciklama: 'We reply with price, MOQ and lead time.' },
  { no: '03', ad: 'Sampling', aciklama: 'Sample ready in about 5 days.' },
  { no: '04', ad: 'Approval', aciklama: 'You approve the sample.' },
  { no: '05', ad: 'Production', aciklama: 'Bulk manufacturing in our own and partner facilities.' },
  { no: '06', ad: 'Quality Control', aciklama: 'Checked, measured and packed in cartons.' },
  { no: '07', ad: 'Shipping', aciklama: 'Delivery to your country.' },
]

const galeri = Object.values(import.meta.glob('./assets/galeri/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }))

const urunFotolari = import.meta.glob('./assets/urunler/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })

function fotoBul(dosya) {
  const anahtar = Object.keys(urunFotolari).find((k) => {
    const ad = k.split('/').pop().replace(/\.[^.]+$/, '')
    return ad === dosya
  })
  return anahtar ? urunFotolari[anahtar] : null
}

const heroStil = {
  backgroundImage: 'linear-gradient(rgba(13,36,56,0.85), rgba(13,36,56,0.85)), url("' + (galeri[0] || '') + '")',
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

const koyuAciklamaStil = {
  color: '#d5dee7',
}

const koyuNotStil = {
  color: '#ffffff',
  fontSize: '20px',
  fontWeight: 600,
  lineHeight: 1.6,
  textAlign: 'center',
  maxWidth: '800px',
  margin: '40px auto 0',
}

function App() {
  const [menuAcik, setMenuAcik] = useState(false)
  const whatsapp = 'https://wa.me/905530627872'

  function formGonder(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const mesaj = 'Name: ' + f.get('name') + '\nE-mail: ' + f.get('email') + '\nCountry: ' + f.get('country') + '\nProduct: ' + f.get('product') + '\nQuantity: ' + f.get('quantity') + '\n\n' + f.get('message')
    window.open(whatsapp + '?text=' + encodeURIComponent(mesaj), '_blank')
  }

  return (
    <>
      <header className="header">
        <div className="container header-ic">
          <a href="#top" className="logo">ORTEX <span>GLOBAL</span></a>
          <button className="menu-btn" aria-label="Menu" onClick={() => setMenuAcik(!menuAcik)}>☰</button>
          <nav className={menuAcik ? 'nav acik' : 'nav'} onClick={() => setMenuAcik(false)}>
            <a href="#services">Capabilities</a>
            <a href="#facilities">Facilities</a>
            <a href="#products">Production</a>
            <a href="#process">Process</a>
            <a href="#workshop">Workshop</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="top" className="hero" style={heroStil}>
        <div className="container">
          <p className="etiket">CONTRACT MANUFACTURING · PRIVATE LABEL · TURKEY</p>
          <h1>Apparel Production Partner in Turkey</h1>
          <p className="alt">
            We manufacture to your own designs, patterns and labels —
            from sampling to cartons, in our own facility and with our
            partner workshops.
          </p>
          <div className="hero-btns">
            <a href={whatsapp} className="btn" target="_blank" rel="noreferrer">Get a Quote on WhatsApp</a>
            <a href="#services" className="btn btn-cizgili">Our Capabilities</a>
          </div>
          <div className="sayilar">
            {kapasite.map((k) => (
              <div key={k.etiket}><strong>{k.deger}</strong><span>{k.etiket}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bolum">
        <div className="container">
          <h2>What We Do</h2>
          <p className="aciklama">Private label and contract manufacturing for brands, retailers and importers.</p>
          <div className="grid">
            {kapsam.map((k) => (
              <div className="kart" key={k.ad}>
                <h3>{k.ad}</h3>
                <p>{k.aciklama}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="facilities" className="bolum koyu">
        <div className="container">
          <h2>Our Facilities</h2>
          <p className="aciklama aciklama-koyu" style={koyuAciklamaStil}>
            Our own facility in Istanbul, backed by partner capacity in Batman.
          </p>
          <div className="grid">
            {tesisler.map((t) => (
              <div className="kart koyu-kart" key={t.ad}>
                <h3>{t.ad}</h3>
                <p>{t.aciklama}</p>
              </div>
            ))}
          </div>
          <p className="koyu-not" style={koyuNotStil}>
            Average output of 50,000 pieces per month, scalable up to 100,000
            with our partner facilities, depending on style and lead time.
          </p>
        </div>
      </section>

      <section id="products" className="bolum">
        <div className="container">
          <h2>What We Can Produce</h2>
          <p className="aciklama">
            These are examples from our production. We manufacture to your own designs and patterns.
          </p>
          <div className="grid">
            {urunler.map((u) => (
              <div className="kart" key={u.ad}>
                {fotoBul(u.dosya) && <img src={fotoBul(u.dosya)} alt={u.ad} style={fotoStil} />}
                <h3>{u.ad}</h3>
                <p>{u.aciklama}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bolum gri">
        <div className="container">
          <h2>How We Work</h2>
          <div className="grid">
            {surec.map((s) => (
              <div className="kart surec-kart" key={s.no}>
                <span className="no">{s.no}</span>
                <h3>{s.ad}</h3>
                <p>{s.aciklama}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="workshop" className="bolum">
        <div className="container">
          <h2>Inside Our Workshop</h2>
          <p className="aciklama">Photos from our production floor.</p>
          <div className="grid">
            {galeri.map((foto, i) => (
              <img key={i} src={foto} alt="ORTEX GLOBAL production" style={fotoStil} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bolum gri">
        <div className="container iki-kolon">
          <div>
            <h2 className="sol">About Us</h2>
            <p>
              ORTEX GLOBAL is an apparel manufacturer based in Istanbul, Turkey.
              We produce for brands, retailers and importers that need a reliable
              production partner.
            </p>
            <p>
              We handle the full process: cutting, sewing, finishing, quality
              control and carton packing. Samples are ready in about five days,
              so you can check the fit and the fabric before bulk starts.
            </p>
            <p className="vurgu">
              Minimum order: 300 pieces per style and colour.
            </p>
          </div>
          <div className="kutu">
            <strong>Why work with us</strong>
            <ul>
              <li>Own facility plus partner capacity for larger orders</li>
              <li>Sampling in about 5 days</li>
              <li>Private label with your own branding</li>
              <li>Carton packing and worldwide shipping</li>
              <li>Direct contact on WhatsApp</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="bolum">
        <div className="container iki-kolon">
          <div>
            <h2 className="sol">Contact</h2>
            <p>📞 WhatsApp: +90 553 062 78 72</p>
            <p>✉️ <a href="mailto:info@ortexglobal.com">info@ortexglobal.com</a></p>
            <p>📍 Istanbul, Turkey</p>
            <a href={whatsapp} className="btn" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          </div>
          <form className="form" onSubmit={formGonder}>
            <input name="name" type="text" placeholder="Your name / Brand" required />
            <input name="email" type="email" placeholder="E-mail" required />
            <input name="country" type="text" placeholder="Country" />
            <input name="product" type="text" placeholder="Product type (e.g. hoodies)" />
            <input name="quantity" type="text" placeholder="Quantity per style" />
            <textarea name="message" rows="4" placeholder="Your designs, target price, delivery date..." required></textarea>
            <button type="submit" className="btn">Send on WhatsApp</button>
          </form>
        </div>
      </section>

      <a href={whatsapp} className="wa" target="_blank" rel="noreferrer" aria-label="WhatsApp">💬</a>

      <footer className="footer">
        © {new Date().getFullYear()} ORTEX GLOBAL — Apparel Manufacturer, Istanbul, Turkey
        <br />
        <a href="mailto:info@ortexglobal.com">info@ortexglobal.com</a> · +90 553 062 78 72
      </footer>
    </>
  )
}

export default App

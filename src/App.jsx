import React from 'react'
import Hero from './components/Hero'
import ProductSection from './components/ProductSection'
import BulkOrders from './components/BulkOrders'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloating from './components/WhatsAppFloating'
import { products } from './data/products'
import AboutUs from "./components/AboutUs";
import Licenses from "./components/Licenses";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import CoconutOilSection from "./components/CoconutOilSection";
import DontSellOnline from './components/DontSellOnline'
import CustomerConnections from './components/CustomerConnections'
import VanyaJourney from './components/VanyaJourney'
import CommunityStallRequest from './components/CommunityStallRequest'
import GoogleReviews from './components/GoogleReviews'
import VanyaLeafFlight from './components/VanyaLeafFlight'


export default function App() {

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const masalas = products.filter(p => p.category === 'Masala')
  const rawSpices = products.filter(p => p.category === 'Raw Spice')
  const beverages = products.filter(p => p.category === 'Beverage')
  const nutsHoney = products.filter(p => p.category === 'Nuts & Honey')


  return (
    <div className="min-h-screen font-body">
      <VanyaLeafFlight />
      
      <Helmet>
        <title>
          Vanya Eco Products | Authentic Wayanad Spices, Masalas & Export Quality Kerala Products
        </title>

        <meta
          name="description"
          content="Authentic spices, masalas, teas, coffees, coconut oils, nuts, and honey from Wayanad, Kerala. Vanya Eco Products sources from trusted farms and processes products in small batches for freshness, purity, traditional flavour, and bulk export quality."
        />

        <meta
          name="keywords"
          content="Vanya Eco Products, Flavours by Vanya, Wayanad spices, Kerala spices, authentic masalas, natural spices, pure spices, traditional Kerala masalas, Wayanad tea, Wayanad coffee, raw pepper, cardamom from Kerala, cold pressed coconut oil, vendha velichenna, small batch spices, preservative free spices, bulk spice suppliers, spice export from India, Kerala spice exporters, wholesale spices Kerala"
        />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href="https://www.vanyaecoproducts.in/" />
      </Helmet>


      <main >
        <Hero />
        <VanyaJourney />
        <ProductSection id="masalas" title="Masalas" subtitle="Handcrafted masalas that blend tradition, purity, and the soulful taste of Kerala in every pinch." products={masalas} />
        <ProductSection id="raw-spices" title="Spices" subtitle="From Wayanad’s misty hills come spices that breathe aroma, warmth, and authenticity into every creation." products={rawSpices} />
        <ProductSection id="beverages" title="Tea & Coffee" subtitle="Brewed from Wayanad’s lush estates smooth, aromatic blends that awaken your senses and soothe your soul." products={beverages} />
        <ProductSection id="nutsHoney" title="Nuts & Honey" subtitle="Golden honey and wholesome nuts a symphony of health, purity, and Wayanad’s natural richness." products={nutsHoney} />
        <CoconutOilSection id="coconut-oil"
          products={products.filter(p => p.category === 'Coconut Oil')}
        />
        <AboutUs />
        <CustomerConnections />
        <GoogleReviews />
        <CommunityStallRequest />
        <DontSellOnline />
        <BulkOrders />
        <Contact />
        <Licenses />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  )
}
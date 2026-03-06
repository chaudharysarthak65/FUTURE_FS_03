import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import MenuSection from '../components/MenuSection';
import FeaturedDishes from '../components/FeaturedDishes';
import Testimonials from '../components/Testimonials';
import Gallery from '../components/Gallery';
import Reservation from '../components/Reservation';

const Home = () => {
  return (
    <div className="bg-brand-cream">
      <Hero />
      <AboutSection />
      <FeaturedDishes />
      <MenuSection preview={true} />
      <Testimonials />
      <Gallery />
      <Reservation />
    </div>
  );
};

export default Home;

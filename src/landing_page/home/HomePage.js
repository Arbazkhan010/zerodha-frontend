import React from 'react';
import Hero from './Hero';
import Awards from './Awards';
import Stats from './Stats';
import Pricing from './pricing';
import OpenAcoount from '../openAccount';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Eduction from './Eduction';
function HomePage() {
    return ( 
     <div className="container-fluid mt-5">
      <Hero/>
      <Awards/>
      <Stats/>
      <Pricing/>
      <Eduction/>
      <OpenAcoount/>
    </div>
    );
}

export default HomePage;
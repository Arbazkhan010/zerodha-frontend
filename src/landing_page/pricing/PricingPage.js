import React from 'react';
import Hero from './Hero';
import Brokerage from './Brokerage';
import Navbar from '../Navbar';
import OpenAcoount from '../openAccount';
import Footer from '../Footer';
function PricingPage() {
    return ( 
        <>
         <Hero/>
         <OpenAcoount/>
         <Brokerage/>
        </>
   );
}

export default PricingPage;
import React, { useState } from "react";
import "./App.css";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

function App() {
  const [activeOffer, setActiveOffer] = useState(null);
  return (
    <div className="App">
         <div className="social-links">
        <a 
          href="https://www.facebook.com/share/1H3maMfSE2/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="icon facebook"
        >
          <FaFacebook />
        </a>

        <a 
          href="https://www.instagram.com/official__priyanka_mua?igsh=MWI4OGNneGYyajY5MQ==" 
          target="_blank" 
          rel="noopener noreferrer"
          className="icon instagram"
        >
          <FaInstagram />
        </a>

        <a 
          href="https://www.youtube.com/@PriyankaBridalMeakup" 
          target="_blank" 
          rel="noopener noreferrer"
          className="icon youtube"
        >
          <FaYoutube />
        </a>
        <h1 className="title">🎉 Priyanka Makeover Festival Offers 🎉</h1>
      </div>
<section class="hero">
</section>
<div class="refer">
  <h1>रेफ़र करें और जीतें ऑफ़र
अगर आप अपने दोस्तों या परिवार के सदस्यों को पार्लर आने के लिए रेफर करते है और आने वाला व्यक्ति रु.100 से अधिक खर्च करता है,
 तो भेजने वाले व्यक्ति को रु.100 की छूट मिलेगी</h1>
</div>
      {/* Buttons */}
      <div className="offers">
        <div className="offer-card diwali" onClick={() => setActiveOffer("diwali")}>
          ✨ Diwali Special ✨
        </div>
        <div className="offer-card durga" onClick={() => setActiveOffer("durga")}>
          🌸 Durga Puja Glow 🌸
        </div>
        <div className="offer-card chhath" onClick={() => setActiveOffer("chhath")}>
          🌞 Chhath Puja Shine 🌞
        </div>
         <div className="offer-card bumper" onClick={() => setActiveOffer("bumper")}>
          🎉 Bumper Offer 🎉
        </div>
      </div>

      {/* Animation Section */}
      <div className="animation-section">
        {/* 🔥 Diwali Crackers + Links */}
        {activeOffer === "diwali" && (
          <div className="cracker-container">
            <div className="cracker"></div>
            <div className="cracker"></div>
            <div className="cracker"></div>
            <h2>💥 Happy Diwali 💥</h2>
             <ul className="offer-list">
              <li>💅 15% OFF on Full Body Care</li>
              <li>🌿 10% OFF on  Hair Treatment package</li>
              <li>💆 Spend Rs.500-2000 and get a surprise gift</li>
              <li>👰 Festival Bleach Special Offer:-
   Bleach के बाद Eyebrow or Upperlips Free होगा</li>
            </ul>
          </div>
        )}

        {/* 🌸 Durga Maa */}
        {activeOffer === "durga" && (
          <div className="durga-photo">
            <img
              src="https://wallpapers.com/images/high/durga-maa-pictures-hehcdr18ntarbo0a.webp"
              alt="Durga Maa"
            />
            <p>🌸 Maa Durga Blessings 🌸</p>
             <ul className="offer-list">
              <li>💅 15% OFF on Full Body Care</li>
              <li>🌿 10% OFF on  Hair Treatment package</li>
              <li>💆 Spend Rs.500-2000 and get a surprise gift</li>
              <li>👰 Festival Bleach Special Offer:-
   Bleach के बाद Eyebrow or Upperlips Free होगा</li>
            </ul>
          </div>
        )}

        {/* 🌞 Chhath Puja */}
        {activeOffer === "chhath" && (
          <div className="chhath-sun">
            <div className="sun"></div>
            <h3>🌞 Chhath Puja Special Offers 🌞</h3>
             <ul className="offer-list">
              <li>💅 15% OFF on Full Body Care</li>
              <li>🌿 10% OFF on  Hair Treatment package</li>
              <li>💆 Spend Rs.500-2000 and get a surprise gift</li>
              <li>👰 Festival Bleach Special Offer:-
   Bleach के बाद Eyebrow or Upperlips Free होगा</li>
            </ul>
          </div>
        )}

         {/* 🌞 bumper offer */}
        {activeOffer === "bumper" && (
          <div className="bumper-offer">
            <h3> 🎉Special Bumper Offer In This Festival🎉 </h3>
             <ul className="offer-list">
             <b><li>🎉Bumper prize🎉</li></b>
              <li>जब एक परिवार से दो लोग 1500+1500 रुपये की सर्विस लेते हैं,<br></br>तो एक सर्विस वाउचर मिलेगा
अगली बार सर्विस वाउचर पर 200 रुपये की छूट</li>
<b><li>👰Permanent Straightning Bumper Dhamaka Offer👰</li></b>
<li>permanent straightning के 1 Month बाद
       Hair Spa Free.</li>
            </ul>
          </div>
        )}
      </div>
      
    </div>
    
  );
  
}


export default App;

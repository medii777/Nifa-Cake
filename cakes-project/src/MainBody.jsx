import { useState, useEffect } from 'react';
import Nav from './Nav';

function MainBody () {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  // Carousel data
  const slides = [
    {
      image: './src/assets/GGG.png',
      title: 'MAGIC IN EVERY WISH',
      subtitle: 'BIRTHDAY CAKES',
      bgColor: 'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)'
    },
     {
      image: './src/assets/cake n.jpg',
      title: 'HAVE DELICOUS CAKE',
      subtitle: 'wow Cake',
      bgColor: 'linear-gradient(135deg, #201914ff 0%, #0a0a0aff 100%)'
    },
    {
      image: './src/assets/RRR.png',
      title: 'EVERY SLICE, A LOVE STORY',
      subtitle: 'LOVED CAKES',
      bgColor: 'linear-gradient(135deg, #8B008B 0%, #DA70D6 100%)'
    },
      {
      image: './src/assets/cakenn.jpg',
      title: 'MAKE YOUR ANNIVERSARY SPECIAL',
      subtitle: 'NEW CAKES',
      bgColor: 'linear-gradient(135deg, #abaffbff 0%, #6eb7deff 100%)'
    },
     {
      image: './src/assets/rabit cake.jpg',
      title: 'FLUFFIEST PANCAKE',
      subtitle: 'RABBIT PANCAKE',
      bgColor: 'linear-gradient(135deg, #a5988eff 0%, #d03737ff 100%)'
    },
     {
      image: './src/assets/cakoo.jpg',
      title: 'LOVERS WISHED CAKE',
      subtitle: 'YOU ARE MY CAKE',
      bgColor: 'linear-gradient(135deg, #691421ff 0%, #760101ff 100%)'
    },
     {
      image: './src/assets/cakeff.jpg',
      title: 'CUSTOM CAKE',
      subtitle: 'WHAT DO YOU WANT?',
      bgColor: 'linear-gradient(135deg, #7b6ef4ff 0%, #a8adddff 100%)'
    },
    {
      image: './src/assets/EEE.png',
      title: 'CELEBRATE EVERY MOMENT',
      subtitle: 'CUSTOM CAKES',
      bgColor: 'linear-gradient(135deg, #FF6347 0%, #FFB6C1 100%)'
    }
  ];

  // Auto-switch slides every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer); // Cleanup timer
  }, [slides.length]);
 
  const Order = () => {
  setIsOpen(true);
  }
  const NotOrder = () => {
    setIsOpen(false);
  }
  return(
    <>
      <Nav name="Nifa cakes" text="signup/login" />
      
      {/* Carousel Container */}
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ background: slide.bgColor }}
          >
            <div className="slide-content">
              <div className="slide-text">
                <h1 className="slide-title">{slide.title}</h1>
                <h2 className="slide-subtitle">{slide.subtitle}</h2>
                <button className="order-btn" onClick={Order}>ORDER NOW</button>
              </div>
              <div className="slide-image">
                <img src={slide.image} alt={slide.subtitle} />
              </div>
            </div>
          </div>
        ))}
        
        {/* Slide Indicators */}
        <div className="slide-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
      {isOpen && (
        <div className="modal">
          <div>
            <button onClick={NotOrder}>
              X
            </button>
            <h1>Cake message</h1>
            <input type="text" placeholder='write your wish' />
            <h1>Your address</h1>
            <input type="text" placeholder='Location' />
            <button>Submit</button>
          </div>
        </div>
      )}
    </>
  )
}



export default MainBody;
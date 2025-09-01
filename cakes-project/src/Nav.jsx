import React from "react";
import { useState } from "react";
import { IoPerson } from "react-icons/io5"; 
 function Nav(props) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };


  const modalStyles = {
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
    },
    content: {
      backgroundColor: "white",
      padding: "20px",
      borderRadius: "8px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      position: "relative",
      width: "300px",
    },
    closeButton: {
      position: "absolute",
      top: "8px",
      right: "8px",
      fontSize: "16px",
      border: "none",
      background: "none",
      cursor: "pointer",
      color: "#666",
    },
    input: {
      width: "100%",
      padding: "8px",
      border: "1px solid #ccc",
      borderRadius: "4px",
      marginBottom: "10px",
    },
    otpButton: {
      backgroundColor: "red",
      color: "white",
      padding: "8px 100px",
      borderRadius: "4px",
      border: "none",
      cursor: "pointer",
      marginTop: "10px",
    },
    terms: {
      fontSize: "12px",
      marginTop: "10px",
      textAlign: "center",
    },
  };

    const menuItems = {
      'Relationship': ['Cakes For Friend', 'Cakes For Father', 'Cakes For Husband', 'Cakes For Brother', 'Cakes For Boyfriend'],
      'Celebration': ['Birthday Cakes', 'Anniversary Cakes', 'Wedding Cakes', 'New Year Cakes'],
      'Dessert': ['Chocolate Cakes', 'Vanilla Cakes', 'Red Velvet', 'Cheesecakes'],
      'Custom': ['Photo Cakes', 'Designer Cakes', 'Theme Cakes']
    };

    // Event handlers
    const handleItemClick = (itemName) => {
     setHoveredItem(null);
    };

    const handleMouseEnter = (itemName) => {
      setHoveredItem(itemName);
    };

    const handleMouseLeave = () => {
      setHoveredItem(null);
    };
    return (
      <div>
        <header className="nav-cake">
          <h2 className="nav-title" >{props.name}</h2>
          <div className="tog" onClick={openModal}>
            <button className="person"> <IoPerson style={{color: 'red'}} /> </button>
            <p className="sign" >{props.text}</p>
         </div>
       </header>
       <section className="main-content">
            <ul>
              {Object.keys(menuItems).map((category) => (
                <li 
                  key={category}
                  onMouseEnter={() => handleMouseEnter(category)}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => handleItemClick(category)}
                  style={{ position: 'relative' }}
                >
                  {category}
                  {hoveredItem === category && (
                    <div className="dropdown-menu">
                      {menuItems[category].map((item, index) => (
                        <div 
                          key={index} 
                          className="dropdown-item"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleItemClick(item);
                          }}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
  {isOpen && (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.content}>
            <button style={modalStyles.closeButton} onClick={closeModal}>
              X
            </button>
            <h2>Login / Sign Up! 👋</h2>
            <p>Please enter your mobile number</p>
            <div className="mt-4">
              <input type="tel" placeholder="+251 | 10 digit mobile number" style={modalStyles.input} />
            </div>
            <button style={modalStyles.otpButton}>Get OTP →</button>
            <p style={modalStyles.terms}>
              By continuing I agree to Nifa's <a href="#" style={{ color: 'blue' }}>Terms & Conditions</a> and <a href="#" style={{ color: 'blue' }}>Privacy Policy</a>
            </p>
          </div>
        </div>
      )}
    </div>
    
  );
}

export default Nav;                   
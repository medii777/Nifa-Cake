import React from "react";
import { useState } from "react";
import { FaInstagram } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { RiTelegram2Line } from "react-icons/ri";
import { TbXboxX } from "react-icons/tb";
import { MdOutlineMessage } from "react-icons/md";
import MainBody from "./MainBody";


function Fotterr() {
  const [isOpen, setIsOpen] = useState(true);
  
  const closeModal = () => {
    setIsOpen(false);
  }
  
  const openModal = () => {
    setIsOpen(true);
  }
  return (
    <>
      <MainBody />
      {isOpen && (
    <div className="icond">
       
          <FiPhone />
          <FaWhatsapp />
          <FaInstagram />
          <RiTelegram2Line />
          <TbXboxX onClick={closeModal} className="closee" />
      </div>
      )} 
      {!isOpen && (
      <div onClick={openModal} className="messo">
      <MdOutlineMessage />
      </div>)}
      <footer style={{ backgroundColor: 'red' }}>
        <div style={{height: '60px', textAlign: 'center', paddingTop: '5px', color: 'white'}}>
          <p>&copy; {new Date().getFullYear()} Nifa Cakes. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Fotterr;

import React, { useState } from 'react'
import './App.css';
import Modal from './components/Modal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }
  const handleClose = () => {
    setIsModalOpen(false)
  }

  return (
    <div className="App">
      <button onClick={handleOpenModal} className="open-modal">Open Modal</button>
      <Modal isOpen={ isModalOpen} onClose ={handleClose} />
    </div>
  );
}

export default App;

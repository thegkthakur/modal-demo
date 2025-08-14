import './modal.css'
const Modal = ({isOpen, onClose}) => {

  const modalTitle = "Modal Demo"
  const modalMessage = " This is for the demo purpose only"
  if (!isOpen) return null
  
  return (
    <div className="modal-overlay">
      <div className="modal fed-in">
        <h4>Title : {modalTitle}</h4>
        <p> Message : {modalMessage}</p>
        <button className="modal-close" onClick={onClose}>Close</button>
      </div>
    </div>
  )
}

export default Modal;
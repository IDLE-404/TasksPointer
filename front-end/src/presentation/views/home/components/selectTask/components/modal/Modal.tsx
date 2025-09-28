import React from 'react'
import styles from "./style/Styles.module.css"
import { IoClose } from "react-icons/io5";

type ModalProps ={
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
};

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null

  return (
    <div className={styles.containerOverlay} onClick={onClose}>
        <div className={styles.content} onClick={(e) => e.stopPropagation()}>
            <button className={styles.buttonAdd} onClick={onClose}><IoClose className={styles.closeBtn} /></button>
            {children}
        </div>
    </div>
  )
}

export default Modal
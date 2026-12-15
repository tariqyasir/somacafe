import { useState } from 'react';

export const useModal = (open = false) => {
  const [isOpen, setIsOpen] = useState(open);

  function toggleModal() {
    setIsOpen(!isOpen);
  }

  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  return {
    isOpen,
    closeModal,
    openModal,
    toggleModal,
  };
};

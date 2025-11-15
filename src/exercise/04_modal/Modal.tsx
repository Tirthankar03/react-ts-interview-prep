import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./Modal.css";
interface Props {
  isOpen: boolean;
  SetIsOpen: (isOpen: boolean) => void;
}

const ModalExcercise = () => {
  const [isOpen, SetIsOpen] = useState<boolean>(false);

  return (
    <div>
      <button
        onClick={() => SetIsOpen(!isOpen)}
        style={{ backgroundColor: "blanchedalmond" }}
      >
        Button
      </button>

      {isOpen && <ModalContent isOpen={isOpen} SetIsOpen={SetIsOpen}/>}
    </div>
  );
};

function ModalContent({ isOpen, SetIsOpen }: Props) {
  
  useEffect(() => {
    const body = document.querySelector("body");
    if (body) {
      body.style.overflowY = isOpen ? "hidden" : "scroll";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const content = (
    <div className="modal" onClick={() => SetIsOpen(false)}>
      <div className="modalCard" onClick={(e) => e.stopPropagation()}>
      <div className="modalCardContent">I'm a modal dialog</div>
      <button onClick={() => SetIsOpen(false)}>Close</button>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

export default ModalExcercise;

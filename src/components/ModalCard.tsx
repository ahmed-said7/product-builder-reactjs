import type { ReactNode } from "react";
import "../css/ModalCard.css";
interface IModalProps {
  children: ReactNode;
}
const ModalCard = (props: IModalProps) => {
  return <div className="modal-overlay">{props.children}</div>;
};

export default ModalCard;

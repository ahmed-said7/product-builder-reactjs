import type { ReactNode } from "react";
import "../css/ModalCard.css";
import type { ICategory } from "../interfaces";
import { categories } from "../data";
import "../css/Category.css";

interface ISelectProps {
  children?: ReactNode;
  setIsOpenSelect: (v: boolean) => void;
  setSelectedCategory: (v: ICategory) => void;
  selectedCategory: ICategory | null;
  isOpenSelect: boolean;
}
export const CategorySelect = ({
  setIsOpenSelect,
  setSelectedCategory,
  selectedCategory,
  isOpenSelect,
}: ISelectProps) => {
  const handleSelect = (category: ICategory) => {
    setSelectedCategory(category);
    setIsOpenSelect(false);
  };

  return (
    <div className="category-select">
      <div className="selected" onClick={() => setIsOpenSelect(!isOpenSelect)}>
        <div className="selected-info">
          <span>{selectedCategory?.name || "Select Category"}</span>
        </div>
        <span className="arrow">{isOpenSelect ? "▲" : "▼"}</span>
      </div>

      {/* Dropdown */}
      {isOpenSelect && (
        <div className="dropdown">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="option"
              onClick={() => handleSelect(cat)}
            >
              <img src={cat.imageURL} alt={cat.name} />
              <span>{cat.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

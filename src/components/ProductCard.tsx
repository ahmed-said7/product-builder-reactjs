interface IProps {
  product: IProduct;
  setProductToEdit: (val: IProduct) => void;
  setIsOpenEditModal: (val: boolean) => void;
  setProductToEditIdx: (val: number) => void;
  index: number;
  setSelectedCategory: (cat: ICategory) => void;
  setIsOpenConfirmModal: (v: boolean) => void;
}
import "../css/Product.css";
import type { ICategory, IProduct } from "../interfaces";
import { txtSlicer } from "../utils/functions";
export const ProductCard = (props: IProps) => {
  console.log(props);
  const ProductData = props.product;
  const renderedColors = ProductData.colors.map((color) => (
    <span className="circle-span" style={{ background: color }}></span>
  ));
  return (
    <div className="product-card" key={ProductData.id}>
      <img
        src={ProductData.imageURL}
        height={100}
        alt="product"
        className="product-card__image"
      />
      <h3 className="product-card__title">{ProductData.title}</h3>
      <p className="product-card__description">
        {txtSlicer(ProductData.description)}
      </p>

      <div className="product-card__colors">
        <span className="product-card__color"></span>
        <span className="product-card__color"></span>
        <span className="product-card__color"></span>
      </div>

      <div className="product-card__details">
        <span className="product-card__price">{ProductData.price}</span>
        <div className="product-card__category">
          <img
            src={ProductData?.category?.imageURL}
            alt={ProductData?.category?.name}
            height={30}
            className="product-card__category-image"
          />
          <span className="product-card__category-name">
            {ProductData?.category?.name}
          </span>
        </div>
      </div>

      <div className="colors-div">{renderedColors}</div>

      <div className="product-card__actions">
        <button
          className="product-card__btn product-card__btn--edit"
          onClick={() => {
            props.setIsOpenEditModal(true);
            props.setProductToEdit(props.product);
            props.setProductToEditIdx(props.index);
            props.setSelectedCategory(props.product?.category as ICategory);
          }}
        >
          Edit
        </button>
        <button
          className="product-card__btn product-card__btn--delete"
          onClick={() => {
            props.setIsOpenConfirmModal(true);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

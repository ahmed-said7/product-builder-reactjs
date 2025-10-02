import "./css/App.css";
import { ProductCard } from "./components/ProductCard";
import "./css/Cards.css";
import { colors, formInputsList, productList } from "./data";
import { useState, type ChangeEvent, type FormEvent } from "react";
import ModalCard from "./components/ModalCard";
import type { ICategory, IProduct } from "./interfaces";
import { productValidation } from "./validation";
import { v4 as uuid } from "uuid";
import { CategorySelect } from "./components/Select";
function App() {
  const defaultProductObj = {
    title: "",
    description: "",
    imageURL: "",
    price: "",
    colors: [],
    category: {
      name: "",
      imageURL: "",
    },
  };

  const [isOpenSelect, setIsOpenSelect] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<ICategory | null>(
    null,
  );

  const [products, setProducts] = useState<IProduct[]>(productList);

  const [product, setProduct] = useState<IProduct>(defaultProductObj);

  const [tempColors, setTempColor] = useState<string[]>([]);

  const [isOpen, setIsOpen] = useState(false);

  const [errors, setErrors] = useState({
    title: "",
    description: "",
    imageURL: "",
    price: "",
  });

  const [productToEdit, setProductToEdit] =
    useState<IProduct>(defaultProductObj);
  const [productToEditIdx, setProductToEditIdx] = useState<number>(0);
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);

  const [isOpenConfirmModal, setIsOpenConfirmModal] = useState(false);

  const removeModalHandler = () => {
    const data = products.filter((val, i) => i != productToEditIdx);
    setProducts(data);
    setIsOpenConfirmModal(false);
  };

  const closeConfirmModal = () => {
    setIsOpenConfirmModal(false);
  };
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProduct({
      ...product,
      [name]: value,
    });
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const onChangeEditHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProductToEdit({
      ...productToEdit,
      [name]: value,
    });
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const onSubmitHandler = (e: FormEvent) => {
    e.preventDefault();
    // console.log('product is', product);
    const errors = productValidation(product);

    const hasError = Object.values(errors).some((val) => val !== "");

    if (hasError) {
      console.log("has error is", hasError);
      setErrors(errors);
      return;
    }

    setIsOpen(!isOpen);
    document
      .getElementsByClassName("main-section")[0]
      .classList.toggle("cards-opacity");
    setProduct(defaultProductObj);
    setTempColor([]);
    setProducts((prev) => [
      {
        ...product,
        id: uuid(),
        colors: tempColors,
        category: selectedCategory as ICategory,
      },
      ...prev,
    ]);
    console.log("colors is", tempColors);
  };

  const onSubmitEditHandler = (e: FormEvent) => {
    e.preventDefault();
    // console.log('product is', product);
    const errors = productValidation(productToEdit);

    const hasError = Object.values(errors).some((val) => val !== "");

    if (hasError) {
      console.log("has error is", hasError);
      setErrors(errors);
      return;
    }

    products[productToEditIdx] = {
      ...productToEdit,
      category: selectedCategory as ICategory,
      colors: tempColors.concat(productToEdit.colors),
    };

    setProducts(products);

    setIsOpenEditModal(!isOpenEditModal);
    setTempColor([]);
    setProductToEdit(defaultProductObj);
    setSelectedCategory(null);

    console.log("product to edit is", productToEdit);
  };

  const onSubmitEditCancel = () => {
    setIsOpenEditModal(!isOpenEditModal);
    setTempColor([]);
    setProductToEdit(defaultProductObj);
    setErrors({ title: "", description: "", imageURL: "", price: "" });
    setTempColor([]);
    console.log("colors is", tempColors);
  };

  const onSubmitCancel = () => {
    setProduct(defaultProductObj);
    setIsOpen(!isOpen);
    document
      .getElementsByClassName("main-section")[0]
      .classList.toggle("cards-opacity");

    setErrors({ title: "", description: "", imageURL: "", price: "" });
    setTempColor([]);
    console.log("colors is", tempColors);
  };

  const renderFormInputList = formInputsList.map((input) => (
    <div key={input.id} className="form-group">
      <label htmlFor={input.id} className="form-label">
        {input.label}
      </label>
      <input
        type={input.type}
        id={input.id}
        name={input.name}
        className="form-input"
        onChange={onChangeHandler}
        value={product[input.name]}
      />
      {errors[input.name] && (
        <span className="from-span-error">{errors[input.name]}</span>
      )}
    </div>
  ));

  const renderFormEditList = formInputsList.map((input) => (
    <div key={input.id} className="form-group">
      <label htmlFor={input.id} className="form-label">
        {input.label}
      </label>
      <input
        type={input.type}
        id={input.id}
        name={input.name}
        className="form-input"
        onChange={onChangeEditHandler}
        value={productToEdit[input.name]}
      />
      {errors[input.name] && (
        <span className="from-span-error">{errors[input.name]}</span>
      )}
    </div>
  ));

  const renderedPrpducts = products.map((data, i) => (
    <ProductCard
      setSelectedCategory={setSelectedCategory}
      index={i}
      product={data}
      key={data.id}
      setIsOpenEditModal={setIsOpenEditModal}
      setProductToEdit={setProductToEdit}
      setProductToEditIdx={setProductToEditIdx}
      setIsOpenConfirmModal={setIsOpenConfirmModal}
    />
  ));

  const renderedColors = colors.map((color) => (
    <span
      key={color}
      className="circle-span"
      style={{ background: color }}
      onClick={() => {
        console.log("temp colors is", tempColors);
        if (tempColors.includes(color)) {
          setTempColor((prev) => prev.filter((value) => value != color));
          return;
        }
        if (productToEdit.colors.includes(color)) {
          setProductToEdit({
            ...productToEdit,
            colors: productToEdit.colors.filter((v) => v != color),
          });
          return;
        }
        setTempColor((prev) => [...prev, color]);
        console.log("colors is", tempColors);
      }}
    ></span>
  ));

  const renderedTempColors = tempColors.map((color) => {
    return (
      <span style={{ backgroundColor: color }} className="temp-color-span">
        {color}
      </span>
    );
  });

  const renderedTempEditColors = productToEdit.colors
    .concat(tempColors)
    .map((color) => {
      return (
        <span style={{ backgroundColor: color }} className="temp-color-span">
          {color}
        </span>
      );
    });

  return (
    <>
      <div className="main-section">
        <button
          className="add-product"
          onClick={() => {
            setIsOpen(!isOpen);
            document
              .getElementsByClassName("main-section")[0]
              .classList.toggle("cards-opacity");
          }}
        >
          {" "}
          add product{" "}
        </button>
        <div className="cards">{renderedPrpducts}</div>
      </div>
      {isOpen && (
        <ModalCard>
          <h4 className="modal-title">Add A New Product</h4>
          <form className="add-product-form" onSubmit={onSubmitHandler}>
            {renderFormInputList}
            <div className="colors-div">{renderedColors}</div>
            {tempColors.length > 0 && (
              <div className="temp-color-div">{renderedTempColors}</div>
            )}
            <CategorySelect
              setIsOpenSelect={setIsOpenSelect}
              setSelectedCategory={setSelectedCategory}
              isOpenSelect={isOpenSelect}
              selectedCategory={selectedCategory}
            ></CategorySelect>
            <div className="form-actions">
              <button className="btn btn-submit">Submit</button>
              <button
                type="button"
                className="btn btn-cancel"
                onClick={onSubmitCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </ModalCard>
      )}
      {isOpenEditModal && (
        <ModalCard>
          <h4 className="modal-title">Edit Product</h4>
          <form className="add-product-form" onSubmit={onSubmitEditHandler}>
            {renderFormEditList}
            <div className="colors-div">{renderedColors}</div>
            {tempColors.concat(productToEdit.colors).length > 0 && (
              <div className="temp-color-div">{renderedTempEditColors}</div>
            )}
            <CategorySelect
              setIsOpenSelect={setIsOpenSelect}
              setSelectedCategory={setSelectedCategory}
              isOpenSelect={isOpenSelect}
              selectedCategory={selectedCategory}
            ></CategorySelect>
            <div className="form-actions" onClick={() => {}}>
              <button className="btn btn-submit">Submit</button>
              <button
                type="button"
                className="btn btn-cancel"
                onClick={onSubmitEditCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </ModalCard>
      )}
      {isOpenConfirmModal && (
        <ModalCard>
          <div className="modal">
            <h1>
              Are you sure you want to remove this Product from your Store?
            </h1>
            <p>
              Deleting this product will remove it permanently from your
              inventory. Any associated data, sales history, and other related
              information will also be deleted. Please make sure this is the
              intended action.
            </p>
            <div className="modal-buttons">
              <button onClick={removeModalHandler}>Yes, remove</button>
              <button type="button" onClick={closeConfirmModal}>
                Cancel
              </button>
            </div>
          </div>
        </ModalCard>
      )}
    </>
  );
}

export default App;

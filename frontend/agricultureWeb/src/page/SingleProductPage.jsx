import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaPlus, FaMinus, FaShoppingCart } from "react-icons/fa";
import ApiService from "../service/ApiService";
import { formatCurrency } from "../utils/formatCurrency";
import { toast, ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { fetchCartByAccountCustomerId } from "../redux/AuthSlice";

const SingleProductPage = () => {
  const [product, setProduct] = useState({
    id: 0,
    productName: "",
    image: "",
    price: 0,
    quantity: 0,
    unit: "",
    description: "",
    categoryName: "",
  });
  const loggedInAccount = useSelector((state) => state.auth.loggedInAccount);
  const cart = useSelector((state) => state.auth.cartList);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams();
  const dispatch = useDispatch();

  // console.log(loggedInAccount);
  // console.log(cart);
  // console.log(relatedProducts);

  const loadProductById = async (id) => {
    try {
      const result = await ApiService.getProductById(id);
      if (result.statusCode === 200) {
        setProduct(result.product);
        const resultSanPhamTuongTu = await ApiService.findProductByCategoryName(
          result.product.categoryName
        );
        if (resultSanPhamTuongTu.statusCode === 200) {
          setRelatedProducts(resultSanPhamTuongTu.productList);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadProductById(id);
  }, [id]);

  useEffect(() => {
    dispatch(fetchCartByAccountCustomerId(loggedInAccount.id));
  }, [loggedInAccount]);

  const handleIncreaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleAddProductToCart = async (cartId, productId, quantity) => {
    try {
      if (ApiService.isCustomer()) {
        const data = {
          cartId: cartId,
          productId: productId,
          quantity: quantity,
        };
        const result = await ApiService.addProductToCart(data);
        if (result.statusCode === 200) {
          toast.success("Thêm sản phẩm vào giỏ thành công.");
          dispatch(fetchCartByAccountCustomerId(loggedInAccount.id));
        } else {
          toast.error("Thêm sản phẩm vào giỏ thất bại.");
        }
      } else {
        toast.error("Bạn phải đăng nhập để thêm sản phẩm vào giỏ.");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-center gap-x-3 text-[17px] font-semibold">
          <Link to={"/"}>Trang chủ</Link>
          <p>/</p>
          <Link to={"/products"}>Products</Link>
          <p>/</p>
          <p>{product.productName}</p>
        </div>
        <div className="my-10 flex gap-x-3">
          <div className="w-2/5 mr-3 border-[1px] border-gray-200 rounded-md shadow-md">
            <img
              src={`../../public/products/${product.image}`}
              alt={product.productName}
              className="w-full h-[500px] object-cover"
            />
          </div>
          <div className="w-3/5 border-l-[1px] pl-5 border-gray-300">
            <h2 className="text-[28px] font-semibold">{product.productName}</h2>
            <div className="my-2">
              <p className="text-[18px] text-gray-600 font-roboto">
                Danh mục : <span>{product.categoryName}</span>
              </p>
            </div>
            <div className="border-t-[1px] border-gray-300 mt-3">
              <p className="text-[18px] font-roboto mt-3">
                Mô tả sản phẩm : <span>{product.description}</span>
              </p>
            </div>
            <div className="mt-4">
              <p className="text-[18px] font-roboto">
                Giá :
                <span className="text-[20px] font-semibold text-red-600 ml-[5px]">
                  {formatCurrency(product.price)}
                </span>
              </p>
            </div>
            <div className="mt-4">
              <p className="text-[18px] font-roboto">
                Đơn vị :
                <span className="text-[20px] font-roboto ml-[5px]">
                  {product.unit}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-x-5 mt-8 min-w-[200px]">
              <h2 className="text-[18px] font-roboto">Số lượng : </h2>
              <div className="flex items-center gap-x-5 px-3 py-[4px] border-[1px] border-gray-200 rounded-md">
                <FaMinus
                  className="cursor-pointer mr-2"
                  onClick={handleDecreaseQuantity}
                />
                <p className="px-2">{quantity}</p>
                <FaPlus
                  className="cursor-pointer ml-2"
                  onClick={handleIncreaseQuantity}
                />
              </div>
            </div>
            <div className="mt-5 ">
              <button
                className="flex gap-x-2 items-center cursor-pointer py-2 px-4 bg-green-500 text-white rounded-md font-roboto text-[18px]"
                onClick={() =>
                  handleAddProductToCart(cart.id, product.id, quantity)
                }
              >
                <FaShoppingCart />
                <span className="ml-2">Thêm vào giỏ hàng</span>
              </button>
            </div>
          </div>
        </div>
        {/* SẢN PHẨM TƯƠNG TỰ */}
        <div className="mt-10 mb-10">
          <h2 className="text-center font-roboto text-[30px]">
            Sản phẩm tương tự
          </h2>
          <div className="mt-3 grid grid-cols-5 gap-x-3 gap-y-3">
            {relatedProducts.length > 0 &&
              relatedProducts.map((product) => (
                <div
                  key={product.id}
                  className="min-h-[200px] p-2 overflow-hidden border-[1px] border-gray-300 rounded-md shadow-md"
                >
                  <div className="mb-[4px]">
                    <img
                      src={`/products/${product.image}`}
                      alt={product.name}
                      className="w-full h-[210px] object-cover cursor-pointer hover:scale-105 duration-300"
                      onClick={() => navigate(`/products/${product.id}`)}
                    />
                  </div>
                  <div>
                    <p className="text-[18px] font-semibold">
                      {product.productName}
                    </p>
                    <p className="text-[16px] text-red-600 font-semibold">
                      {formatCurrency(product.price)}
                    </p>
                    <div className="flex items-center justify-between mt-2 font-roboto">
                      <button
                        className="py-[4px] px-3 bg-green-500 text-white font-bold rounded-md cursor-pointer"
                        onClick={() => handleAddProductToCart(1, 1, 1)}
                      >
                        ADD
                      </button>
                      <button
                        className="py-[4px] px-3 bg-red-500 text-white font-roboto rounded-md cursor-pointer"
                        onClick={() => navigate(`/products/${product.id}`)}
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocus
        Loss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default SingleProductPage;

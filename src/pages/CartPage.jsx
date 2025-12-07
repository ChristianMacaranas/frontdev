import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import Button from "../components/Button";

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice } =
    useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-8 sm:py-12">
        <svg
          className="w-16 h-16 sm:w-24 sm:h-24 mx-auto text-gray-400 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-4">Your cart is empty</h2>
        <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 px-4">Start shopping to add items to your cart!</p>
        <Button variant="primary" onClick={() => navigate("/")} className="text-sm sm:text-base">
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">Shopping Cart</h1>
        <Button variant="secondary" onClick={clearCart} className="text-sm sm:text-base w-full sm:w-auto">
          Clear Cart
        </Button>
      </div>

      <div className="space-y-4 mb-6 sm:mb-8">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-md p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full sm:w-32 h-48 sm:h-32 object-cover rounded-lg"
            />
            
            <div className="flex-grow w-full sm:w-auto">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1 sm:mb-2">{item.name}</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-2">{item.category}</p>
              <p className="text-xl sm:text-2xl font-bold text-blue-600 mb-4 sm:mb-0">
                ₱{item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
              <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
                <span className="text-sm sm:text-base text-gray-700 font-medium sm:hidden">Quantity:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="w-12 text-center font-semibold text-sm sm:text-base">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                <div className="text-left sm:text-right">
                  <span className="text-sm sm:text-base text-gray-600 sm:hidden">Total: </span>
                  <p className="text-lg sm:text-lg font-semibold text-gray-800">
                    ₱{(item.price * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:text-red-700 p-2 transition-colors"
                  title="Remove item"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="bg-gray-50 rounded-lg p-4 sm:p-6 sticky bottom-0">
        <div className="space-y-3 sm:space-y-4">
          <div className="flex justify-between text-base sm:text-lg">
            <span className="font-semibold text-gray-700">Subtotal:</span>
            <span className="font-bold text-gray-800">₱{getTotalPrice().toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>
          <div className="flex justify-between text-base sm:text-lg">
            <span className="font-semibold text-gray-700">Shipping:</span>
            <span className="font-bold text-gray-800">
              {getTotalPrice() >= 2000 ? "Free" : "₱100.00"}
            </span>
          </div>
          <div className="border-t border-gray-300 pt-3 sm:pt-4 flex justify-between text-xl sm:text-2xl">
            <span className="font-bold text-gray-800">Total:</span>
            <span className="font-bold text-blue-600">
              ₱{(getTotalPrice() + (getTotalPrice() >= 2000 ? 0 : 100)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="pt-3 sm:pt-4 space-y-2">
            <Button
              variant="primary"
              className="w-full py-2.5 sm:py-3 text-sm sm:text-lg"
              onClick={() => alert("Checkout functionality would be implemented here!")}
            >
              Proceed to Checkout
            </Button>
            <Button
              variant="secondary"
              className="w-full text-sm sm:text-base"
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;


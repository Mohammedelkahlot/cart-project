import storeItems from "../data/items.json";
import formatCurrency from "./fromatCurrency"
import { useShoppingCart } from "../context/ShoppingCartContext"
import { CiCircleRemove } from "react-icons/ci";
const CartItem = ({ id, quantity }) => {
  const { removeItemFromCart } = useShoppingCart()
  const item = storeItems.find(i => i.id === id)

  if (!item) return null

  return (<>
  
    <div className="flex items-center gap-4 py-4">
      <img
        src={item.imgUrl}
        alt={item.name}
        className="max-w-31.25 h-18.75 object-cover"
      />

      <div className="flex-1">
        <div>
          {item.name}
          {quantity > 1 && (
            <span className="text-gray-500 text-sm"> X {quantity}</span>
          )}
        </div>

        <div className="text-gray-500">
          {formatCurrency(item.price)}
        </div>
      </div>

      <div>{formatCurrency(item.price * quantity)}</div>

      <button
        onClick={() => removeItemFromCart(id)}
        className="text-red-500 border border-red-500 px-3 py-1 rounded-md hover:bg-red-500 hover:text-white transition"
      >
        <CiCircleRemove />
      </button>
    </div>
  </>
  )
}

export default CartItem
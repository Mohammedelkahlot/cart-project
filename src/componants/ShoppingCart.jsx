import { useShoppingCart } from "../context/ShoppingCartContext";
import CartItem from "./CartItem";
import { IoMdClose } from "react-icons/io";
import formatCurrency from "./fromatCurrency";
import items from "../data/items.json";

const ShoppingCart = () => {
    const {cartItems} = useShoppingCart();
    const { isCartOpen } = useShoppingCart();
    const { closeCart } = useShoppingCart();
    return (
        
    <>
    {isCartOpen && (
            <div className="bg-gray-200 max-w-sm w-full h-screen fixed right-0 top-0 shadow-2xl ease-in-out">
                <div className="flex items-center justify-between p-3">
                <h2 className="text-2xl font-semibold">Cart</h2>
                <button className="text-xl cursor-pointer hover:text-red-500 " onClick={closeCart}><IoMdClose /></button>
            </div>
            <hr/>
            <div>
                {cartItems.map((item)=>(
                    <CartItem key={item.id} {...item} />
                ))}
                {/* {formatCurrency(
                    cartItem.reduce((total , cartItems)=>{
                     const item = items.find((i)=>i.id === cartItems.id);
                     return total + (item?.price || 0) * cartItems.quantity;
                    })  
                ),0} */}
                <div className="text-xl font-bold p-3 text-center py-4">
                    <h2>Total:{" "}
                    {formatCurrency(
                    cartItems.reduce((total, cartItem) => {
                        const item = items.find((i) => i.id === cartItem.id);
                        return total + (item?.price || 0) * cartItem.quantity;
                    }, 0)
                    )}</h2>
                </div>
            </div>
            </div>
        )}
    </>
    );
}

export default ShoppingCart;

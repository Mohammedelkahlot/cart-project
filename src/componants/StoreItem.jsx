import formatCurrency from "./fromatCurrency";
import {useShoppingCart } from "../context/ShoppingCartContext"
const StoreItem = ({id,price,name,imgUrl}) => {
    const {getItemsQuantity , incereaseCartQuantity ,decereaseCartQuantity,removeItemFromCart} = useShoppingCart()
    
    const quantity = getItemsQuantity(id)
    return (
        <div key={id} className='p-2 border  '>
            <img src={imgUrl} alt={name} className="" style={{height:"200px" , objectFit:"cover"}}/>
            <div className='flex items-center justify-between'>
                <h3 className='py-2 text-xl font-semibold'>{name}</h3>
                <p className='py-2 '>{formatCurrency(price)}</p>
            </div>

            <div>
                {quantity === 0 ? <button onClick={()=>incereaseCartQuantity(id)} className="w-full bg-gray-800 text-white p-2  cursor-pointer ">Add To Cart</button> : 
                    <div className="text-center flex items-center flex-col">
                        <div className="flex gap-3">
                            <button onClick={()=>incereaseCartQuantity(id)} className="bg-green-600 text-white w-6 cursor-pointer h-6 text-center flex justify-center items-center  rounded-full ">+</button>
                            <p> {quantity} in cart</p>
                            <button onClick={()=>decereaseCartQuantity(id)} className="bg-red-600 text-white w-6 cursor-pointer h-6 text-center flex justify-center items-center  rounded-full">-</button>
                        </div>
                        <button onClick={()=>removeItemFromCart(id)} className="bg-gray-400 w-full my-2 text-white py-1 cursor-pointer">Remove</button>
                    </div>}
            </div>
    
        </div>
    );
}

export default StoreItem;

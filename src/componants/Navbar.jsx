import { Link } from "react-router-dom";
import { FaCartArrowDown } from "react-icons/fa6";
import { useShoppingCart } from "../context/ShoppingCartContext"
const Navbar = () => {
    const { toggleCart , cartQuantity } = useShoppingCart()
    return (
        <div className='bg-gray-800 w-full'>  
            <div className=" text-white p-4 flex justify-between items-center max-w-7xl  mx-auto">
                <h1 className="text-xl font-bold">Stor</h1>
                <nav className="mt-2 gap-4">
                    <Link to="/" className="mr-4 hover:underline">Home</Link>
                    <Link to="/stor" className="mr-4 hover:underline">Stor </Link>
                    <Link to="/about" className="mr-4 hover:underline">About</Link>
                </nav>
            <div className='cart-icon cursor-pointer relative' onClick={toggleCart}>
                <FaCartArrowDown className='text-2xl text-white' />
                <span className='absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center'>
                    {cartQuantity}
                </span>
            </div>
            </div>
        </div>
    );
}

export default Navbar;

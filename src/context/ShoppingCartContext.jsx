import { createContext, useContext, useState , useEffect } from "react";
import ShoppingCart from "../componants/ShoppingCart"
const ShoppingCartContext = createContext({})
const initalItem = localStorage.getItem("shoppung-cart") ? JSON.parse(localStorage.getItem("shoppung-cart")) : []
const ShoppingCartProvider = ({children}) => {

    const [cartItems , setCartItems] = useState(initalItem)//{id , quantity}
    const [isCartOpen, setIsCartOpen] = useState(false)
    const cartQuantity = cartItems.reduce((quantity,item)=>item.quantity + quantity,0)

    const toggleCart = () => {
        setIsCartOpen(!isCartOpen)
    }
    const closeCart = () => {
        setIsCartOpen(false)
    }
    const getItemsQuantity = (id)=>{
        return cartItems.find((item)=>item.id === id)?.quantity || 0
    }
    
    const incereaseCartQuantity = (id) =>{
        setCartItems((currItems)=>{
            if(currItems.find((item)=>item.id === id)==null){  //قمنا بالبحث داخل القائمة وحددنا اي دي لكل عنصر واشترطنا ان يساوي نل 
                return [...currItems , {id,quantity:1}]  //نتيجة الشرط السابق اذا تحققت حدث القائمة واضف عنصر جديد داخلها وهذا هو الهدف الاساسي
            }else{
                return currItems.map((item)=>{ // هنا دخلنا الي القائمة معملنا ماب على كل عنصر داخلها والهدف زيادة عدد كمية العنصر داخل القائمة 
                    if(item.id === id){ // هنا اشطرتنا اذا اي دي العنصر يساوي الاي دي المراد زيادة عدده 
                        return {...item ,quantity: item.quantity + 1} // هنا نتيجة الشرط وهو يقصد حافظ على العنصر القديم وقم بزيادة عدده
                    }else{
                        return item
                    }
                })
            }
        })
    }

    const decereaseCartQuantity = (id) => {
    setCartItems(currItems => {
        const item = currItems.find(item => item.id === id)
        if (item?.quantity === 1) {

            return currItems.filter(item => item.id !== id)
        }else{
            return currItems.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )}
    })
    }
    const removeItemFromCart = (id) => {
    setCartItems(currItems =>
        currItems.filter(item => item.id !== id)
    )
    }
    useEffect(() => {
        localStorage.setItem("shoppung-cart",JSON.stringify(cartItems))
    },[cartItems])
    return(
        <ShoppingCartContext.Provider value={{
            cartItems ,
            getItemsQuantity,
            incereaseCartQuantity,
            decereaseCartQuantity, 
            removeItemFromCart , 
            toggleCart , 
            isCartOpen , 
            closeCart,
            cartQuantity}}>
                
            {children}
            <ShoppingCart/>
        </ShoppingCartContext.Provider>
    )
}
export default ShoppingCartProvider ;

// eslint-disable-next-line react-refresh/only-export-components
export const useShoppingCart = () =>{
    return useContext(ShoppingCartContext)
}
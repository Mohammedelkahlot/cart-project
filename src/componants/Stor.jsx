import items from "../data/items.json"
import StoreItem from "../componants/StoreItem"
const Stor = () => {
    return (
        <>
            <div className="p-4">
                <h1 className="text-2xl font-bold my-4 text-center">Welcome to the Store</h1>
                <div className="flex flex-wrap gap-5">
                    {items.map((item)=>(
                        <div key={item.id}>
                            <StoreItem {...item} className=""/>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
export default Stor;
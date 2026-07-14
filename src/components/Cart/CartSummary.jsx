import { useCart } from "../../context/CartContext";

export const CartSummary = () => {
    const {getCartTotal, checkout} = useCart()

    const total = getCartTotal();




    return (

    <div className="cart-actions">

   <p>Total a pagar: ${new Intl.NumberFormat("es-AR").format(total)}</p>
   <button className="btn" onClick={checkout}>
        Finalizar Compra
    </button>

    </div>
    );
};
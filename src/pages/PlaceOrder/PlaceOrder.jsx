import { useContext } from "react"
import './PlaceOrder.css'
import { StoreContext } from "../../context/StoreContext_temp.js"

const PlaceOrder = () => {
const {getTotalCartAmount} = useContext(StoreContext)

  return (
    <form className='place-order'>
      <div className='place-order-left'>
        <p className='title'>Detalhes do pedido</p>
        <div className='multi-fields'>
          <input type="text" placeholder='Nome'/>
          <input type="text" placeholder='Sobrenome'/>
        </div>
        <input type="email" placeholder='Endereço de e-mail'/>
        <input type="text" placeholder='Rua'/>
        <div className='multi-fields'>
          <input type="text" placeholder='Cidade'/>
          <input type="text" placeholder='Estado'/>
        </div>
        <div className='multi-fields'>
          <input type="text" placeholder='CEP'/>
          <input type="text" placeholder='País'/>
        </div>
        <input type="text" placeholder='Fone'/>
      </div>
      <div className='place-order-right'>
        <div className="cart-total"> 
          <h2>Total do Carrinho</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Taxa de Entrega</p>
              <p>R${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>
                R${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
              </b>
            </div>
          </div>
          <button>Prosseguir para o Pagamento</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder

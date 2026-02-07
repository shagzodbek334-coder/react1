import { useState } from 'react'
import './App.css'

function App() {
  const [img, setImg] = useState("/imgs/1.png")
  const [son, setSon] = useState(1)
  const [price, setPrice] = useState(134)
  return (
    <>
      <header>

        <div className="container"><nav>
          <div className="logo">
            <img src="/imgs/logo.png" alt="" />
          </div>
          <ul>
            <li><a href="">HOME</a></li>
            <li><a href="">MAN</a></li>
            <li><a href="">WOMAN</a></li>
            <li><a href="">KIDS</a></li>
            <li><a href="">SALE</a></li>
          </ul>
          <div className="icon">
            <i class="fa-solid fa-magnifying-glass"></i>
            <i class="fa-solid fa-cart-shopping"></i>
          </div>

        </nav></div>
        <div className="container">
          <div className="hero">
            <img className='MainImg' src={img} alt="" />

          </div>

          <div className="container">

            <div className="miniimg">
              <img onClick={() => {
                setImg("/imgs/1.png")
              }} src="/imgs/1.png" alt="" />
              <img onClick={() => {
                setImg("/imgs/2.png")
              }} src="/imgs/2.png" alt="" />
              <img onClick={() => {
                setImg("/imgs/3.png")
              }} src="/imgs/3.png" alt="" />

              <div className="plus-minus">

                <div className="plus">
                  <button onClick={() => {
                    setSon(son + 1)
                    setPrice(price + 134)
                  }}>
                    +
                  </button>
                  <span>{son}</span>
                  <button onClick={() => {
                    if (price > 134) {
                      setPrice(price - 134)


                    }
                    if (son > 1) {
                      setSon(son - 1)
                    }
                  }}>-</button>

                </div>
              </div><h2 className='narxi'>{price}$</h2>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default App

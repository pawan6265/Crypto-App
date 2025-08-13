import React, { useContext, useEffect, useState } from 'react'
import './Home.css'
import { CoinContext } from '../../context/CoinContext'
import { Link } from 'react-router-dom'
const Home = () => {
    // This is the Home component for the CryptoPlace application.
    const {allCoin,currency} = useContext(CoinContext);
    // It uses the CoinContext to access the list of all coins and the selected currency.
    // The component renders a hero section with a title, description, and a search form.
    // It also includes a table layout for displaying cryptocurrency data such as rank, name, price, 24-hour change, and market cap.
    const [displayCoin,setDisplayCoin] = useState([]);
    // State to manage the coins to be displayed in the table.

    const [input, setInput] = useState("");
    // Function to handle the search input and filter coins based on the search term.
    const inputHandler = (e) => {
        setInput(e.target.value);
        // When the input changes, it updates the input state with the new value.
        if (e.target.value === "") {
            // If the input is cleared, it resets the displayCoin to show all coins.
            setDisplayCoin(allCoin);
        }
    
    };
    const searchHandler = (e) => {
        e.preventDefault();
        // Prevents the default form submission behavior.
        const coins = allCoin.filter((item) => {
            return item.name.toLowerCase().includes(input.toLowerCase()) 
        });
        setDisplayCoin(coins);
    }

    useEffect(() => {
        // When the component mounts, it sets the displayCoin state to allCoin.     
        setDisplayCoin(allCoin);
    }, [allCoin]);

    return (
        <div className='home' >
            <div className="hero">
                <h1>Largest <br/> Crypto Marketplace</h1>
                <p>welcome to the world largest cryptocurrency marketplace.<br/>
                    Sign up to explore more about crypto</p>

                <form onSubmit={searchHandler} >
                    <input onChange={inputHandler} list='coinlist' value={input} type="text" placeholder='Search crypto' required />


                    <datalist id="coinlist">
                        {   
                            allCoin.map((item, index) => (
                                <option key={index} value={item.name} />
                            ))
                        }
                    </datalist>

                    <button type='submit'>Search</button>
                </form>
            </div>
            <div className="crypto-table">
                <div className="table-layout">
                    <p>#</p>
                    <p>Coins</p>
                    <p>Price</p>
                    <p style={{textAlign:"center"}} >24H Change</p>
                    <p className='market-cap' >Market Cap</p>
                </div>
                {
                    displayCoin.slice(0, 10).map((item, index) => (
                        <Link to={`/coin/${item.id}`} className="table-layout" key={index}>
                            <p>{item.market_cap_rank}</p>
                            <div>
                                <img src={item.image} alt="" />
                                <p>{item.name + " - " + item.symbol}</p>
                            </div>
                            <p> {currency.symbol } {item.current_price.toLocaleString()} </p>
                            <p className={item.price_change_percentage_24h>0?"green":"red" } >
                                {Math.floor(item.price_change_percentage_24h*100)/100}</p>
                            <p className='market-cap' > {currency.symbol} {item.market_cap.toLocaleString()} </p>
                        </Link>
                    ))
                }
            </div>
        </div>
    )
}

export default Home

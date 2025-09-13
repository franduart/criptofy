import { useState, useEffect } from 'react'
import type { FormEvent } from "react";
import styles from './home.module.css'
import { Link, useNavigate } from 'react-router-dom'
import {BsSearch} from 'react-icons/bs'

export interface CoinProps{
  id: string;
  name: string;
  symbol: string;
  priceUsd: string;
  vwap24Hr: string;
  changePercent24Hr: string;
  rank: string;
  supply: string;
  maxSupply: string;
  marketCapUsd: string;
  volumeUsd24Hr: string;
  explorer: string;
  formatedPrice?: string;
  formatedMarket?: string;
  formatedVolume?: string;
}
interface DataProps{
  data: CoinProps[]
}

export function Home() { 
  const [input, setInput] = useState('') 
  const [ofset, setOfset] = useState(0) 
  const [coins, setCoins] = useState<CoinProps[]>([])

  const navigate = useNavigate()
  function handleSubmit(e: FormEvent){
    e.preventDefault();
    if(input === '') return;
    navigate(`/detalhes/${input}`)
  }

  function handleGetMore(){
    if(ofset === 0){
      setOfset(10)
      return;
    }
    setOfset(ofset + 10)
  }



  useEffect(()=> {
    getData();
  }, [ofset]);



  async function getData(){
   fetch(`https://rest.coincap.io/v3/assets?limit=10&offset=${ofset}&apiKey=c396556c2330b96a22678076a664742e037ba2157a2f73d7713bcc1221892635`)
   .then(response => response.json())
   .then((data: DataProps)=>{
    const coinsData = data.data;

    const price = Intl.NumberFormat("en-US", {
      style: 'currency',
      currency: 'USD'
    })
     const priceCompact = Intl.NumberFormat("en-US", {
      style: 'currency',
      currency: 'USD',
      notation: "compact"
    })

    const formatedResult = coinsData.map((item)=>{
        const formated = {
          ...item, 
          formatedPrice: price.format(Number(item.priceUsd)),
          formatedMarket: priceCompact.format(Number(item.marketCapUsd)),
          formatedVolume: priceCompact.format(Number(item.volumeUsd24Hr))
        }
        return formated
    })
    const listCoins = [...coins, ...formatedResult]
    setCoins(listCoins)
   })
  }
return(
    <main className={styles.container} >
     
   <form className={styles.form} onSubmit={handleSubmit} hidden>
     <input type="text"
     placeholder='digite o nome da moeda...'
      value={input}
      onChange={(e)=> setInput(e.target.value)}
      />
      <button type='submit'>
        <BsSearch size={30} color='#fff'/>
      </button>
   </form>

   <table>
    <thead>
      <tr>
        <th scope='col'>Moeda</th>
        <th scope='col'>Valor de mercado</th>
        <th scope='col'>Preço</th>
        <th scope='col'>Volume</th>
        <th scope='col'>Mudança 24hrs</th>
      </tr>
    </thead>

    <tbody id='tbody'>
       {coins.length > 0 && coins.map((item)=>(
        <tr className={styles.tr} key={item.id}>
        <td className={styles.tdLabel} data-Label='Moeda'>
        <div className={styles.name}>
          <img src={`https://assets.coincap.io/assets/icons/${item.symbol.toLocaleLowerCase()}@2x.png`} alt="logo cripto" className={styles.logo} />
           <Link to={`/detalhes/${item.id}`}> 
           <span>{item.name}</span> | {item.symbol}
           </Link>
        </div> 
        </td>

        <td className={styles.tdLabel} data-Label='Valor mercado'> {item.formatedMarket}

        </td>
         <td className={styles.tdLabel} data-Label='Preço'>{item.formatedPrice}</td>
          <td className={styles.tdLabel} data-Label='Volume'> {item.formatedVolume}</td>

           <td className={Number(item.changePercent24Hr) > 0 ? styles.tdProfit : styles.tdLoss} data-Label='Mudança 24hrs'>
            <span>{Number(item.changePercent24Hr).toFixed(3)}</span>
           </td>
        
       </tr>
       ))}
    </tbody>
   </table>

   <button className={styles.more} onClick={handleGetMore}>carregar mais</button>
  </main>
)
}


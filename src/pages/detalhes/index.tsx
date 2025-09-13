import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import styles from './detalhes.module.css'

export interface CoinProps {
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

interface DataProps {
  data: CoinProps
}

export function Detalhes() {
  const { cripto } = useParams();
  const navigate = useNavigate();
  const [dados, setDados] = useState<CoinProps | null>(null);

  useEffect(() => {
    async function getCoin() {
      try {
        const response = await fetch(`https://rest.coincap.io/v3/assets/${cripto}?apiKey=c396556c2330b96a22678076a664742e037ba2157a2f73d7713bcc1221892635`)
        const data: DataProps = await response.json();

        if (!data || !data.data) {
          navigate('/');
          return;
        }

        const price = Intl.NumberFormat("en-US", {
          style: 'currency',
          currency: 'USD'
        });

        const priceCompact = Intl.NumberFormat("en-US", {
          style: 'currency',
          currency: 'USD',
          notation: "compact"
        });

        const formatedResult: CoinProps = {
          ...data.data,
          formatedPrice: price.format(Number(data.data.priceUsd)),
          formatedMarket: priceCompact.format(Number(data.data.marketCapUsd)),
          formatedVolume: priceCompact.format(Number(data.data.volumeUsd24Hr))
        };

        setDados(formatedResult);
        console.log(formatedResult)

      } catch (err) {
        console.log(err);
        navigate('/');
      }
    }
    getCoin();
  }, [cripto, navigate]);

  return (
    <div className={styles.detalhes}>
      <h1>Detalhes {cripto}</h1>
      {dados && (
        <div>
          <img src={`https://assets.coincap.io/assets/icons/${dados.symbol.toLocaleLowerCase()}@2x.png`} alt="logo cripto" className={styles.logo} />

          <p><strong>Nome:</strong> {dados.name}</p>
          <p><strong>Preço:</strong> {dados.formatedPrice}</p>
          <p><strong>Market Cap:</strong> {dados.formatedMarket}</p>
          <p><strong>Volume 24h:</strong> {dados.formatedVolume}</p>
        </div>
      )}

      <Link to='/'>voltar</Link>
    </div>
  )
}

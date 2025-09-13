
import styles from './header.module.css'
import { Link } from 'react-router-dom'
export function Header(){
    return(
       <header className={styles.container}>
        <Link to='/'><h1><strong>Cripto</strong>fy</h1></Link>
       </header>
    )
}
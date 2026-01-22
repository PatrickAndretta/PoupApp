import { IconBank } from "../Icons"
import styles from "./myaccountsitem.module.css"

const formater = new Intl.NumberFormat("pt-BR", {style: "currency", currency: "BRL"})

export const MyAccountsItem = ( { item }) => {
  return (
    <div className={styles.container}>
      <div className={styles.details}>
        <p><IconBank/>  {item.bank}</p>
      </div>
      <div className={styles.balance}>
          <p>Saldo</p>
          <p>{formater.format(item.balance)}</p>
      </div>
    </div>  
  )
}
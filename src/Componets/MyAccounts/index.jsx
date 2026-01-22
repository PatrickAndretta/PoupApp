import { Button } from "../Button"
import { IconWallet } from "../Icons"
import { MyAccountsItem } from "../MyAccountsItem"
import styles from "./myaccounts.module.css"

export const MyAccounts = () => {
  
  const accounts = [ 
    { "bank": "Anybank", "balance": 1200 }, 
    { "bank": "Bytebank", "balance": 800 }, 
    { "bank": "Switch Bank", "balance": 1800 } 
  ] 

  return (
    <>
      <ul className={styles.list}>
        {accounts.map((myaccounts, index) => {

          return (
            <li key={index}>
              <MyAccountsItem item={myaccounts}/>
            </li>
          )
        })}
      </ul>

      <Button>
        <IconWallet/> Adicionar Conta
      </Button>
    </>
  )
}  
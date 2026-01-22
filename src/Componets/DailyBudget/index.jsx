import style from './dailybudget.module.css'

const formater = new Intl.NumberFormat("pt-BR", {style: "currency", currency: "BRL"})

export const DailyBudget = ({ value }) => {
const currency = formater.format(value)

  return (
    <p className={style.dailybudget}>
      {currency}
    </p>
  )
}
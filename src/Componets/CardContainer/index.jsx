import styles from './cardcontainer.module.css'

export const CardContainer = ({ children }) => {
  return (
    <div className={styles.cardContainer}>
      {children}
    </div>
  )
}
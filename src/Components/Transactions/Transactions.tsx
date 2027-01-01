import styles from './Transactions.module.css'
function Transactions(){
    return <div>
         <div className={styles.intro}>
            <p>Latest Transactions</p>
            <p>See all</p>
         </div>
          <ul className={styles.list}>
                 <li>
                    <h5>Netflix</h5>
                    <div className={styles.expense}>- $500.00</div>
                </li>
                 <li>
                    <h5>Salary</h5>
                    <div className={styles.income} >+ $23,500.00</div>
                </li>
                 <li>
                    <h5>Rent</h5>
                    <div className={styles.expense}>- $2,500.00</div>
                </li>
                 <li>
                    <h5>Groceries</h5>
                    <div className={styles.expense}>- $400</div>
                </li>
                 <li>
                    <h5>Transport</h5>
                    <div className={styles.expense}>- $200</div>
                </li>



          </ul>
    </div>

}
export default Transactions;
import styles from './Log.module.css'
import Transactions from '../Transactions/Transactions';
function Log(){
      return <div className={styles.log}>
            <div className={styles.general}>
                <div className={styles.income}>
                    <p>income</p>
                    <p className={styles.amount}>$1,840.00</p>
                </div>
                 <div className={styles.expense}>
                    <p>expense</p>
                    <p className={styles.amount}>$284.00</p>
                </div>
            </div>
            <ul className={styles.categories}>
                <li>Internet</li>
                <li>Shopping</li>
                <li>Electricity</li>
                <li>Transport</li>
                <li>Groceries</li>
                <li>Car</li>
                <li>Rent</li>




            </ul>
           <Transactions transactionList={[{name:'Rent',amount:3349},
                                           {name:'Transport',amount:800},
                                           {name:'Groceries',amount:3000},
                                           {name:'Shopping',amount:3200},
                                           {name:'Gas',amount:45}]}/>

      </div>
}
export default Log;
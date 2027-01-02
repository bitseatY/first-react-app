import styles from './Transactions.module.css'

type transaction={
     name:string;
     amount:number;
}
type TransactionProps={
       transactionList:transaction[]
}
function Transactions({transactionList}:TransactionProps){
    return <div>
         <div className={styles.intro}>
            <p>Latest Transactions</p>
            <p>See all</p>
         </div>
          <ul className={styles.list}>
                {transactionList.map((transaction)=>{
                    return <li>
                               <h5>{transaction.name}</h5>
                                <p>${transaction.amount.toLocaleString()}.00</p>
                    </li>
                })}
          </ul>
          
    </div>

}
export default Transactions;
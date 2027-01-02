import  styles from './Home.module.css'
import Log from '../Log/Log';
type HomeProps={
   name:string;
   amount:number;
}
function Home({name,amount}:HomeProps){
   return <div className={styles.home}>
          <h3 className={styles.welcome}>Hello {name}</h3>
          
          <div className={styles.balance}>
          <p className={styles.intro}>your balance</p>
           <p className={styles.amount}>${amount.toLocaleString()}.00</p>

          
          </div>
          <Log/>
          
         



   </div>
}
export default Home;
import  styles from './Home.module.css'
import Log from '../Log/Log';
function Home(){
   return <div className={styles.home}>
          <h3 className={styles.welcome}>Hello Jhon</h3>
          
          <div className={styles.balance}>
          <p className={styles.intro}>your balance</p>
           <p className={styles.amount}>$87,112.00</p>

          
          </div>
          <Log/>
          
         



   </div>
}
export default Home;
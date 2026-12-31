import styles from './Card.module.css'
import photo from '../../images/lib.jpg'
import Button from '../Button/Button'
function Card(){
    return  <div>
         <div className={styles.box}>
          <img src={photo} alt="" />
          <p>Welcome to lighthouse library.you are welcome to come anytime of the day to read and study.</p>
          <Button/>
         </div>
         <div className={styles.box}>
          <img src={photo} alt="" />
          <p>Welcome to lighthouse library.you are welcome to come anytime of the day to read and study.</p>
          <Button/>
         </div>

    </div>
}
export default Card;
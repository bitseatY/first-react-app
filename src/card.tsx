import './card.css'
import photo from './images/car.jpg';
function Card(){
    return <div className='container'>
             <img src={photo} alt="" /> 
             <div className='info'>
                <p id='price'>ETB 3,950,000</p>
                <p id='model'>suzuki swift 2021</p>
                <p id='location'>Addis Ababa,Bole</p>
                <p id='used'>Local used</p>

             </div>


    </div>
}
export default Card;
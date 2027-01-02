import './App.css'
import Home from './Components/Home/Home';
import Button from './Components/Button/Button';
function App(){
  function handleClick(){
    alert ("button clicked");
  }
  return  <div className='app'>
        <Home name='sarah'amount={34344}/>
        <Button onClick={handleClick}/>
  </div>
}
export default App;
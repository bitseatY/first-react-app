import './App.css'
import Header from './Header';
import Sidebar from './Sidebar';
import MainContent from './MainContent';
import Footer from './Footer';

function App(){
   return <div>
          <Header/>
          <div className='page-layout'>
           <Sidebar/> 
           <MainContent/>
           
          </div>
          <Footer/>
          </div>
        
}
export default App ;


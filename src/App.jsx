import './App.css'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import ListPage from './listpage/list';

const App=()=>{

  return (
    <>
      <div>
        <BrowserRouter>
           <Routes>
             <Route path='/' Component={ListPage}/>
           </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App;

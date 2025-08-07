 import{BrowserRouter,Routes,Route} from"react-router-dom"
 import LandingPage from "./Pages/LandingPage" ;
 import HomePage from "./Pages/HomePage" ;
  



 function App (){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<LandingPage/>}>
     <Route index element={<HomePage/>}></Route>
      </Route>
    </Routes>
    
    
    </BrowserRouter>
  );
 }
 export default App;
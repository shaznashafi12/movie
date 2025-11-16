// import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Movies from './Movies';
import Moviedetails from './Moviedetails';

function App() {
  return (
    <div className="App">
     
      {/* <Movies/> */}
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Movies/>}></Route>
        <Route path='/details/:id' element={<Moviedetails/>}></Route>
      </Routes>
      </BrowserRouter>      
    </div>

  );
}

export default App;

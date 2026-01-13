import './App.css';
import Header from './components/header/Header';
import { BrowserRouter, createBrowserRouter, RouterProvider, } from 'react-router-dom';
import Home from './components/home/Home';
import About from './components/about/About';
import Menu from './components/menu/Menu';
import Products from './components/products/Products';
import Review from './components/review/Review';
import Contact from './components/contact/Contact';
import Blog from './components/blog/Blog';
import Footer from './components/footer/Footer';



const router = createBrowserRouter(
  [
    {path:'/', element:<div><Header/><Home/><About/><Menu/><Products/><Review/><Contact/><Blog/><Footer/></div>},
  ]
)

function App() {
  return (
    <div>
      <RouterProvider router={router}/>

    </div>
  );
}

export default App;


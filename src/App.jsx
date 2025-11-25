import React from 'react'
// import Apicall from './Apicall'
import { Routes, Route } from 'react-router-dom';
import Apicall from './Apicall';
import Navbar from './Components/Navbar';
import About from './About/About';
import Contact from './Contact/contact';

// import Counter from './components/Counter'
// import MoodTracker from './Components/Moodtracker'
// import ApiPosts from './ApiPosts/ApiPosts'
// import ApiImage from './ApiPosts/ApiImage'

// const App = () => {
//   return (
//     <div>
//       <Apicall/>
//     </div>           
//   )
// }
const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Apicall />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App


// import Cart from "./Cart/Cart";
// import Foodcart from "./Foodcart/Foodcart";

// const foodItems = [
//   {
//    id: 1,
//     name: 'Cheeseburger',
//     price: 8.99,
//     image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
//   },
//   {  id: 2,
//      name: 'Margherita Pizza',
//     price: 12.99,
//     image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38',
//   },
//   {
//     id: 3,
//    name: 'Caesar Salad',
//     price: 7.99,
//     image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1',
//   },
//  {
//    id: 4,
//     name: 'Chocolate Cake',
//     price: 5.99,
//    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e',
//   },
// ];

// function App(){
//   return (
//     <div className=""> 
//       <h1 className="">Food Order App</h1>
//       <Cart/>
//     <div>
//     {foodItems.map(item=>(
//       <Foodcart item={item}/>
//     ))}
//     </div>
//     </div>
//   )
// }
// export default App

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {Route, RouterProvider , createBrowserRouter, createRoutesFromElements} from 'react-router-dom'
import Layout from './layout.jsx'
import Home from './componends/home/home.jsx'
import About from './componends/about/about.jsx'
import Contactus from './componends/contactUs/contactUs.jsx'
import Users from './componends/Users/users.jsx'
import Github from './componends/github/Github.jsx'


// const router = createBrowserRouter([
//   {
//     path:'/',
//     element:<Layout/>,
//     children: [{
//       path:"",
//       element:<Home/>
//     },
//     {
//       path:"about",
//       element:<About/>
//     },
//     {
//       path:"contact_us",
//       element:<Contactus/>
//     }
//      ]
//   }
// ])

const router = createBrowserRouter(
  createRoutesFromElements(
    < Route path="/" element = {<Layout/>} >
      <Route path="" element={<Home/>} />
      <Route path="about" element={<About/>}/ >
      <Route path="contact_us" element={<Contactus/>} />
      <Route path='user/:userid' element={<Users/>}/>
      <Route path='github' element={<Github/>}/>
    </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

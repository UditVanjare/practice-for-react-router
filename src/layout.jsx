import React from 'react'
import Header from './componends/header/header'
import Footer from './componends/footer/footer'
import {Outlet} from 'react-router-dom'

function layout() {
  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default layout
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import RegisterNew from './RegisterNew.jsx'
import LoginNew from './LoginNew.jsx'
import Dasboard from './Dasboard.jsx'
import Productform from './Productform.jsx'
import Homepage from './Homepage.jsx';
import Productlist from './Productlist.jsx';
import Categoryform from './Categoryform.jsx';
import CategoryPage from './CategoryPage.jsx';
import CartPageNew from './CartPageNew.jsx';

import { useState } from 'react';
import ProductPage from './ProductPage.jsx';
import CarouselPage from './CarouselPage.jsx';
import DashBoardLayout from './DashBoardLayout.jsx';
import EditProduct from './EditProduct.jsx';
import EditCategory from './EditCategory.jsx';
import PlaceOrder from './PlaceOrder.jsx';
import ProductList from './Productlist.jsx';
import CategoryList from './CategoryList.jsx';
import CategoryDisplay from './CategoryDisplay.jsx';
import OrdersPage from './OrdersPage.jsx';
import OrderDetails from './OrderDetails.jsx';
import UserAccount from './UserAccount.jsx';
import UserOrders from './UserOrders.jsx';



createRoot(document.getElementById('root')).render(

  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path="/login" element={<LoginNew />} />
        <Route path="/register" element={<RegisterNew />} />
        <Route path='/productlist' element={<Productlist />} />
        <Route path='/cart' element={<CartPageNew />} />
        <Route path="/category/:id" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/carousel" element={<CarouselPage />} />
        <Route path='/placeOrder' element={<PlaceOrder />} />
        <Route path='/orderdetails' element={<OrderDetails />} />
        <Route path='/UserAccount'  element={<UserAccount />} />
        <Route path='/UserOrders'  element={<UserOrders />} />

        <Route path="/admin" element={<DashBoardLayout />}>

          <Route index element={<Dasboard />} />

          <Route path="product" element={<Productform />} />

          <Route path="product/list" element={<Productlist />} />

          <Route path="product/update/:id" element={<EditProduct />} />

          <Route path="category/update/:id" element={<EditCategory />} />

          <Route path="category" element={<Categoryform />} />

          <Route path="category/list" element={<CategoryDisplay />} />

          <Route path='orderPage' element={<OrdersPage />} />


        </Route>


      </Routes>

    </BrowserRouter>
  </StrictMode>

)

import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Login from './login_system/login_page';
import Dashboard from './dashboard_file/dashboard_page';
import { useState } from 'react';
import Asider from './asider_file/asider';
import Header from './header_file/header';
import Account from './Account_file/account';
import Gst from './Gst_file/gst';
import Item from './item_file/item';
import Sale_Bill from './Sales_bill_file/sale_create';
import SaleList from './Sales_bill_file/Sale_Show';
import SaleUpdate from './Sales_bill_file/sale_update';
import PurchaseBill from './purchase_bill_file/purchase_create';
import PurchaseList from './purchase_bill_file/purchase_list';
import UpdatePurchase from './purchase_bill_file/purchase_update';
import Animation from './pageanimation';
import Three from './three';
import SaleReturn from './sales_return/sale_return_create';
import SaleReturnList from './sales_return/sale_return_list';
import ShowData from './dashboard_file/showdata';
import UpdateItem from './item_file/updateItem';
import AI from './ai/ai';

function AppContent() {
  // Keep login state in React so it re-renders instantly
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return JSON.parse(localStorage.getItem("apna_userloggin")) || false;
  });

  return (
    <div className='screen'>
      {isLoggedIn ? (
        <div className="grid lg:grid-cols-[20%_80%] xl:grid-cols-[16%_84%]">
          <div>
            <Asider />
          </div>
          <div>
            <div className='p-[10px_20px] h-[90px]'>
              <Header />
            </div>
            <div className="grid grid-cols-1 p-[10px_20px] h-[calc(100vh-90px)] overflow-y-auto scrollbar-hide">
            {/* <Animation> */}
              <Routes>
                <Route path="/dashboard" element={ isLoggedIn ? <Dashboard setIsLoggedIn={setIsLoggedIn} /> : <Navigate to="/"/>} />
                <Route path='/account' element={ isLoggedIn ? <Account/> : <Navigate to="/"/>}/>
                <Route path='/gst' element={ isLoggedIn ? <Gst/> : <Navigate to="/" /> }/>
                <Route path='/item' element={ isLoggedIn ? <Item/> : <Navigate to="/" /> } />
                <Route path='/salebill' element={ isLoggedIn ? <Sale_Bill/> : <Navigate to="/" /> } />
                <Route path='/salelist' element={ isLoggedIn ? <SaleList/> : <Navigate to="/" /> } />
                <Route path='/saleupdate/:invoiceno' element={ isLoggedIn ? <SaleUpdate /> : <Navigate to="/" /> } />
                <Route path='/purchasebill' element={ isLoggedIn ? <PurchaseBill/> : <Navigate to="/" /> } />
                <Route path='/purchaselist' element={ isLoggedIn ? <PurchaseList/> : <Navigate to="/" /> } />
                <Route path='/purchaseupdate/:invoiceno' element={ isLoggedIn ? <UpdatePurchase/> : <Navigate to="/" />  } />
                <Route path='/salereturn' element={ isLoggedIn ? <SaleReturn /> : <Navigate to="/" /> } />
                <Route path='/salereturnlist' element={ isLoggedIn ? <SaleReturnList /> : <Navigate to="/" /> } />
                <Route path='/showdata' element={ isLoggedIn ? <ShowData /> : <Navigate to="/" /> } />
                <Route path='/updateItem/:id' element={ isLoggedIn ? <UpdateItem /> : < Navigate to="/" /> } />

                <Route path='/ai' element={ isLoggedIn ? <AI /> : <Navigate to="/" /> } />

                <Route path='/three' element={ isLoggedIn ? <Three/> : <Navigate to="/" /> } />
              </Routes>
              {/* </Animation> */}
            </div>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/" element={ isLoggedIn ? <Dashboard setIsLoggedIn={setIsLoggedIn}/> : <Login setIsLoggedIn={setIsLoggedIn} />} />
        </Routes>
      )}
    </div>  
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App; 

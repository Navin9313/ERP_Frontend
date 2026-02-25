import React, { useState,useEffect,useRef } from 'react';
import { NavLink } from 'react-router-dom';

const Asider = () => {

    const [openmenu,setopenmenu] = useState(false);
    const [saleopen,setsaleopen] = useState(false);

    function Sale_Open(){
        setsaleopen(!saleopen);
    }

    function Open(){
        setopenmenu(!openmenu);
    }

    const [purchaseOpen, setPurchaseOpen] = useState(false);
    const submenuRef = useRef(null);
  
    useEffect(() => {
      if (submenuRef.current) {
        if (purchaseOpen) {
          submenuRef.current.style.maxHeight = submenuRef.current.scrollHeight + "px";
        } else {
          submenuRef.current.style.maxHeight = "0px";
        }
      }
    }, [purchaseOpen]);

    const [salereturn,setsalereturn] = useState(false);
     
    function SaleReturn_Open(){
        setsalereturn(!salereturn);
    }
    
    return(
        <div>  
            <aside className="sidebar shadow-xl/30 rounded-lg bg-black text-white h-[100vh]">
                <div className='asider-comapany lg:flex justify-center items-center p-[20px_0px_10px_0px] lg:gap-[12px] xl:gap-[15px]'>
                    <div className="mt-[8px]">
                        <i className="fa-brands fa-aws lg:text-[45px] mb-3 text-[#3b82f6] xl:text-[38px]"></i>
                    </div>
                    <div>
                        <p className='font-bold lg:text-[27px] xl:text-[30px]'>ApnaERP</p>
                    </div>
                </div>
                
                <ul className='p-0 m-0 scrollbar_add'>
                    <li className=''>
                        <p className='font-bold pl-[10px] text-gray-400 lg:text-[28px] xl:text-[30px]'>Home</p>
                    </li>
                    <NavLink to="/dashboard" className="nav-link">
                        <li className="flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300">
                            <i className="fa-brands fa-first-order-alt lg:text-[30px] xl:text-[32px]"></i>
                            <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Dashboard 1</p>
                        </li>
                    </NavLink>
                    <NavLink to="/three" className="nav-link">
                        <li className="flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300">
                            <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                            <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Dashboard 2</p>
                        </li>
                    </NavLink>
                    <li className='flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300' onClick={Open}>
                        <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                        <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Dashboard 3</p>
                        <div>
                            <i className={ openmenu ? "fa-solid fa-caret-up ml-[10px] mb-2" : "fa-solid fa-caret-down ml-[10px] mb-2"}></i>
                        </div>
                    </li>
                    {
                        openmenu ? (
                            <div className=''>   
                                <p className='text-[18px] pl-[58px] font-bold hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300'>First Page</p>
                                <p className='text-[18px] pl-[58px] font-bold hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300'>Second Page</p>
                                <p className='text-[18px] pl-[58px] font-bold hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300'>Third Page</p>
                            </div>
                        ) : ""
                    }

                    {/* second nav item  */}

                    <li className='mt-3'>
                        <p className='font-bold pl-[10px] text-gray-400 lg:text-[28px] xl:text-[30px]'>Master</p>
                    </li>
                    <NavLink to="/account" className="nav-link">
                        <li className="flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300">
                            <i className="fa-brands fa-first-order-alt lg:text-[30px] xl:text-[32px]"></i>
                            <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Account</p>
                        </li>
                    </NavLink>
                    <NavLink to="/item" className="nav-link">
                        <li className="flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300">
                            <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                            <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Item</p>
                        </li>
                    </NavLink>
                    <NavLink to="/gst" className="nav-link">
                        <li className='flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300'>
                            <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                            <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Gst</p>
                            <div>
                                <i className={ openmenu ? "fa-solid fa-caret-up ml-[10px] mb-2" : "fa-solid fa-caret-down ml-[10px] mb-2"}></i>
                            </div>
                        </li>
                    </NavLink>

                    {/* third nav item */}

                    <li className='mt-3'>
                        <p className='font-bold pl-[10px] text-gray-400 lg:text-[28px] xl:text-[30px]'>Bills</p>
                    </li>
                    
                    <li className='flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300' onClick={Sale_Open}>
                        <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                        <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Sales</p>
                        <div>
                            <i className={ saleopen ? "fa-solid fa-caret-up ml-[10px] mb-2 transition-transform duration-300" : "fa-solid fa-caret-down ml-[10px] mb-2 transition-transform duration-300"}></i>
                        </div>
                    </li>
                       
                    <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        saleopen ? "max-h-40" : "max-h-0"
                        }`}
                    >
                        <ul className="ml-5 mt-1 flex flex-col gap-1">
                            <NavLink to="/salebill" className="nav-link">
                                <li className="py-2 px-2 mr-8 rounded-md hover:bg-blue-500 hover:text-white cursor-pointer transition-all duration-300">
                                    Create
                                </li>
                            </NavLink>
                            <NavLink to="/salelist" className="nav-link">
                                <li className="py-2 px-2 mr-8 rounded-md hover:bg-blue-500 hover:text-white cursor-pointer transition-all duration-300">
                                    List
                                </li>
                            </NavLink>
                        </ul>
                    </div>
                    
                    <li
                        className="relative flex flex-col items-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300"
                        onMouseEnter={() => setPurchaseOpen(true)}
                        onMouseLeave={() => setPurchaseOpen(false)}
                    >
                        <div className="flex items-center">
                            <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                            <p className="font-bold mt-2 lg:text-[17px] xl:text-[18px]">Purchase</p>
                            <div>
                            <i
                                className={
                                purchaseOpen
                                    ? "fa-solid fa-caret-up ml-[10px] mb-2 transition-transform duration-300"
                                    : "fa-solid fa-caret-down ml-[10px] mb-2 transition-transform duration-300"
                                }
                            ></i>
                            </div>
                        </div>

                        {/* Submenu */}
                        <div
                            ref={submenuRef}
                            className="overflow-hidden transition-all duration-500 ease-in-out"
                            style={{ maxHeight: "0px" }} // start closed
                        >
                            <ul className="ml-5 mt-1 flex flex-col gap-1">
                            <NavLink to="/purchasebill" className="nav-link">
                                <li className="py-2 px-2 mr-8 rounded-md hover:bg-blue-500 hover:text-white cursor-pointer transition-all duration-300">
                                Create
                                </li>
                            </NavLink>
                            <NavLink to="/purchaselist" className="nav-link">
                                <li className="py-2 px-2 mr-8 rounded-md hover:bg-blue-500 hover:text-white cursor-pointer transition-all duration-300">
                                    List
                                </li>
                            </NavLink>
    
                            </ul>
                        </div>
                    </li>

                    <li className='flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300' onClick={SaleReturn_Open}>
                        <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                        <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Sales Return</p>
                        <div>
                            <i className={ salereturn ? "fa-solid fa-caret-up ml-[10px] mb-2 transition-transform duration-300" : "fa-solid fa-caret-down ml-[10px] mb-2 transition-transform duration-300"}></i>
                        </div>
                    </li>
                       
                    <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        salereturn ? "max-h-40" : "max-h-0"
                        }`}
                    >
                        <ul className="ml-5 mt-1 flex flex-col gap-1">
                            <NavLink to="/salereturn" className="nav-link">
                                <li className="py-2 px-2 mr-8 rounded-md hover:bg-blue-500 hover:text-white cursor-pointer transition-all duration-300">
                                    Create
                                </li>
                            </NavLink>
                            <NavLink to="/salereturnlist" className="nav-link">
                                <li className="py-2 px-2 mr-8 rounded-md hover:bg-blue-500 hover:text-white cursor-pointer transition-all duration-300">
                                    List
                                </li>
                            </NavLink>
                        </ul>
                    </div>
                       

                    <li className='flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300'>
                        <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                        <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Dashboard 3</p>
                        <div>
                            <i className={ openmenu ? "fa-solid fa-caret-up ml-[10px] mb-2" : "fa-solid fa-caret-down ml-[10px] mb-2"}></i>
                        </div>
                    </li>

                    {/* fourth nav item */}

                    <li className='mt-3'>
                        <p className='font-bold pl-[10px] text-gray-400 lg:text-[28px] xl:text-[30px]'>Home</p>
                    </li>
                    <NavLink to="/showdata" className="nav-link">
                        <li className="flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300">
                            <i className="fa-brands fa-first-order-alt lg:text-[30px] xl:text-[32px]"></i>
                            <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Dashboard 12</p>
                        </li>
                    </NavLink>
                    <NavLink to="/ai" className="nav-link">
                        <li className="flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300">
                            <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                            <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>AI</p>
                        </li>
                    </NavLink>
                    <li className='flex items-center justify-start pl-[15px] gap-[12px] hover:bg-[#3b82f6] hover:shadow-lg transition-all duration-300' onClick={Open}>
                        <i className="fa-brands fa-empire lg:text-[30px] xl:text-[32px]"></i>
                        <p className='font-bold mt-2 lg:text-[17px] xl:text-[18px]'>Dashboard 3</p>
                        <div>
                            <i className={ openmenu ? "fa-solid fa-caret-up ml-[10px] mb-2" : "fa-solid fa-caret-down ml-[10px] mb-2"}></i>
                        </div>
                    </li>

                </ul>
            </aside>
        </div>
    )
}

export default Asider;
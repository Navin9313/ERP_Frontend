import React, { useEffect, useState } from "react";
import { useDispatch } from 'react-redux';
import { Invoice_Sale_List } from '../slice';
import { useNavigate } from 'react-router-dom';

const SaleList = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [user,setuser] = useState(()=>{
        const check = localStorage.getItem("apna_userdetail");
        return check ? JSON.parse(check) : [];
    })
    const [show,setshow] = useState([]);

    const id = user.id;

    useEffect(()=>{
        async function fetch(){
            const ShowData = await dispatch(Invoice_Sale_List({id}));

            if(Invoice_Sale_List.fulfilled.match(ShowData)){
                const res = ShowData.payload;
                console.log(res);
                
                if(res?.output){
                    console.log("data fetch..");
                    setshow(res.output);
                }else{
                    console.log("data not fetched...");
                    setshow("data not found");
                }
            }
        }
        fetch();
    },[])

    function handleEdit(invoiceid){
        navigate(`/saleupdate/${invoiceid}`);
    }

    return(
        <div className="mt-3">
           <div className="bg-white rounded-2xl shadow-xl p-4 overflow-x-auto">
                <h4 className="mb-3" >SaleInvoice List</h4>
                <table className="w-full border-collapse border border-gray-300 text-sm text-left">
                    <thead className="bg-black text-white">
                        <tr>
                            <th className="px-4 py-2 text-[16px]">Invoice No</th>
                            <th className="px-4 py-2 text-[16px]">Customer</th>
                            <th className="px-4 py-2 text-[16px]">Goods</th>
                            <th className="px-4 py-2 text-[16px]">SubTotal</th>
                            <th className="px-4 py-2 text-[16px]">Discount(%)</th>
                            <th className="px-4 py-2 text-[16px]">Gst(%)</th>
                            <th className="px-4 py-2 text-[16px]">Total</th>
                            <th className="px-4 py-2 text-[16px]">Edit</th>
                            <th className="px-4 py-2 text-[16px]">Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            show.map((val)=>{
                                return <tr className="hover:bg-gray-50">
                                    <td className="px-4 py-2 text-[14px]">#INV00{val.invoiceno}</td>
                                    <td className="px-4 py-2 text-[14px]">{val.customer}</td>
                                    <td className="px-4 py-2 text-[14px]">{val.itemCount}</td>
                                    <td className="px-4 py-2 text-[14px]">{val.subtotal}</td>
                                    <td className="px-4 py-2 text-[14px]">{val.discountrate}%</td>
                                    <td className="px-4 py-2 text-[14px]">{val.gstrate}%</td>
                                    <td className="px-4 py-2 text-[14px]">₹{val.total}</td>
                                    <td>
                                        <button className="editbtn" style={{width:"70px",height:"30px"}} onClick={()=>handleEdit(val.invoiceno)}>Edit</button>
                                    </td>
                                    <td>
                                        <button className="deletebutton" style={{width:"70px",height:"30px"}}>Cancel</button>
                                    </td>
                                </tr>
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default SaleList;
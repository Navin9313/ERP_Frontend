import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { DisplayPurchaseBillList,DownloadExcel } from '../slice';
import { useNavigate } from 'react-router-dom';

const PurchaseList = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [show,setshow] = useState([]);

    useEffect(()=>{
        async function fetch(){
            try {
                const ListAction = await dispatch(DisplayPurchaseBillList());

                if(DisplayPurchaseBillList.fulfilled.match(ListAction)){
                    const res = ListAction.payload;
                    console.log(res);
                    if(res){
                        setshow(res.output);
                    }else{
                        setshow([]);
                    }
                }

            } catch (error) {
                console.log("err frontend",error);
            }
        }
        fetch();
    },[]);

    const DowmloadExcelPurchase = async() => {
        const DownloadAction = await dispatch(DownloadExcel());

        if(DownloadExcel.fulfilled.match(DownloadAction)){
            const blob = new Blob([DownloadAction.payload],{
                type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });

            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "PurchaseList.xlsx";
            a.click();
            window.URL.revokeObjectURL(url);
        }
    }

    function Edit(invoiceno){
        navigate(`/purchaseupdate/${invoiceno}`);
    }

    return(
        <div className="mt-3">
            <div className="bg-white rounded-2xl shadow-xl p-4 overflow-x-auto">
                <h4 className="mb-3" >PurchaseInvoice List</h4>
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
                            show.map((val)=>(
                                <tr className="hover:bg-gray-50">
                                    <td className="px-4 py-2 text-[14px]">#INV00{val.invoiceno}</td>
                                    <td className="px-4 py-2 text-[14px]">{val.customer}</td>
                                    <td className="px-4 py-2 text-[14px]">{val.itemCount}</td>
                                    <td className="px-4 py-2 text-[14px]">{val.subtotal}</td>
                                    <td className="px-4 py-2 text-[14px]">{val.discountrate}%</td>
                                    <td className="px-4 py-2 text-[14px]">{val.gstrate}%</td>
                                    <td className="px-4 py-2 text-[14px]">{val.total}₹</td>
                                    <td>
                                        <button className="editbtn" style={{width:"70px",height:"30px"}} onClick={()=>Edit(val.invoiceno)}>Edit</button>
                                    </td>
                                    <td>
                                        <button className="deletebutton" style={{width:"70px",height:"30px"}}>Cancel</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>

                <div className='mt-4'>
                    <button className='bg-blue-600 text-white w-[150px] h-[40px] shadow-xl rounded-2xl' onClick={DowmloadExcelPurchase}>Download Excel</button>
                </div>
            </div>
        </div>
    )
}

export default PurchaseList;
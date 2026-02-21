import React, { useEffect, useState } from "react";
import { useDispatch } from 'react-redux';
import { InvoiceEditGet,ShowCustomer,ShowItem,UpdateInvoice } from '../slice';
import { useParams } from 'react-router-dom';

const SaleUpdate = () => {

    const dispatch = useDispatch();
    const { invoiceno } = useParams();

    const [customerstore,setcustomerstore] = useState([]);
    const [itemstore,setitemstore] = useState([]);
    const [user,setuser] = useState(()=>{
        const check = localStorage.getItem("apna_userdetail");
        return check ? JSON.parse(check) : [];
    })

    const id = user.id;

    const [store,setstore] = useState({
        customer:"",
        invoiceno:"",
        date:"",
        rows:[],
        subtotal:0,
        discountrate:0,
        discountprize:0,
        gstrate:0,
        gstprize:0,
        total:0
    });

    async function Update(){
        const UpdateAction = await dispatch(UpdateInvoice({
            customer: store.customer,
            invoiceno: store.invoiceno,
            date: store.date,
            rows: store.rows,
            subtotal: store.subtotal,
            discountrate: store.discountrate,
            discountprize: store.discountprize,
            gstrate: store.gstrate,
            gstprize: store.gstprize,
            total: store.total,
            user_id:id
          }));

        if(UpdateInvoice.fulfilled.match(UpdateAction)){
            const res = UpdateAction.payload;

            if(res){
                console.log("Update Successfully");
            }else{
                console.log("Update Not Successfully");
            }
        }
    }



    function AddRow(){
        setstore((pre)=>({
            ...pre,
            rows:[
                ...pre.rows,
                {
                    id:pre.rows.length + 1,service:"",qty:0,rate:0,gst:0,amount:0
                }
            ]
        }))
    }

    function Delete(index){
        setstore((pre)=>({
            ...pre,
            rows:pre.rows.filter((_,i)=> i !== index)
        }))
    }


    useEffect(()=>{
        async function fetch(){
            const GetUpdate = await dispatch(InvoiceEditGet({invoiceno}));

            if(InvoiceEditGet.fulfilled.match(GetUpdate)){
                const res = GetUpdate.payload;
                console.log(res);
                if(res){
                    setstore(Array.isArray(res.output) ? res.output[0] : res.output);
                }else{
                    setstore([]);
                }
            }
        }

        fetch();
    },[])


    useEffect(()=>{
        async function fetch_customer(){
            const foundcustomer = await dispatch(ShowCustomer({id}));

            if(ShowCustomer.fulfilled.match(foundcustomer)){
                const res = foundcustomer.payload;
                console.log(res);
                if(res){
                    setcustomerstore(res.output);
                }else{
                    setcustomerstore([]);
                }
            }
        }
        fetch_customer();

        async function fetch_item(){
            const founditem = await dispatch(ShowItem({id}));
          
            if(ShowItem.fulfilled.match(founditem)){
              const res = founditem.payload;
              console.log("item response", res);
          
              if (res && Array.isArray(res.output)) {
                setitemstore(res.output);     // ✅ correct
              } else if (res && res.output) {
                setitemstore([res.output]);   // ✅ wrap single object into array
              } else {
                setitemstore([]);             // ✅ fallback
              }
            }
        }
        fetch_item();
    },[])


    useEffect(() => {
        if (!store.rows || store.rows.length === 0) {
          setstore((pre) => ({
            ...pre,
            subtotal: 0,
            discountprize: 0,
            gstprize: 0,
            total: 0
          }));
          return;
        }
      
        // subtotal = sum of amounts without GST
        const subtotal = store.rows.reduce((sum,row)=>(
            sum + (row.rate && row.qty ? row.rate * row.qty + ((row.qty * row.rate) * (row.gst / 100) ) : 0)
        ),0);
      
        // discount amount
        const discountprize = (subtotal * (Number(store.discountrate) || 0)) / 100;
      
        // taxable after discount
        const afterDiscount = subtotal - discountprize;
      
        // GST amount (sum of all row gst_amount)
        const gstprize = afterDiscount * (Number(store.gstrate) || 0) / 100;
      
        // final total
        const total = afterDiscount + gstprize;
      
        setstore((pre) => ({
          ...pre,
          subtotal,
          discountprize,
          gstprize,
          total
        }));
      }, [store.rows, store.discountrate,store.gstrate]);
      

    return(
        <div className="mt-2">
            {/* {
                store.map((val)=>( */}
                    <div className="bg-white rounded-lg shadow-xl p-3">
                        <p className="text-[25px] font-bold">Create New Sale Invoice</p>

                        <div className="grid grid-cols-4 gap-4">
                            <div>
                                <label htmlFor="customer" className="block text-lg font-semibold">Select Customer</label>
                                <select name="customer" value={store.customer} onChange={(e)=>setstore((pre)=>({
                                    ...pre,
                                    customer:e.target.value

                                }))} id="customer" className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:ring-2 focus:ring-blue-500 outline-none">
                                    <option>Select Customer</option>
                                    {
                                        customerstore?.map((val)=>(
                                            <option value={val.customer}>{val.customer}</option>
                                        ))
                                    }
                                </select>
                            </div>
                            <div>
                                <label htmlFor="SeriesNo" className="block text-lg font-semibold">Series Number</label>
                                <input type="text" placeholder="Enter Series No" className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
                            </div>
                            <div>
                                <label htmlFor="SeriesNo" className="block text-lg font-semibold">Invoice No</label>
                                <input type="text" value={store.invoiceno} placeholder="Enter Series No" className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                            </div>
                            <div>
                                <label htmlFor="SeriesNo" className="block text-lg font-semibold">Issue Date</label>
                                <input type="date" value={store.date} onChange={(e)=>setstore((pre)=>({
                                    ...pre,
                                    date:e.target.value
                                }))} placeholder="Enter Series No" className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
                            </div>
                        </div>

                        <p className="mt-3 text-[25px] font-bold">Add Items : </p>

                        <div className="overflow-x-auto">
                            <table className="w-full border border-gray-300 rounded-lg">
                                {/* Table Head */}
                                <thead>
                                    <tr className="bg-blue-100 text-left">
                                        <th className="px-3 py-2 border text-center">SR.NO.</th>
                                        <th className="px-3 py-2 border text-center">GOODS/SERVICE</th>
                                        <th className="px-3 py-2 border text-center">QTY</th>
                                        <th className="px-3 py-2 border text-center">RATE (₹)</th>
                                        <th className="px-3 py-2 border text-center">Gst (%)</th>
                                        <th className="px-3 py-2 border text-center">Amount(₹)</th>
                                        <th className="px-3 py-2 border text-center">
                                            <button className="editbtn" onClick={AddRow}>
                                                <i className="fa-solid fa-pen"></i>
                                            </button>
                                        </th>
                                    </tr>
                                </thead>

                                {/* Table Body */}
                                <tbody>
                                    {
                                        store.rows?.map((val,i)=>{
                                           return <tr>
                                                <td className="px-3 py-2 border text-center">{i+1}</td>
                                                        
                                                {/* Goods/Service dropdown */}
                                                <td className="px-3 py-2 border">
                                                    <select
                                                        className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        value={val.service}
                                                        onChange={(e)=>{
                                                            const selected = itemstore.find((it)=>(
                                                                it.name === e.target.value
                                                            ));
                                                            console.log(selected);
                                                            setstore((pre)=>{
                                                                const UpdateRow = [...pre.rows];
                                                                UpdateRow[i] = {
                                                                    ...UpdateRow[i],
                                                                    service:e.target.value,
                                                                    rate:selected?.sale_price || 0,
                                                                    gst:selected?.gst || 0,
                                                                    amount:(val.qty || 0) * (selected?.sale_price || 0)
                                                                }
                                                                return {...pre,rows:UpdateRow};
                                                            })
                                                            console.log(store);
                                                        }}
                                                    >
                                                        <option value="">Select Item</option>
                                                        {
                                                            itemstore?.map((val)=>(
                                                                <option value={val.name} data-gst={val.gst} data-price={val.sale_price}>{val.name}</option>
                                                            ))
                                                        }
                                                    </select>
                                                </td>

                                                {/* QTY input */}
                                                <td className="px-3 py-2 border text-center">
                                                    <input type="text" value={val.qty} onChange={(e)=>{
                                                        const qty = Number(e.target.value);
                                                        setstore((pre)=>{
                                                            const UpdateRow = [...pre.rows];
                                                            const rate = UpdateRow[i].rate || 0;
                                                            const gstRate  = UpdateRow[i].gst || 0;
                                                          
                                                            const amount = qty * rate;
                                                            
                                                            // gst amount
                                                            const gst_amount = (amount * gstRate) / 100;
                                                            
                                                            UpdateRow[i] = {
                                                                ...UpdateRow[i],
                                                                qty,
                                                                total: amount + gst_amount, // total with gst
                                                                amount,       // without gst
                                                                gst_amount,   // separate gst column if you want
                                                            };

                                                            return { ...pre, rows: UpdateRow };
                                                        })
                                                    }} placeholder="Enter Qty" className="w-full py-1 px-2 border rounded-lg focus:ring-2 focus:ring-blue-500"  />
                                                </td>


                                                {/* rate (read-only) */}
                                                <td className="px-3 py-2 border text-center">
                                                    <input type="text" value={val.rate} readOnly className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center"/>
                                                </td>
                                                        

                                                {/* gst field */}
                                                <td className="px-3 py-2 border text-center">
                                                    <input type="text" value={val.gst} readOnly className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center" />
                                                </td>

                                                {/* amount field */}
                                                <td className="px-3 py-2 border text-center">
                                                    <input type="text" value={(val.qty * val.rate) + ((val.qty * val.rate) * val.gst / 100)} readOnly className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center" 
                                                    />  
                                                </td>

                                                <td className="px-3 py-2 border text-center">
                                                    <button className="deletebutton" onClick={()=>Delete(i)}>
                                                        <i className="fa-solid fa-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        })
                                    }
                                </tbody>
                            </table>
                        </div>

                        
                        <div className="mt-4 grid grid-cols-[55%_45%]">
                            <div>

                            </div>
                            <div className="flex flex-col gap-2 text-gray-700">
                                <div className="flex justify-between">
                                    <span className="text-[20px] font-bold">Subtotal</span>
                                    <input type="text" value={store.subtotal} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[20px] font-bold">Discount (%)</span>
                                    <input type="text" value={store.discountrate} onChange={(e)=>setstore((pre)=>({
                                        ...pre,
                                        discountrate:e.target.value
                                    }))} placeholder="Enter DiscountRate(%)" className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[20px] font-bold">Discount Prize</span>
                                    <input type="text" value={store.discountprize} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[20px] font-bold">Gst (%)</span>
                                    <input type="text" value={store.gstrate} onChange={(e)=>setstore((pre)=>({
                                        ...pre,
                                        gstrate:e.target.value
                                    }))}  placeholder="Enter GstRate(%)" className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" />
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[20px] font-bold">Gst Prize</span>
                                    <input type="text" value={store.gstprize} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                                </div>
                                <div className="flex justify-between font-bold text-lg">
                                    <span className="text-[20px] font-bold">Total</span>
                                    <input type="text" value={store.total} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-3">
                            <button className="deletebutton" style={{width:"100px",height:"40px"}}>Cancel</button>
                            <button className="editbtn" style={{width:"170px",height:"40px"}} onClick={Update}>Update Invoice</button>
                        </div>

                    </div>
                {/* ))
            } */}
        </div>
    )
}

export default SaleUpdate;
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { VendorFind,ShowItem,GetPurchaseInvoice,PurchaseUpdateAPI,DeleteRows } from '../slice';
import { useParams } from 'react-router-dom';

const UpdatePurchase = () => {

    const dispatch = useDispatch();
    const {invoiceno} = useParams(); 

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

    const [dateerror,setdateerror] = useState(false);
    const [rowerror,setrowerror] = useState([]);

    const [user,setuser] = useState(()=>{
        const check = localStorage.getItem("apna_userdetail");
        return check ? JSON.parse(check) : null;
    })
    const id = user.id;
    const [customerstore,setcustomerstore] = useState([]);
    const [itemstore,setitemstore] = useState([]);

    function AddItem(){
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


    useEffect(()=>{
        async function fetch_customer(){
            const foundcustomer = await dispatch(VendorFind({id}));

            if(VendorFind.fulfilled.match(foundcustomer)){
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
                setitemstore(res.output);     
              } else if (res && res.output) {
                setitemstore([res.output]);   
              } else {
                setitemstore([]);             
              }
            }
        }
        fetch_item();
    },[id])

    useEffect(()=>{
        async function fetch(){
            try {
                const Display = await dispatch(GetPurchaseInvoice({invoiceno}));

                if(GetPurchaseInvoice.fulfilled.match(Display)){
                    const res = Display.payload;
                    console.log(res);
                   if(res){
                        setstore({
                            customer: res.output.customer || "",
                            invoiceno: res.output.invoiceno || "",
                            date: res.output.date || "",
                            rows: res.output.items || [],
                            subtotal: res.output.subtotal || 0,
                            discountrate: res.output.discountrate || 0,
                            discountprize: res.output.discountprize || 0,
                            gstrate: res.output.gstrate || 0,
                            gstprize: res.output.gstprize || 0,
                            total: res.output.total || 0
                        });
                   }else{
                        setstore({
                            customer: "",
                            invoiceno: "",
                            date: "",
                            rows: [],         // ✅ must stay an array
                            subtotal: 0,
                            discountrate: 0,
                            discountprize: 0,
                            gstrate: 0,
                            gstprize: 0,
                            total: 0
                        });
                   }
                }

            } catch (error) {
                console.log("err frontend",error);
            }
        }
        fetch();
    },[]);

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

    async function UpdateBill(){

        if(store.date === ""){
            setdateerror(true);
            return
        }else{
            setdateerror(false);
        }


        try {
            const Action = await dispatch(PurchaseUpdateAPI({
                customer: store.customer,
                date: store.date,
                rows: store.rows,
                subtotal: store.subtotal,
                discountrate: store.discountrate,
                discountprize: store.discountprize,
                gstrate: store.gstrate,
                gstprize: store.gstprize,
                total: store.total,
                invoiceno: store.invoiceno,
            }));

            if(PurchaseUpdateAPI.fulfilled.match(Action)){
                const res = Action.payload;
                console.log(res);
            }

        } catch (error) {   
            console.log("err frontend",error);
        }
    }

    async function DeleteBillItem(id) {
        try {
          const DeleteAction = await dispatch(DeleteRows({id}));
      
          if (DeleteRows.fulfilled.match(DeleteAction)) {
            const res = DeleteAction.payload;
            console.log("Deleted from DB:", res);
      
            // ✅ Remove from frontend state
            setstore((prev) => ({
              ...prev,
              rows: prev.rows.filter((row) => row.id !== id)
            }));

            console.log("delete");
          }
        } catch (error) {
          console.log("err frontend", error);
        }
      }

    return(
        <div className="mt-2">
            <div className="bg-white rounded-lg shadow-xl p-3">
                <p className="text-[25px] font-bold">Create New Purchase Invoice</p>

                <div className="grid grid-cols-4 gap-4">
                    <div>
                        <label htmlFor="customer" className="block text-lg font-semibold">Select Customer</label>
                        <select name="customer" id="customer" value={store.customer} onChange={(e)=>setstore((pre)=>({
                            ...pre,
                            customer:e.target.value
                        }))} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="">Select Customer</option>
                            {
                                customerstore.map((val)=>{
                                    return <option value={val.customer}>{val.customer}</option>
                                })
                            }
                        </select>
                    </div>
                    <div>
                        <label htmlFor="SeriesNo" className="block text-lg font-semibold">Series Number</label>
                        <input type="text" placeholder="Enter Series No" className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
                    </div>
                    <div>
                        <label htmlFor="SeriesNo" className="block text-lg font-semibold">Invoice No</label>
                        <input type="text" placeholder="Enter Series No" value={store.invoiceno} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                    </div>
                    <div>
                        <label htmlFor="SeriesNo" className="block text-lg font-semibold">Issue Date</label>
                        <input type="date" placeholder="Enter Series No" value={store.date} onChange={(e)=>setstore((pre)=>({
                            ...pre,
                            date:e.target.value
                        }))} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
                        {
                            dateerror ? <p className='text-red-800'>Enter Date</p> : ""
                        }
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
                                <th className="px-3 py-2 border text-center" onClick={AddItem}>
                                    <button className="editbtn">
                                        <i className="fa-solid fa-pen"></i>
                                    </button>
                                </th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {
                                store.rows?.map((val,i)=>(
                                    <tr>
                                        <td className="px-3 py-2 border text-center">{ i + 1 }</td>
                                        
                                        {/* Goods/Service dropdown */}
                                        <td className="px-3 py-2 border">
                                            <select
                                                value={val.service || ""}
                                                className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                                                    setrowerror((pre)=>{
                                                        const newerror = [...pre];
                                                        newerror[i] = e.target.value === "";
                                                        return newerror;
                                                    });
                                                }}
                                            >
                                                <option value="">Please select goods/service</option>
                                                {
                                                    itemstore?.map((val,index)=>{
                                                        return <option key={index} value={val.name} data-price={val.purchase_price} data-gst={val.gst}>{val.name}</option>
                                                    })
                                                }
                                            </select>
                                            {rowerror?.[i] && <p className="text-red-900">Enter Service</p>}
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
                                            <input type="text" value={val.rate} readOnly className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center" />
                                        </td>
                                        

                                        {/* gst field */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" readOnly value={val.gst} className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center" />
                                        </td>

                                        {/* amount field */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" readOnly value={(val.qty * val.rate) + ((val.qty * val.rate) * val.gst / 100)} className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center"  />  
                                        </td>

                                        <td className="px-3 py-2 border text-center" onClick={()=>DeleteBillItem(val.id)}>
                                            <button className="deletebutton">
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>

                
                <div className="mt-4 grid grid-cols-[65%_35%]">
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
                            }))} placeholder="Enter GstRate(%)" className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" />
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
                    <button className="editbtn" style={{width:"170px",height:"40px"}} onClick={UpdateBill}>Update Invoice</button>
                </div>
            </div>
        </div>
    )
}

export default UpdatePurchase;
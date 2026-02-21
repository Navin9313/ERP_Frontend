import React, { use, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { VendorFind,ShowItem,InsertPurchase } from '../slice';

const PurchaseBill = () => {

    const dispatch = useDispatch();

    const [user,setuser] = useState(()=>{
        const check = localStorage.getItem("apna_userdetail");
        return check ? JSON.parse(check) : []
    });
    const [vendorname,setvendorname] = useState([]);
    const [itemstore,setitemstore] = useState([]);

    const [row,setrow] = useState([
        {
            id:1,
            service:"",
            qty:"",
            rate:"",
            gst:"",
            amount:""
        }
    ]);

    const [count,setcount] = useState(()=>{
        const check = localStorage.getItem("purchaseBill_InvoiceNo");
        return check ? JSON.parse(check) : 1;
    });
    const [name,setname] = useState('');
    const [date,setdate] = useState('');

    const [discountrate,setdiscountrate] = useState('');
    const [gstrate,setgstrate] = useState('');

    const [discountprize,setdiscountprize] = useState('');
    const [gstprize,setgstprize] = useState('');
    const [total,settotal] = useState('');

    function PlusCount(){
        setcount((pre)=>{
            const newcount = pre + 1;
            localStorage.setItem("purchaseBill_InvoiceNo",JSON.style(newcount));
            return newcount;
        })
    }

    function AddItem(){
        setrow([
            ...row,{
                id:row.length + 1,
                service:"",
                qty:"",
                rate:"",
                gst:"",
                amount:""
            }
        ])
    }

    function RemoveItem(id){
        setrow((pre)=>(
            pre.filter((val)=>(
                val.id !== id
            ))
        ))
    }

    const id = user.id;

    useEffect(()=>{
        async function fetch(){
            try {
                const VendorAction = await dispatch(VendorFind({id}));

                if(VendorFind.fulfilled.match(VendorAction)){
                    const res = VendorAction.payload;
                    console.log(res);
                    if(res){
                        setvendorname(res.output);
                    }else{
                        setvendorname([]);
                    }

                }

            } catch (error) {
                console.log("frontend err",error);
            }
        }
        fetch();

        async function fetchItem(){
            try {
                const ItemAction = await dispatch(ShowItem({id}));

                if(ShowItem.fulfilled.match(ItemAction)){
                    const res = ItemAction.payload;
                    console.log(res);
                    if(res){
                        setitemstore(res.output)
                    }else{
                        setitemstore([]);
                    }
                }
            } catch (error) {
                console.log("frontend err",error);
            }
        }
        fetchItem();

    },[]);

    function handleinput(index,field,value,price=null,gst=null){
        const updaterow = [...row];

        if(field === "service"){
            updaterow[index]["service"] = value;
            updaterow[index]["rate"] = Number(price);
            updaterow[index]["gst"] = gst;
        }else if(field === "qty"){
            updaterow[index]["qty"] = value
        }

        const qty = Number(updaterow[index]["qty"]) || 0;
        const rate = Number(updaterow[index]["rate"]) || 0;
        const gstrate = Number(updaterow[index]["gst"]) || 0;

        const sub_total = qty * rate;
        const gstamount = sub_total * gstrate / 100;

        updaterow[index]["amount"] = sub_total + gstamount;

        setrow(updaterow);
        console.log(updaterow);
    }

    const subtotal = row.reduce((acc,sum)=>(
        acc + (sum.amount)
    ),0);

    useEffect(() => {
        if (!Array.isArray(row)) return;
      
        const discount = (subtotal * discountrate) / 100;
        setdiscountprize(discount);

        const discountafterprize = subtotal - discount;
      
        const gstp = (discountafterprize * gstrate) / 100;
        setgstprize(gstp);
      
        const AllTotal = discountafterprize + gstp;
        settotal(AllTotal);
    }, [row, discountrate, gstrate]);


    async function AddBill(){
        try {
            const PurchaseAction = await dispatch(InsertPurchase({name,count,date,row,subtotal,discountrate,discountprize,gstrate,gstprize,total,id}));

            if(InsertPurchase.fulfilled.match(PurchaseAction)){
                const res = PurchaseAction.payload;
                console.log(res);
            }

        } catch (error) {   
            console.log("err frontend",error);
        }
    }


    return(
        <div className="mt-2">
            <div className="bg-white rounded-lg shadow-xl p-3">
                <p className="text-[25px] font-bold">Create New Purchase Invoice</p>

                <div className="grid grid-cols-4 gap-4">
                    <div>
                        <label htmlFor="customer" className="block text-lg font-semibold">Select Customer</label>
                        <select name="customer" id="customer" onChange={(e)=>setname(e.target.value)} value={name} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="">Select Customer</option>
                            {
                                vendorname.map((val)=>{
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
                        <input type="text" placeholder="Enter Series No" value={count} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                    </div>
                    <div>
                        <label htmlFor="SeriesNo" className="block text-lg font-semibold">Issue Date</label>
                        <input type="date" placeholder="Enter Series No" onChange={(e)=>setdate(e.target.value)} value={date} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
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
                                row.map((val,i)=>(
                                    <tr>
                                        <td className="px-3 py-2 border text-center">{i + 1}</td>
                                        
                                        {/* Goods/Service dropdown */}
                                        <td className="px-3 py-2 border">
                                            <select
                                                className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                onChange={(e)=>{
                                                    const selectitem = e.target.options[e.target.selectedIndex];
                                                    const price = selectitem.getAttribute("data-price");
                                                    const gst = selectitem.getAttribute("data-gst");
                                                    handleinput(i,"service",e.target.value,price,gst)
                                                }}
                                            >
                                                <option value="">Please select goods/service</option>
                                                {
                                                    itemstore.map((val)=>{
                                                        return <option value={val.name} data-price={val.purchase_price} data-gst={val.gst}>{val.name}</option>
                                                    })
                                                }
                                            </select>
                                        </td>

                                        {/* QTY input */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" onChange={(e)=>handleinput(i,"qty",e.target.value)} placeholder="Enter Qty" className="w-full py-1 px-2 border rounded-lg focus:ring-2 focus:ring-blue-500"  />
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
                                            <input type="text" readOnly value={val.amount} className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center"  
                                            />  
                                        </td>

                                        <td className="px-3 py-2 border text-center" onClick={()=>RemoveItem(val.id)}>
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
                            <input type="text" value={subtotal} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[20px] font-bold">Discount (%)</span>
                            <input type="text" onChange={(e)=>setdiscountrate(e.target.value)} value={discountrate} placeholder="Enter DiscountRate(%)" className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[20px] font-bold">Discount Prize</span>
                            <input type="text" value={discountprize} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[20px] font-bold">Gst (%)</span>
                            <input type="text" onChange={(e)=>setgstrate(e.target.value)} value={gstrate} placeholder="Enter GstRate(%)" className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" />
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[20px] font-bold">Gst Prize</span>
                            <input type="text" value={gstprize} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                            <span className="text-[20px] font-bold">Total</span>
                            <input type="text" value={total} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-3">
                    <button className="deletebutton" style={{width:"100px",height:"40px"}}>Cancel</button>
                    <button className="editbtn" style={{width:"170px",height:"40px"}} onClick={AddBill} >Create Invoice</button>
                </div>
            </div>
        </div>
    )
}

export default PurchaseBill;
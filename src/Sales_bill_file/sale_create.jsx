import React, { useEffect, useState } from "react";
import { useDispatch } from 'react-redux';
import { ShowCustomer,ShowItem,CreateInvoice } from '../slice';

const Sale_Bill = () => {

    const dispatch = useDispatch();
    const [customerstore,setcustomerstore] = useState([]);
    const [itemstore,setitemstore] = useState([]);
    const [user,setuser] = useState(()=>{
        const check = localStorage.getItem("apna_userdetail");
        return check ? JSON.parse(check) : null;
    })

    // form variable

    const [customername,setcustomername] = useState('');
    // const [serial,setserial] = useState('');
    const [date,setdate] = useState('');


    const id = user.id;

    const [ rows,setrows ] = useState([
        {
            id:1,
            service:"",
            qty:"",
            rate:"",
            gst:"",
            amount:""
        }
    ]);

    const [total,settotal] = useState(null);

    const [discountprize,setdiscountprize] = useState(0);
    const [gstprize,setgstprize] = useState(0);

    const [DiscountPer,setDiscountPer] = useState('');
    const [GstPer,setGstPer] = useState('');

    function AddItem(){
        setrows([
            ...rows,{
                id:rows.length + 1,
                service:"",
                qty:"",
                rate:"",
                gst:"",
                amount:""
            }
        ])
    }

    function DeleteRow(id){
        setrows(rows.filter((val)=>val.id !== id));
    }

    function handleinput(index,field,value,price=null,gst=null){
        const updaterow = [...rows];

        if(field === "service"){
            updaterow[index]["service"] = value;
            updaterow[index]["rate"] = Number(price);
            updaterow[index]["gst"] = gst;
        }else if(field === "qty"){
            updaterow[index]["qty"] = value;
        }else{
            updaterow[index][field] = value
        }

        const qty = Number(updaterow[index]["qty"]) || 0;
        const rate = Number(updaterow[index]["rate"]) || 0;
        const gstrate = Number(updaterow[index]["gst"]) || 0;

        const sub_total = qty * rate;
        const gstamount = sub_total * gstrate / 100;

        updaterow[index]["amount"] = sub_total + gstamount;

        setrows(updaterow);
        console.log(updaterow);
    }

    const subtotal = rows.reduce((sum,row)=>(
        sum + (row.rate && row.qty ? row.rate * row.qty + ((row.qty * row.rate) * (row.gst / 100) ) : 0)
    ),0);

    useEffect(() => {
        // discount price   
        const discountAmount = (subtotal * DiscountPer) / 100;
        setdiscountprize(discountAmount);
    

        // gst price cal
        const GstAmount = subtotal * GstPer / 100;
        setgstprize(GstAmount);

        // total price
        const FinalPrice = subtotal - discountAmount + GstAmount;
        settotal(FinalPrice);
    }, [subtotal, DiscountPer,GstPer,total]);


    const [count,setcount] = useState(()=>{
        const foundcount = localStorage.getItem("invoice_count");
        return foundcount ? JSON.parse(foundcount) : 1;
    });

    function PlusCount(){
        setcount(pre => {
            const newCount = pre + 1;
            localStorage.setItem("invoice_count",JSON.stringify(newCount));
            return newCount;
        })
    }

    const today = new Date().toISOString().split('T')[0];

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
                    setitemstore(res.output);   // ✅ safe: output is array
                } else if (res && res.output) {
                    setitemstore([res.output]); // ✅ wrap single object into array
                } else {
                    setitemstore([]);           // ✅ fallback to empty array
                }
            }
        }
        fetch_item();
    },[])


    async function InsertData(){
        const CreateAction = await dispatch(CreateInvoice({customername,count,date,rows,subtotal,DiscountPer,discountprize,GstPer,gstprize,total,id}));

        if(CreateInvoice.fulfilled.match(CreateAction)){
            const res = CreateAction.payload;

            if(res){
                console.log("data insert",res);
                setcustomername('');
                setdate('');
                setDiscountPer('');
                setGstPer('');
                settotal('');
                // setrows('');
                PlusCount();
            }else{
                console.log("data not insert");
            }
        }

    }


    
    return(
        <div className="mt-2">
            <div className="bg-white rounded-lg shadow-xl p-3">
                <p className="text-[25px] font-bold">Create New Sale Invoice</p>

                <div className="grid grid-cols-4 gap-4">
                    <div>
                        <label htmlFor="customer" className="block text-lg font-semibold">Select Customer</label>
                        <select name="customer" id="customer" value={customername} onChange={(e)=>setcustomername(e.target.value)} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="">Select Customer</option>
                            {
                                customerstore.map((val)=>(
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
                        <input type="text" placeholder="Enter Series No" value={count} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                    </div>
                    <div>
                        <label htmlFor="SeriesNo" className="block text-lg font-semibold">Issue Date</label>
                        <input type="date" placeholder="Enter Series No" onChange={(e)=>setdate(e.target.value)} value={date} max={today} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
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
                                rows.map((val,i)=>(
                                    <tr>
                                        <td className="px-3 py-2 border text-center">{i + 1}</td>
                                        
                                        {/* Goods/Service dropdown */}
                                        <td className="px-3 py-2 border">
                                            <select
                                                className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                onChange={(e)=>{
                                                    const selectoption = e.target.options[e.target.selectedIndex];
                                                    const price = selectoption.getAttribute("data-price");
                                                    const gst = selectoption.getAttribute("data-gst");
                                                    handleinput(i,"service",e.target.value,price,gst)
                                                }}
                                            >
                                                <option value="">Please select goods/service</option>
                                                {
                                                    itemstore.map((val)=>(
                                                        <option value={val.name} data-gst={val.gst} data-price={val.sale_price}>{val.name}</option>
                                                    ))
                                                }
                                            </select>
                                        </td>

                                        {/* QTY input */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" onChange={(e)=>handleinput(i,"qty",e.target.value)} placeholder="Enter Qty" className="w-full py-1 px-2 border rounded-lg focus:ring-2 focus:ring-blue-500"  />
                                        </td>


                                        {/* rate (read-only) */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" readOnly className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center" value={val.rate} />
                                        </td>
                                        

                                        {/* gst field */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" readOnly className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center" value={val.gst} />
                                        </td>

                                        {/* amount field */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" readOnly className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center" value={val.amount} 
                                            />  
                                        </td>

                                        <td className="px-3 py-2 border text-center" onClick={()=>DeleteRow(val.id)}>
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
                            <input type="text" onChange={(e)=>setDiscountPer(e.target.value)} value={DiscountPer} placeholder="Enter DiscountRate(%)" className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[20px] font-bold">Discount Prize</span>
                            <input type="text" value={discountprize} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[20px] font-bold">Gst (%)</span>
                            <input type="text" onChange={(e)=>setGstPer(e.target.value)} value={GstPer} placeholder="Enter GstRate(%)" className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" />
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
                    <button className="editbtn" style={{width:"170px",height:"40px"}} onClick={InsertData}>Create Invoice</button>
                </div>

            </div>
        </div>
    )
}

export default Sale_Bill;
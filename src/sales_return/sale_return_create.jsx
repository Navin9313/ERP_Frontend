import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { returnPerson,PersonData,InsertSaleReturn } from "../slice";

const SaleReturn = () => {

    const dispatch = useDispatch();

    const [customer,setcustomer] = useState("");
    const [saleinvoiceno,setsaleinvoiceno] = useState("");
    const [salereturninvoice,setsalereturninvoice] = useState("");
    const [subtotal,setsubtotal] = useState("");
    const [discount_rate,setdiscount_rate] = useState("");
    const [discountPrize,setdiscountPrize] = useState("");
    const [total,settotal] = useState("");
    
    const [person,setperson] = useState([]);
    const [store,setstore] = useState([]);
    const [items,setitems] = useState([]);

    const [row,setrow] = useState([{
        id: 1,
        goods:"",
        qty:"",
        rate:"",
        amount:""
    }]);

    function add(){
        setrow([
            ...row,{
                id:row.length,
                goods:"",
                qty:"",
                rate:"",
                amount:""
            }
        ])
    }

    function remove(id){
        setrow((pre)=>(
            pre.filter((_,i)=>(
                i != id
            ))
        ))
    }
    
    useEffect(()=>{
        async function FetchPerson(){
            const PersonAction = await dispatch(returnPerson());

            if(returnPerson.fulfilled.match(PersonAction)){
                const res = PersonAction.payload;

                setperson(res.output);
            }
        }
        FetchPerson();
    },[])

    async function FetchData(sale_id){
        const DataAction = await dispatch(PersonData({sale_id}));

        if(PersonData.fulfilled.match(DataAction)){
            const res = DataAction.payload;
            setstore(res.output);
        }     
    }


    function handleQtyField(index,field,newvalue){
        const update = row.map((val,i)=>{
            if (i === index) {
                const updatedItem = { 
                    ...val, 
                    [field]: newvalue 
                };
                
                // Calculate amount only if both values are valid numbers
                const qtyValue = field === 'qty' ? newvalue : val.qty;
                const rateValue = field === 'rate' ? newvalue : val.rate;
                
                const qty = parseFloat(qtyValue) || 0;
                const rate = parseFloat(rateValue) || 0;
                updatedItem.amount = (qty * rate).toFixed(2);
                
                return updatedItem;
            }
            return val;
        })

        const subtotal = update.reduce((sum, data) => {
            const amount = parseFloat(data.amount) || 0;
            return sum + amount;
        }, 0);

        const discount_Prize = subtotal * discount_rate / 100;
        const finaldiscount = subtotal - discount_Prize;
     
        setsubtotal(subtotal);
        setdiscountPrize(discount_Prize);
        settotal(finaldiscount);
        setrow(update);
    }

    async function InsertItems(){
        const ItemAction = await dispatch(InsertSaleReturn({customer,saleinvoiceno,salereturninvoice,row,subtotal,discount_rate,discountPrize,total}));

        if(InsertSaleReturn.fulfilled.match(ItemAction)){
            const res = ItemAction.payload;

            console.log(res);
        }
    }

    return(
        <div className="mt-2">
            <div className="bg-white rounded-lg shadow-xl p-3">
                <p className="text-[25px] font-bold">Create New Purchase Invoice</p>

                <div className="grid grid-cols-4 gap-4">
                    <div>
                        <label htmlFor="customer" className="block text-lg font-semibold">Select Customer</label>
                        <select name="customer" onChange={(e)=>{
                            const choice = e.target.options[e.target.selectedIndex];
                            const invoiceno = choice.getAttribute("data-invoiceno");
                            const sale_id = choice.getAttribute("data-sale_id");
                            const discount_rate = choice.getAttribute("data-discount_rate");
                            setdiscount_rate(discount_rate);
                            setcustomer(e.target.value);
                            setsaleinvoiceno(invoiceno);
                            FetchData(sale_id);
                        }} id="customer" className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="">Select Customer</option>
                            {
                                person.map((val)=>{
                                    return <option value={val.customer} data-sale_id={val.sale_id} data-discount_rate={val.discountrate} data-invoiceno={val.invoiceno}>{val.customer}</option>
                                })
                            }
                        </select>
                    </div>
                    <div>
                        <label htmlFor="SeriesNo" className="block text-lg font-semibold">Invoice No</label>
                        <input type="text" placeholder="Enter Series No" value={saleinvoiceno} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                    </div>
                    <div>
                        <label htmlFor="SeriesNo" className="block text-lg font-semibold">Sale Return Invoice No</label>
                        <input type="text" placeholder="Enter Series No" onChange={(e)=>setsalereturninvoice(e.target.value)} className="w-full mt-2 py-2 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" />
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
                                {/* <th className="px-3 py-2 border text-center">Gst (%)</th> */}
                                <th className="px-3 py-2 border text-center">Amount(₹)</th>
                                <th className="px-3 py-2 border text-center" onClick={add}>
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
                                                value={val.goods}
                                                onChange={(e)=>{
                                                    const selected = store.find(item => item.service === e.target.value);

                                                    setrow((pre)=>{
                                                        const updateRow = [...pre,row];
                                                        updateRow[i] = {
                                                            ...updateRow[i],
                                                            goods:e.target.value,
                                                            qty:selected?.qty,
                                                            rate:selected?.rate,
                                                            amount:selected?.amount,
                                                        }
                                                        return updateRow;
                                                    })
                                                }}
                                            >
                                                <option value="">Please select goods/service</option>
                                                {
                                                    store.map((val,i)=>{
                                                        return <option key={i} value={val.service} data-rate={val.rate} data-qty={val.qty} data-amount={val.amount}>{val.service}</option>
                                                    })
                                                }
                                            </select>
                                        </td>

                                        {/* QTY input */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" placeholder="Enter Qty" value={val.qty} onChange={(e)=>handleQtyField(i,'qty',e.target.value)} className="w-full py-1 px-2 border rounded-lg focus:ring-2 focus:ring-blue-500"  />
                                        </td>

                                        {/* rate (read-only) */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" readOnly value={val.rate} className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center" />
                                        </td>

                                        {/* amount field */}
                                        <td className="px-3 py-2 border text-center">
                                            <input type="text" readOnly value={val.amount} className="w-full py-1 px-2 border rounded-lg bg-gray-100 text-center" />  
                                        </td>

                                        <td className="px-3 py-2 border text-center" onClick={()=>remove(i)}>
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
                            <input type="text" value={discount_rate} placeholder="Enter DiscountRate(%)" className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700"/>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[20px] font-bold">Discount Prize</span>
                            <input type="text" value={discountPrize} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                            <span className="text-[20px] font-bold">Total</span>
                            <input type="text" value={total} className="w-60 h-10 px-3 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-300 bg-white text-gray-700" readOnly/>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-3">
                    <button className="deletebutton" style={{width:"100px",height:"40px"}}>Cancel</button>
                    <button className="editbtn" style={{width:"170px",height:"40px"}} onClick={InsertItems}>Create Invoice</button>
                </div>
            </div>
        </div>
    )
}

export default SaleReturn;
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { InsertAccount,ShowAccount } from '../slice';

const Account = () => {

    const dispatch = useDispatch();

    const [customer,setcustomer] = useState('');
    const [name,setname] = useState('');
    const [phone,setphone] = useState('');
    const [gstno,setgstno] = useState('');
    const [price,setprice] = useState('');
    const [type,settype] = useState('customer');
    const [storedata,setstoredata] = useState([]);

    const [user,setuser] = useState(()=>{
        const check = localStorage.getItem("apna_userdetail");
        return check ? JSON.parse(check) : [];
    })

    const id = user.id;

    useEffect(()=>{
        async function fetch(){
            try {
                const getdata = await dispatch(ShowAccount(id));
                
                if(ShowAccount.fulfilled.match(getdata)){
                    const res = getdata.payload;

                    if(res){
                        setstoredata(res.output);
                        console.log("fetch data");
                    }else{
                        console.log("didn't fetch data");
                        setstoredata([]);
                    }
                }

            } catch (error) {   
                console.log("error in get req of account table",error);
            }
        }
        fetch();
    },[])

    async function SubmitData() {
        try {
            const SubmitAction = await dispatch(InsertAccount({ customer, name, phone, gstno, price, type, id }));
    
            if (InsertAccount.fulfilled.match(SubmitAction)) {
                const res = SubmitAction.payload;
    
                if (res?.output) {
                    console.log("inserted", res.output);
    
                    // ✅ Append only the new record
                    setstoredata(pre => [...pre, res.output]);
                } else {
                    console.log("insert failed or no record returned");
                }
            }
        } catch (error) {
            console.log("error in insert", error);
        }
    }

    return(
       
        <div className="mt-6">
            <div className="grid grid-cols-[40%_60%] gap-6">
                {/* Left Form */}
                <div className="bg-white shadow-xl rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-gray-700 mb-4">Add Entry</h2>
                <div className="grid grid-cols-2 gap-4">
                    {/* Customer */}
                    <div>
                        <label htmlFor="customer" className="block text-sm font-medium text-gray-600">
                            Customer
                        </label>
                        <input
                            type="text"
                            id="customer"
                            value={customer}
                            onChange={(e) => setcustomer(e.target.value)}
                            placeholder="Enter Customer"
                            className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    {/* Product */}
                    <div>
                        <label htmlFor="product" className="block text-sm font-medium text-gray-600">
                            Product
                        </label>
                        <input
                            type="text"
                            id="product"
                            value={name}
                            onChange={(e) => setname(e.target.value)}
                            placeholder="Enter Product"
                            className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-600">
                            Phone
                        </label>
                        <input
                            type="text"
                            id="phone"
                            value={phone}
                            onChange={(e) => setphone(e.target.value)}
                            placeholder="Enter Phone"
                            className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    {/* GST No */}
                    <div>
                        <label htmlFor="gstno" className="block text-sm font-medium text-gray-600">
                            GST No
                        </label>
                        <input
                            type="text"
                            id="gstno"
                            value={gstno}
                            onChange={(e) => setgstno(e.target.value)}
                            placeholder="Enter GST No"
                            className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-600">
                            Price
                        </label>
                        <input
                            type="text"
                            id="price"
                            value={price}
                            onChange={(e) => setprice(e.target.value)}
                            placeholder="Enter Price"
                            className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    {/* Type */}
                    <div>
                        <label htmlFor="type" className="block text-sm font-medium text-gray-600">
                            Type
                        </label>
                        <select
                            id="type"
                            value={type}
                            onChange={(e) => settype(e.target.value)}
                            className="mt-1 w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                            <option value="">Select Customer</option>
                            <option value="customer">Customer</option>
                            <option value="vendor">Vendor</option>
                            <option value="all">All</option>
                        </select>
                    </div>

                    {/* Submit Button */}
                    <button className="editbtn" onClick={SubmitData} style={{width:"200px",height:"40px"}}>
                        Submit
                    </button>

                </div>
                </div>

                {/* Right Table */}
                <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
                    <table className="w-full text-center border-collapse">
                        <thead className="bg-blue-100 text-gray-700">
                            <tr>
                                <th className="p-2">
                                    <p>Id</p>
                                </th>
                                <th className="p-2">
                                    <p>Customer</p>
                                </th>
                                <th className="p-2">
                                    <p>Product</p>
                                </th>
                                <th className="p-2">
                                    <p>Phone</p>
                                </th>
                                <th className="p-2">
                                    <p>GST No</p>
                                </th>
                                <th className="p-2">
                                    <p>Price</p>
                                </th>
                                <th className="p-2">
                                    <p>Type</p>
                                </th>
                                <th className="p-2">
                                    <p>Edit</p>
                                </th>
                                <th className="p-2">
                                    <p>Delete</p>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {storedata.map((val, i) => (
                                <tr key={i} className="hover:bg-gray-50 border-b">
                                    <td className="p-2">
                                        <p>{i + 1}</p>
                                    </td>
                                    <td className="p-2">
                                        <p>{val.customer}</p>
                                    </td>
                                    <td className="p-2">
                                        <p>{val.name}</p>
                                    </td>
                                    <td className="p-2">
                                        <p>{val.phone}</p>
                                    </td>
                                    <td className="p-2">
                                        <p>{val.gstno}</p>
                                    </td>
                                    <td className="p-2">
                                        <p>{val.price}</p>
                                    </td>
                                    <td className="p-2">
                                        <p>{val.type}</p>
                                    </td>
                                    <td className="p-2">
                                        <button className="editbtn">
                                            <i className="fa-solid fa-pen"></i>
                                        </button>
                                    </td>
                                    <td className="p-2">
                                        <button className="deletebutton">
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )

}

export default Account;
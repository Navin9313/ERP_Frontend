
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { GstShowData,Adddata,ItemShow,ItemDelete } from '../slice';
import { useNavigate } from 'react-router-dom';

const Item = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const item = useSelector((state)=>state.task.Item);
    const Product = item?.output || [];

    const [name,setname] = useState('');
    const [sku,setsku] = useState('');
    const [file,setfile] = useState(null);
    const [saleprice,setsaleprice] = useState('');
    const [purchaseprice,setpurchaseprice] = useState('');
    const [description,setdescription] = useState('');
    const [gst,setgst] = useState('');

    const onlyText = /^[A-Za-z ]+$/;
    const onlyNumber = /^[0-9]+(\.[0-9]{1,2})?$/;


    const [showgst,setshowgst] = useState([]);
    const [store,setstore] = useState([]);

    const [user,setuser] = useState(()=>{
        const check = localStorage.getItem("apna_userdetail");
        return check ? JSON.parse(check) : null;
    })

    const id = user.id;
    
    useEffect(()=>{
        async function GetGst(){
            const getgstdata = await dispatch(GstShowData(id));

            if(GstShowData.fulfilled.match(getgstdata)){
                const res = getgstdata.payload;
                
                if(res){
                    setshowgst(res.output);
                }else{
                    setshowgst([]);
                }
            }
        }

        GetGst();
    },[])

    useEffect(()=>{
        async function fetch2(){
            const ShowData = await dispatch(ItemShow({id}));

            if(ItemShow.fulfilled.match(ShowData)){
                const res = ShowData.payload;
                console.log(res.output);
                if(res){
                    console.log("data show");
                    setstore(res.output);
                }else{
                    console.log("data not show");
                    setstore([]);
                }
            }
        }

        fetch2();
    },[])

    async function InsertData(){
        if (
            !name.trim() ||
            !sku.trim() ||
            !file ||
            !saleprice.trim() ||
            !purchaseprice.trim() ||
            !description.trim() ||
            !gst
        ) {
            return alert("All fields are required");
        }


        // ---------- SALE PRICE VALIDATION ----------
        if (!onlyNumber.test(saleprice)) {
            return alert("Sale price should contain only numbers");
        }

        // ---------- PURCHASE PRICE VALIDATION ----------
        if (!onlyNumber.test(purchaseprice)) {
            return alert("Purchase price should contain only numbers");
        }


       const AddItem = await dispatch(Adddata({
            name,sku,file,saleprice,purchaseprice,description,gst,id
       }));

       if(Adddata.fulfilled.match(AddItem)){
            const res = AddItem.payload;
            console.log(res);
            if(res){
                console.log("insert");
                setname('');
                setsku('');
                setfile(null);
                setsaleprice('');
                setpurchaseprice('');
                setdescription('');
                setgst('');
                setstore(pre=>[...pre,res]);
            }else{
                console.log("not insert");
            }
       }
    }

    const handleDelete = async(id) => {
        const DeleteAction = await dispatch(ItemDelete(id));

        if(ItemDelete.fulfilled.match(DeleteAction)){
            const res = DeleteAction.payload;

            alert("Item Delete");
            setstore((pre)=>(
                pre.filter((pre)=>pre.id !== id)
            ))
        }
    }

    const UpdateData = (id) => {
        navigate(`/updateItem/${id}`);
    }

    return(
        <div>
            <div className="grid grid-cols-[40%_60%] mt-4 gap-4">
                <div className="bg-white shadow-xl rounded-2xl p-6">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Add Item</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Name</label>
                            <input type="text" onChange={(e)=>setname(e.target.value)} value={name} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter Name"/>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">SKU</label>
                            <input type="text" onChange={(e)=>setsku(e.target.value)} value={sku} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter SKU"/>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Upload Image</label>
                            <input 
                                type="file" 
                                id="image"
                                onChange={(e)=>setfile(e.target.files[0])}
                                className="
                                    w-full 
                                    text-sm text-gray-600 
                                    file:mr-4 file:py-2 file:px-4 
                                    file:rounded-lg file:border-0 
                                    file:text-sm file:font-semibold 
                                    file:bg-blue-50 file:text-blue-600 
                                    hover:file:bg-blue-100 
                                    cursor-pointer
                                    border rounded-lg px-2 py-2
                                    focus:ring-2 focus:ring-blue-500 outline-none
                                " 
                                />
                            </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Sale-Price</label>
                            <input type="text" onChange={(e)=>setsaleprice(e.target.value)} value={saleprice} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter Sale-Price"/>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Purchase-Prize</label>
                            <input type="text" onChange={(e)=>setpurchaseprice(e.target.value)} value={purchaseprice} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter Purchase-Prize"/>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Description</label>
                            <input type="text" onChange={(e)=>setdescription(e.target.value)} value={description} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter Description"/>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Gst(%)</label>
                            <select className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" name="gst" id="gst" onChange={(e)=>setgst(e.target.value)} value={gst}>
                                <option value="">Select Gst(%)</option>
                                {
                                    showgst.map((val)=>(
                                        <option value={val.gstper}>{val.gstper}</option>
                                    ))
                                }
                            </select>
                        </div>
                    </div>
                    <div className="mt-3">
                        <button className="editbtn" style={{width:"200px",height:"40px"}} onClick={InsertData}>
                            Submit
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-x-auto border border-gray-200">   
                    <table className="min-w-full text-lg text-center">
                        <thead>
                            <tr className="bg-blue-100 text-gray-700">
                                <th className="py-2 px-3">Id</th>
                                <th className="py-2 px-3">Product</th>
                                <th className="py-2 px-3">Image</th>
                                <th className="py-2 px-3">SKU</th>
                                <th className="py-2 px-3">Description</th>
                                <th className="py-2 px-3">Edit</th>
                                <th className="py-2 px-3">Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                Product.map((val,i)=>{
                                    return <tr>
                                        <td className="py-2 px-3">{ i + 1 }</td>
                                        <td className="py-2 px-3">{val.name}</td>
                                        <td className="py-2 px-3">
                                            <img src={`http://localhost:5000/uploads/${val.image}`} alt={val.name} className="rounded-md w-[60px] h-[50px] items-center"/>
                                        </td>
                                        <td className="py-2 px-3">{val.sku}</td>
                                        <td className="py-2 px-3">{val.description}</td>
                                        <td className="py-2 px-3">
                                            <button className="editbtn" onClick={()=>UpdateData(val.id)}>
                                                <i className="fa-solid fa-pen"></i>
                                            </button>
                                        </td>
                                        <td className="py-2 px-3">
                                            <button className="deletebutton" onClick={()=>handleDelete(val.id)}>
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                })
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Item;
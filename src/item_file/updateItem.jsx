import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { ShowItem,ItemUpdate } from "../slice";
import { useParams,useNavigate } from 'react-router-dom';
  
const UpdateItem = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const id = useParams();

    const [name,setname] = useState("");
    const [sku,setsku] = useState("");
    const [image,setimage] = useState("");
    const [saleprice,setsaleprice] = useState("");
    const [purchaseprice,setpurchaseprice] = useState("");
    const [description,setdescription] = useState("");

    const [newImage,setnewImage] = useState(null);
    const [preview,setpreview] = useState("");

    const FetchUpdate = async() => {
        const FetchAction = await dispatch(ShowItem(id));

        if(ShowItem.fulfilled.match(FetchAction)){
            const res = FetchAction.payload;
            console.log(res.output.map((val)=>(
                console.log(val),
                setname(val.name),
                setsku(val.sku),
                setimage(val.image),
                setsaleprice(val.sale_price),
                setpurchaseprice(val.purchase_price),
                setdescription(val.description)
            )));
        }
    }

    useEffect(()=>{
        FetchUpdate();
    },[]);

    const handleFile = (e) => {
        const file = e.target.files[0];

        if(file){
            setnewImage(file);
            setpreview(URL.createObjectURL(file));
        }
    }

    const handleUpdate = async() => {
        const formData = new FormData();

        formData.append("id",id.id);
        formData.append("name",name);
        formData.append("sku",sku);
        formData.append("sale_price",saleprice);
        formData.append("purchase_price",purchaseprice);
        formData.append("description",description);

        if(newImage){
            formData.append("image",newImage)
        }

        await dispatch(ItemUpdate(formData));

        navigate("/item");
    }

    return(
        <div>
            <div className="bg-white shadow-xl rounded-2xl p-6">
                    <h2 className="text-lg font-semibold text-gray-700 mb-4">Add Item</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Name</label>
                            <input type="text" value={name} onChange={(e)=>setname(e.target.value)} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" id="name" placeholder="Enter Name"/>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">SKU</label>
                            <input type="text" value={sku} onChange={(e)=>setsku(e.target.value)} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" id="sku" placeholder="Enter SKU"/>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Upload Image</label>
                            <input 
                                type="file" 
                                id="image"
                                onChange={handleFile}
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
                            {
                                preview ? (
                                    <div className="mt-2">
                                        <img src={preview} alt="new-Image" className="rounded-sm w-48 h-28 object-cover" />
                                    </div>
                                ) : (
                                    <div className="mt-2">
                                        <img src={`http://localhost:5000/${image}`} alt="Update-Image" className="rounded-sm w-48 h-28 object-cover" />
                                    </div>
                                )
                            }
                            </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Sale-Price</label>
                            <input type="text" value={saleprice} onChange={(e)=>setsaleprice(e.target.value)} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" id="sale_price" placeholder="Enter Sale-Price"/>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Purchase-Prize</label>
                            <input type="text" value={purchaseprice} onChange={(e)=>setpurchaseprice(e.target.value)} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" id="purchase_price" placeholder="Enter Purchase-Prize"/>
                        </div>
                        <div>
                            <label htmlFor="name" className="block text-[20px] text-gray-700">Description</label>
                            <input type="text" value={description} onChange={(e)=>setdescription(e.target.value)} className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" id="description" placeholder="Enter Description"/>
                        </div>
                    </div>
                    <div className="mt-3">
                        <button className="editbtn" style={{width:"200px",height:"40px"}} onClick={handleUpdate}>
                            Update Item
                        </button>
                    </div>
                </div>
        </div>
    )
}

export default UpdateItem;
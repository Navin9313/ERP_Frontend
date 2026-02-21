import React, { useEffect, useState } from "react";
import { useDispatch } from 'react-redux';
import { InsertGstPer,GstShowData,DeleteGstRecord,UpdateGstRecord } from '../slice';

const Gst = () => {

    const dispatch = useDispatch();

    const [gstname,setgstname] = useState('');
    const [gstper,setgstper] = useState('');
    const [index,setindex] = useState(null);
    const [showdata,setshowdata] = useState([]);

    const [user,setuser] = useState(()=>{
        const check = localStorage.getItem('apna_userdetail');
        return check ? JSON.parse(check) : null;
    });

    const id = user.id;

    useEffect(()=>{
        async function fetch(){
            const ShowGst = await dispatch(GstShowData(id));

            if(GstShowData.fulfilled.match(ShowGst)){
                const res = ShowGst.payload;
                console.log(res.output);
                if(res){
                    console.log("data display");
                    setshowdata(res.output);
                }else{
                    console.log("data not display");
                    setshowdata([]);
                }
            }
        }
        fetch();
    },[id])

    async function AddGst(){
        const GstAction = await dispatch(InsertGstPer({gstname,gstper,id}));

        if(InsertGstPer.fulfilled.match(GstAction)){
            const res = GstAction.payload;

            if(res){
                console.log("gst per insert");
                setgstname('');
                setgstper('');

                const showGst = await dispatch(GstShowData(id));
                if(GstShowData.fulfilled.match(showGst)){
                    setshowdata(showGst.payload.output);
                }
            }else{
                console.log("gst per not insert");
            }
        }

        // setshowdata((pre)=>[
        //     ...pre,
        //     {
        //         gstname:gstname,
        //         gstper:gstper
        //     }
        // ])
    }

    const DeleteRecord = async(gstper) => {
        const res = await dispatch(DeleteGstRecord(gstper));

        if(DeleteGstRecord.fulfilled.match(res)){
            console.log("Data Delete");
            setshowdata((pre)=>
                pre.filter((item)=>item.gstper !== gstper)
            );
        }
    }

    const Edit = (gstname,gstper,id) => {
        setgstname(gstname);
        setgstper(gstper);

        setindex(id);
    }

    const UpdateData = async() => {

        const UpdateAction = await dispatch(UpdateGstRecord({gstname,gstper,id:index}));

        if(UpdateGstRecord.fulfilled.match(UpdateAction)){
            console.log("Data Update");
            setgstname("");
            setgstper("");
            setindex("");
            setshowdata(pre => 
                pre.map(item => 
                    item.id === index ? 
                    { ...item,gstname,gstper } : item    
                )
            );
        }
    }

    return(
        <div>
            <div className="grid grid-cols-[40%_60%] gap-[15px] mt-3">
                <div className="card shadow-lg w-full card-height">
                    <div className="card-body">
                        <div className="grid grid-cols-1">
                            <div>
                                <label htmlFor="gst_name">Gst Name : </label>
                                <input type="text" value={gstname} onChange={(e)=>setgstname(e.target.value)} id="gst_name" name="gst_name" placeholder="Enter Gst Name" className="form-control mt-1"/>
                            </div>
                            <div className="mt-3">
                                <label htmlFor="gst_per">Gst Per : </label>
                                <input type="text" id="gst_per" value={gstper} onChange={(e)=>setgstper(e.target.value)} name="gst_per" placeholder="Enter Gst Name" className="form-control mt-1"/>
                            </div>
                            <div className="mt-3">
                                {
                                    index !== null ? (
                                        <button className="btnsubmit" onClick={UpdateData}>Edit GST</button>
                                    ) : (
                                        <button className="btnsubmit" onClick={AddGst}>Submit</button>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card shadow-lg w-full h-auto">
                    <div className="card-body">
                        <div className="overflow-x-auto rounded-xl  border border-gray-200">
                            <table className="min-w-full text-sm text-center">
                                <thead>
                                    <tr className="bg-blue-100 text-gray-700">
                                        <th className="py-2 px-3">
                                            <p>Id</p>
                                        </th>
                                        <th className="py-2 px-3">
                                            <p>Gst Name</p>
                                        </th>
                                        <th className="py-2 px-3">
                                            <p>Gst Per</p>
                                        </th>
                                        <th className="py-2 px-3">
                                            <p>Edit</p>
                                        </th>
                                        <th className="py-2 px-3">
                                            <p>Delete</p>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {showdata.map((val, i) => (
                                        <tr
                                        key={i}
                                        className="hover:bg-gray-50 border-b border-gray-200"
                                        >
                                        <td className="py-2 px-4">
                                            <p>{i + 1}</p>
                                        </td>
                                        <td className="py-2 px-4">
                                            <p>{val.gstname}</p>
                                        </td>
                                        <td className="py-2 px-4">
                                            <p>{val.gstper}</p>
                                        </td>
                                        <td className="py-2 px-4">
                                            <button className="editbtn" onClick={()=>Edit(val.gstname,val.gstper,val.id)}>
                                                <i className="fa-solid fa-pen"></i>
                                            </button>
                                        </td>
                                        <td className="py-2 px-4">
                                            <button className="deletebutton" onClick={()=>DeleteRecord(val.gstper)}>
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
            </div>
        </div>
    )
}

export default Gst;
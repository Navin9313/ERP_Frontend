import React, { useEffect, useState } from "react";
import { GstShowData,ShowAccount } from '../slice';
import { useDispatch,useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import axios from "axios";

const FetchGst = async(id) => {
    const res = await axios.get(`http://localhost:5000/GstPerTable/gstdata/user/${id}`);
    return res.data;
}

const ShowData = () => {

    const dispatch = useDispatch();
    const [delayLoading, setDelayLoading] = useState(true);
    const { account, isloading, iserror } = useSelector(
        (state) => state.task
    );

    const [user,setuser] = useState(()=>{
        const check = localStorage.getItem("apna_userdetail");
        return check ? JSON.parse(check) : null;
    });

    const id = user.id;
    
    // const { data, isLoading, error } = useQuery({
    //     queryKey:["gst",id],
    //     queryFn:() => FetchGst(id)
    // });
    // if (isLoading) return <p>Loading...</p>;
    // if (error) return <p>Something Went Wrong...</p>; 

    useEffect(() => {
        if (!id) return;
        
        setDelayLoading(true);
        const timer = setTimeout(() => {
          dispatch(ShowAccount(id)).then(()=>{
            setDelayLoading(false);
          });
        }, 5000); // ⏳ 5 sec delay
    
        return () => clearTimeout(timer);
    }, [id, dispatch]);

    
    if ( delayLoading || isloading) {
        return (
            <div>
                <div className="skeleton"></div>
                <div className="skeleton"></div>
                <div className="skeleton"></div>
            </div>
        );
    }
    
    if (iserror) {
        return <p style={{ color: "red" }}>Something went wrong</p>;
    }

    
    return(
        <div>
            {
                account.map((val)=>(
                    <div className="flex gap-5">
                        <p>{val.id}</p>
                        <p>{val.customer}</p>
                        <p>{val.phone}</p>
                        <p>{val.name}</p>
                        <p>{val.price}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default ShowData;

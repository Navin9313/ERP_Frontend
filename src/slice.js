import { createAsyncThunk,createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import api from './api';
import Three from './three';

export const GetUser = createAsyncThunk('GetUser',async({email,password})=>{
    const res = await api.post("/login/",{
        email,
        password
    });

    if(res.data.status === true){
        return res.data;
    }else{  
        throw new Error("Error in Login");
    }
})

// Account Table API Here...
export const InsertAccount = createAsyncThunk('InsertAccount',async({customer,name,phone,gstno,price,type,id})=>{
    // console.log(customer,name,phone,gstno,price,type,id);
    const res = await api.post("/masteraccount/insert",{
        customer,
        name,
        phone,
        gstno,
        price,
        type,
        id
    });
    console.log(res);
    if(res.data.status === true){
        return res.data;
    }else{
        throw new Error("Error in add bill");
    }
})

// export const ShowAccount = createAsyncThunk('ShowAccount',async(id)=>{
  
//     const res = await axios.get(`http://localhost:5000/masteraccount/${id}`);

//     if(res.data.status === true){
//         return res.data;
//     }else{
//         throw new Error("error in display data");
//     }

// })

export const ShowAccount = createAsyncThunk('ShowAccount',async(id)=>{
  
    const res = await api.get(`/masteraccount/${id}`);

    if(res.data.status === true){
        return res.data;
    }else{
        throw new Error("error in display data");
    }

})


// GstPerTable APT here...

export const InsertGstPer = createAsyncThunk('InsertGstPer',async({gstname,gstper,id})=>{
    const res = await api.post("/GstPerTable/insert",{
        gstname,
        gstper,
        id
    });

    if(res){
        return res.data;
    }else{
        throw new Error("error in gst table");
    }
})

export const GstShowData = createAsyncThunk('GstShowData',async(id)=>{
    const res = await api.get(`/GstPerTable/gstdata/user/${id}`);

    if(res){
        return res.data;
    }else{
        throw new Error("something error in show gst per");
    }
})


// Item api here...

export const Adddata = createAsyncThunk('Adddata',async({name,sku,file,saleprice,purchaseprice,description,gst,id})=>{

    try {

        const formData = new FormData();
        formData.append("name", name);
        formData.append("sku", sku);
        formData.append("sale_price", saleprice);       // 👈 changed to match schema
        formData.append("purchase_price", purchaseprice); // 👈 changed
        formData.append("description", description);
        formData.append("gst", gst);
        formData.append("user_id", id);
        if (file) {
          formData.append("image", file);  // 👈 must match multer .single("image")
        }
        
        const res = await api.post("/item/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        console.log(res.data);
    
        if(res){
            return res.data.output;
        }else{
            throw new Error("something error in item insert");
        }
    } catch (error) {
        throw new Error(error.response?.data?.message || "Something went wrong");
    }
})

export const ItemShow = createAsyncThunk('ItemShow',async({id})=>{
    const res = await api.get(`/item/itemget/${id}`);

    if(res){
        return res.data;
    }else{
        throw new Error("something error in show item");
    }
})

export const ShowCustomer = createAsyncThunk('ShowCustomer',async({id})=>{
    const res = await api.get(`/masteraccount/customerdetail/${id}`);

    if(res){
        return res.data;
    }else{
        throw new Error("something error in found customer");
    }

})

export const ShowItem = createAsyncThunk('ShowItem',async({id})=>{
    const res = await api.get(`/item/itemdetail/${id}`);

    if(res){
        return res.data;
    }else{
        throw new Error("something error in item customer");
    }
})


// sale bill invoice create

export const CreateInvoice = createAsyncThunk('CreateInvoice',async({customername,count,date,rows,subtotal,DiscountPer,discountprize,GstPer,gstprize,total,id})=>{
    const res = await api.post("/salebill/invoice/insert",{
        customer:customername,
        invoiceno:count,
        date:date,
        rows:rows,
        subtotal:subtotal,
        discountrate:DiscountPer,
        discountprize:discountprize,
        gstrate:GstPer,
        gstprize:gstprize,
        total:total,
        user_id:id
    });
    console.log(res);
    if(res){    
        return res.data;
    }else{
        throw new Error("something error in create sale invoice");
    }
})

export const UpdateInvoice = createAsyncThunk('UpdateInvoice',async({customer, invoiceno, date, rows, subtotal, discountrate, discountprize, gstrate, gstprize, total, id})=>{
    const res = await api.put("/salebill/invoice/update",{
        customer:customer,
        invoiceno:invoiceno,
        date:date,
        rows:rows,
        subtotal:subtotal,
        discountrate:discountrate,
        discountprize:discountprize,
        gstrate:gstrate,
        gstprize:gstprize,
        total:total,
        user_id:id
    });

    if(res){
        return res.data;
    }else{
        throw new Error("something error in update invoice");
    }
})

export const Invoice_Sale_List = createAsyncThunk('Invoice_Sale_List',async({id})=>{
    const res = await api.get(`/salebill/invoicedetail/${id}`);

    if(res){
        return res.data;
    }else{
        throw new Error("error in display saleinvoice");
    }
})

// get data for update
export const InvoiceEditGet = createAsyncThunk('InvoiceEditGet',async({invoiceno})=>{
    const res = await api.get(`/salebill/editinvoice/${invoiceno}`);

    if(res){
        return res.data;
    }else{
        throw new Error("error in get invoice for edit");
    }
})


// purchase bill start here...
export const VendorFind = createAsyncThunk('VendorFind',async({id})=>{
    const res = await api.get(`/masteraccount/vendordetail/${id}`);

    if(res){
        return res.data;
    }else{
        throw new Error("error in get vendor detail");
    }
})

export const InsertPurchase = createAsyncThunk('InsertPurchase',async({name,count,date,row,subtotal,discountrate,discountprize,gstrate,gstprize,total,id})=>{
    const res = await api.post("/purchasebill/insert",{
        name,
        count,
        date,
        row,
        subtotal,
        discountrate,
        discountprize,
        gstrate,
        gstprize,
        total,
        id
    });

    if(res){
        return res.data;
    }else{
        throw new Error("error in purchase insert");
    }
})

export const DisplayPurchaseBillList = createAsyncThunk('DisplayPurchaseBillList',async()=>{
    const res = await api.get("/purchasebill/purchasedisplay");

    if(res){
        return res.data;
    }else{
        throw new Error("error in purchase list");
    }
})

export const GetPurchaseInvoice = createAsyncThunk('GetPurchaseInvoice',async({invoiceno})=>{
    const res = await api.get(`/purchasebill/oneinvoice/${invoiceno}`);

    if(res){
        return res.data;
    }else{
        throw new Error("error in purchase edit list");
    }
})


export const PurchaseUpdateAPI = createAsyncThunk(
    'PurchaseUpdateAPI',
    async ({ customer, date, rows, subtotal, discountrate, discountprize, gstrate, gstprize, total, invoiceno }) => {
      const res = await api.put(`/purchasebill/update`, {
        customer,
        date,
        rows,
        subtotal,
        discountrate,
        discountprize,
        gstrate,
        gstprize,
        total,
        invoiceno,
      });
  
      if (res) {
        return res.data.output; // ✅ return updated invoice directly
      } else {
        throw new Error("Error in purchase update");
      }
    }
);

export const DeleteRows = createAsyncThunk('DeleteRows',async({id})=>{
    const res = await api.delete(`/purchasebill/delete`,{
        data:{id}
    });

    if(res){
        return res.data;
    }else{
        throw new Error("row delete error");
    }
});


export const returnPerson = createAsyncThunk('returnPerson',async()=>{
    const res = await api.get(`/salebill/salereturn/getperson`);

    if(res){
        return res.data;
    }else{
        throw new Error("return person errr");
    }
})

export const PersonData = createAsyncThunk('PersonData',async({sale_id})=>{
    try {
        const res = await api.get(`/salebill/salereturn/getitem`,{
            params: { sale_id }
        });
        return res.data;
    } catch (error) {
        throw new Error("error in data person");
    }
})

export const InsertSaleReturn = createAsyncThunk(
    'InsertSaleReturn',
    async ({ customer, saleinvoiceno, salereturninvoice, row, subtotal, discount_rate, discountPrize, total }, { rejectWithValue }) => {
        try {
            const res = await api.post(`/salebill/salereturn/insert`, {
                customer,
                saleinvoiceno,
                salereturninvoice,
                row,
                subtotal,
                discount_rate,
                discountPrize,
                total
            });
            return res.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

export const SaleReturnListPagination = createAsyncThunk('SaleReturnListPagination',async({page,limit,search}) => {
    try {
        const res = await api.get(`/salebill/salereturn/all`,{
            params:{page,limit,search}
        });
        return res.data;
    } catch (error) {
        throw new Error("error in pagination");
    }
})

export const DownloadExcel = createAsyncThunk('DownloadExcel',async() => {
    try {
        const res = await api.get(`/purchasebill/exceldownload`,{
            responseType: "blob"
        });
        return res.data;
    } catch (error) {
        throw new Error("error in download excel");
    }
})


export const DeleteGstRecord = createAsyncThunk('DeleteGstRecord',async(gstper) => {
    try {
        const res = await api.delete(`/GstPerTable/gstdata/delete`,{
            data:{
                gstper
            }
        });
        return res.data;
    } catch (error) {
        throw new Error("error in gst record delete");
    }
})

export const UpdateGstRecord = createAsyncThunk('UpdateGstRecord',async({gstname,gstper,id}) => {
    try {
        const res = await api.put(`/GstPerTable/gst/update`,{
            gstname,
            gstper,
            id
        });
        return res.data;
    } catch (error) {
        throw new Error("error in gst update record");
    }
})


export const ItemUpdate = createAsyncThunk('ItemUpdate',async(formData,{ rejectWithValue })=>{
    try {
        const res = await api.put(`/item/ItemUpdate`, formData,{
            headers:{
                "Content-Type":"multipart/form-data",
            }
        })
        return res.data;
    } catch (error) {
        return rejectWithValue(error.response?.data || "Update Failed");
    }
})

export const ItemDelete = createAsyncThunk('ItemDelete',async(id,{rejectWithValue}) => {
    try {
        const res = await api.delete(`/item/ItemDelete`,{
            data: { id }
        })
        return res;
    } catch (error) {
        return rejectWithValue(error.response?.data || "Delete Item Failed");
    }
})

export const AIAsk = createAsyncThunk('AIAsk', async( userQuery ) => {
    try {
        const res = await api.post('/ai/askai', {
            userQuery
        });
        return res.data;
    } catch (error) {
        console.log("slice", error);
    }
}) 


const AppSlice = createSlice({
    name:"ApnaERP",
    initialState:{
        token: localStorage.getItem("apna_token") || null ,
        isLoggedIn: !!localStorage.getItem("apna_token"),
        isloading: false,
        iserror: false,
        LoginUser: [],
        account: [],
        GstTable: [],
        Item: [],
        SaleInvoice: [],
        purchaseInvoice: [],
        ai: []
    },
    reducers:{
        loginSuccess:(state,action)=>{
            state.token = action.payload;
            state.isLoggedIn = true;
            localStorage.setItem("apna_token",action.payload);
        },
        logout:(state)=>{
            state.token = null;
            state.isLoggedIn = false;
            state.LoginUser = [];
            localStorage.clear();
        }
    },
    extraReducers:(builder)=>{

        builder.addCase(AIAsk.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(AIAsk.fulfilled,(state,action)=>{
            state.isloading = false;

            if(!Array.isArray(state.ai)){
                state.ai = [];
            }

            state.ai.push(action.payload);
        });
        builder.addCase(AIAsk.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })


        builder.addCase(ItemDelete.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(ItemDelete.fulfilled,(state,action)=>{
            if(!Array.isArray(state.Item)){
                state.Item = [];
            }

            const deleteId = action.payload.id;

            state.Item = state.Item.filter(
                (row) => row.id !== deleteId
            );
            state.isloading = false;
        });
        builder.addCase(ItemDelete.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })


        builder.addCase(ItemUpdate.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(ItemUpdate.fulfilled,(state,action)=>{
            if(!Array.isArray(state.Item)){
                state.Item = [];
            }
            const Update = action.payload;

            const index = state.Item.findIndex(
                (val) => val.id == Update.id
            )

            if(index !== -1){
                state.Item[index] = {
                    ...state.Item[index],
                    ...Update
                }
            }else{
                state.Item.push(Update);
            }
            state.isloading = false;
        });
        builder.addCase(ItemUpdate.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        });


        builder.addCase(ShowItem.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(ShowItem.fulfilled,(state,action)=>{
            state.Item = action.payload;
            state.isloading = false;
        });
        builder.addCase(ShowItem.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })

        builder.addCase(UpdateGstRecord.pending, (state) => {
            state.isloading = true;
        });
        builder.addCase(UpdateGstRecord.fulfilled, (state, action) => {
            const updategstper = action.payload; // ✅ this has invoiceno + rows
          
            if (!Array.isArray(state.GstTable)) {
              state.GstTable = [];
            }
          
            const index = state.GstTable.findIndex(
              (val) => val.id === updategstper.id
            );
          
            if (index !== -1) {
            //   state.GstTable[index] = updategstper;
                state.GstTable[index] = {
                    ...state.GstTable[index],
                    ...updategstper
                }
            } else {
              state.GstTable.push(updategstper);
            }
          
            state.isloading = false;
        });
          
        builder.addCase(UpdateGstRecord.rejected, (state, action) => {
            state.iserror = true;
            state.isloading = false;
            console.log("err", action);
        });

        builder.addCase(DeleteGstRecord.pending,(state)=>{
            state.isloading = true;
        })
        builder.addCase(DeleteGstRecord.fulfilled,(state,action)=>{
            if(!Array.isArray(state.GstTable)){
                state.GstTable = [];
            }
            const deleteGstPer = action.payload.gstper;

            state.GstTable = state.GstTable.filter(
                (row) => row.gstper !== deleteGstPer
            );
        })
        builder.addCase(DeleteGstRecord.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })


        builder.addCase(DownloadExcel.pending,(state)=>{
            state.isloading = true;
        })
        builder.addCase(DownloadExcel.fulfilled,(state,action)=>{
            if(!Array.isArray(state.purchaseInvoice)){
                state.purchaseInvoice = []
            };

            state.purchaseInvoice = action.payload;
        });
        builder.addCase(DownloadExcel.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })


        builder.addCase(SaleReturnListPagination.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(SaleReturnListPagination.fulfilled,(state,action)=>{
            if(!Array.isArray(state.SaleInvoice)){
                state.SaleInvoice = []
            }
            state.SaleInvoice = action.payload;
        });
        builder.addCase(SaleReturnListPagination.rejected,(state,action)=>{
            state.iserror = true;            
            console.log("err",action);
        });

        builder.addCase(InsertSaleReturn.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(InsertSaleReturn.fulfilled,(state,action)=>{
            if(!Array.isArray(state.SaleInvoice)){
                state.SaleInvoice = [];
            }
            state.SaleInvoice.push(action.payload);
        });
        builder.addCase(InsertSaleReturn.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })


        builder.addCase(PersonData.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(PersonData.fulfilled,(state,action)=>{
            if(!Array.isArray(state.SaleInvoice)){
                state.SaleInvoice = [];
            }
            state.SaleInvoice = action.payload;
        });
        builder.addCase(PersonData.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        });

        builder.addCase(returnPerson.pending,(state)=>{
            state.isloading = true;
        });

        
        builder.addCase(returnPerson.fulfilled,(state,action)=>{
            if(!Array.isArray(state.SaleInvoice)){
                state.SaleInvoice = [];
            }
            state.SaleInvoice = action.payload;
        });
        builder.addCase(returnPerson.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })


        builder.addCase(DeleteRows.pending,(state)=>{
            state.isloading = true;
        })
        builder.addCase(DeleteRows.fulfilled, (state, action) => {
            const deletedId = action.payload.id;
          
            // if it's a single invoice object
            if (state.purchaseInvoice?.rows) {
              state.purchaseInvoice.rows = state.purchaseInvoice.rows.filter(
                (row) => row.id !== deletedId
              );
            }
          });
        builder.addCase(DeleteRows.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })


        builder.addCase(PurchaseUpdateAPI.pending, (state) => {
            state.isloading = true;
        });
        builder.addCase(PurchaseUpdateAPI.fulfilled, (state, action) => {
            const updatedInvoice = action.payload; // ✅ this has invoiceno + rows
          
            if (!Array.isArray(state.purchaseInvoice)) {
              state.purchaseInvoice = [];
            }
          
            const index = state.purchaseInvoice.findIndex(
              (val) => val.invoiceno === updatedInvoice.invoiceno
            );
          
            if (index !== -1) {
              state.purchaseInvoice[index] = updatedInvoice;
            } else {
              state.purchaseInvoice.push(updatedInvoice);
            }
          
            state.isloading = false;
        });
          
        builder.addCase(PurchaseUpdateAPI.rejected, (state, action) => {
            state.iserror = true;
            state.isloading = false;
            console.log("err", action);
        });


        builder.addCase(GetPurchaseInvoice.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(GetPurchaseInvoice.fulfilled,(state,action)=>{
            state.purchaseInvoice = action.payload;
        });
        builder.addCase(GetPurchaseInvoice.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        });

        builder.addCase(DisplayPurchaseBillList.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(DisplayPurchaseBillList.fulfilled,(state,action)=>{
            state.purchaseInvoice = action.payload;
        });
        builder.addCase(DisplayPurchaseBillList.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        });

        builder.addCase(InsertPurchase.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(InsertPurchase.fulfilled,(state,action)=>{
            state.purchaseInvoice.push(action.payload);
        });
        builder.addCase(InsertPurchase.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        });


        builder.addCase(VendorFind.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(VendorFind.fulfilled,(state,action)=>{
            state.account = action.payload;
        });
        builder.addCase(VendorFind.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        });


        builder.addCase(UpdateInvoice.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(UpdateInvoice.fulfilled, (state, action) => {
            const updatedInvoice = action.payload;
          
            if (!Array.isArray(state.SaleInvoice)) {
              state.SaleInvoice = [];
            }
          
            const index = state.SaleInvoice.findIndex(
              (val) => val.invoiceno === updatedInvoice.invoiceno
            );
          
            if (index !== -1) {
              state.SaleInvoice[index] = updatedInvoice;
            } else {
              // if not found, push it
              state.SaleInvoice.push(updatedInvoice);
            }
          });
        builder.addCase(UpdateInvoice.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        }); 

        builder.addCase(InvoiceEditGet.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(InvoiceEditGet.fulfilled,(state,action)=>{
            state.SaleInvoice = action.payload;
        });
        builder.addCase(InvoiceEditGet.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        });  

        builder.addCase(Invoice_Sale_List.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(Invoice_Sale_List.fulfilled,(state,action)=>{
            state.SaleInvoice = action.payload;
        });
        builder.addCase(Invoice_Sale_List.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        });   

        builder.addCase(CreateInvoice.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(CreateInvoice.fulfilled,(state,action)=>{
            state.SaleInvoice.push(action.payload);
        });
        builder.addCase(CreateInvoice.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        });   

        builder.addCase(ShowCustomer.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(ShowCustomer.fulfilled,(state,action)=>{
            state.Item = action.payload;
        });
        builder.addCase(ShowCustomer.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })

        builder.addCase(ItemShow.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(ItemShow.fulfilled,(state,action)=>{
            state.Item = action.payload;
        });
        builder.addCase(ItemShow.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })

        builder.addCase(Adddata.pending,(state)=>{
            state.isloading = true;
        });
        // builder.addCase(Adddata.fulfilled,(state,action)=>{
        //     console.log("hyy item added:", action.payload);
        //     state.Item.push(action.payload);
        // });
        builder.addCase(Adddata.fulfilled, (state, action) => {
            console.log("👉 Current state.Item:", state.Item);
            console.log("👉 Payload:", action.payload);
          
            if (Array.isArray(state.Item)) {
              state.Item.push(action.payload);
            } else {
              console.warn("⚠️ state.Item is not an array, resetting it");
              state.Item = [action.payload];  // reset to array
            }
          });
          
        builder.addCase(Adddata.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })

        builder.addCase(GstShowData.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(GstShowData.fulfilled,(state,action)=>{
            state.GstTable = action.payload;
        });
        builder.addCase(GstShowData.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })

        builder.addCase(InsertGstPer.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(InsertGstPer.fulfilled,(state,action)=>{
            if(!Array.isArray(state.GstTable)){
                state.GstTable = [];
            }
            state.GstTable.push(action.payload);
        });
        builder.addCase(InsertGstPer.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })

        builder.addCase(ShowAccount.pending,(state)=>{
            state.isloading = true;
            state.iserror = false;
        });
        builder.addCase(ShowAccount.fulfilled,(state,action)=>{
            state.account = action.payload.output;
            state.isloading = false;
            state.iserror = false;
        });
        builder.addCase(ShowAccount.rejected,(state,action)=>{
            state.iserror = true;
            state.isloading = false;
            console.log("err",action);
        })

        builder.addCase(InsertAccount.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(InsertAccount.fulfilled, (state, action) => {
            if (action.payload?.output) {
              state.account.push(action.payload.output); // ✅ works now
            }
        });
        builder.addCase(InsertAccount.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })

        builder.addCase(GetUser.pending,(state)=>{
            state.isloading = true;
        });
        builder.addCase(GetUser.fulfilled,(state,action)=>{
            state.LoginUser = action.payload;
        });
        builder.addCase(GetUser.rejected,(state,action)=>{
            state.iserror = true;
            console.log("err",action);
        })
    }
})

export default AppSlice.reducer;
export const { loginSuccess, logout } = AppSlice.actions;
import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { SaleReturnListPagination } from "../slice";
import Pagination from "./pagination";
import * as Xlsx from "xlsx";
import { saveAs } from "file-saver";


const SaleReturnList = () => {
    const dispatch = useDispatch();
    const debounceRef = useRef(null);

    const [state, setState] = useState({
        page: 1,
        limit: 5,
        data: [],
        totalpage: 1,
        search: {
            invoice: "",
            customer: "",
            goods: "",
            subtotal: "",
            discount: "",
            total: ""
        }
    });
    console.log(state);
    // ---------- API CALL ----------
    const fetchData = async () => {
        const action = await dispatch(
            SaleReturnListPagination({
                page: state.page,
                limit: state.limit,
                search: state.search
            })
        );

        if (SaleReturnListPagination.fulfilled.match(action)) {
            const res = action.payload;
            setState(prev => ({
                ...prev,
                data: res.output || [],
                totalpage: res.totalPages || 1
            }));
        }
    };

    // ---------- DEBOUNCE ----------
    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current);

        debounceRef.current = setTimeout(() => {
            fetchData();
        }, 500);

        return () => clearTimeout(debounceRef.current);
    }, [state.page, state.search]);

    // ---------- FILTER ----------
    const handleFilter = (field, value) => {
        setState(prev => ({
            ...prev,
            // page: 1,
            search: {
                // ...prev.search,
                [field]: value
            }
        }));
    };

    // ---------- PAGINATION ----------
    const NextPage = () => {
        if (state.page < state.totalpage) {
            setState(prev => ({ ...prev, page: prev.page + 1 }));
        }
    };

    const PreviousPage = () => {
        if (state.page > 1) {
            setState(prev => ({ ...prev, page: prev.page - 1 }));
        }
    };

    const exportExcel = () => {
        const excelData = state.data.map((val)=> ({
            Invoice: `Inv00${val.salereturn_invoiceno}`,
            Customer:val.customer,
            Goods:val.items?.length,
            SubTotal:val.subtotal,
            Discount:val.discount_rate,
            Total:val.total
        }))

        const worksheet = Xlsx.utils.json_to_sheet(excelData);
        const workbook = Xlsx.utils.book_new();
        Xlsx.utils.book_append_sheet(workbook,worksheet,"SaleReturns");

        const buffer = Xlsx.write(workbook,{bookType:"xlsx",type:"array"});
        saveAs(
            new Blob([buffer],{type:"application/octet-stream"}),
            "SaleReturns.xlsx"
        );
    }

    return (
        <div className="mt-3">
            <div className="bg-white rounded-4xl shadow-lg p-6 overflow-x-auto">
                <h4 className="mb-3 font-semibold text-lg">
                    SaleReturn Invoice List
                </h4>

                <table className="w-full border border-gray-300 text-sm">
                    <thead className="bg-gray-900 text-white sticky top-0">
                        <tr>
                            {[
                                { label: "Invoice No", key: "invoice" },
                                { label: "Customer", key: "customer" },
                                { label: "Goods", key: "goods" },
                                { label: "SubTotal", key: "subtotal" },
                                { label: "Discount (%)", key: "discount" },
                                { label: "Total", key: "total" },
                                { label: "Edit" },
                                { label: "Delete" }
                            ].map((col, i) => (
                                <th key={i} className="px-3 py-2">
                                    <div className="flex flex-col gap-1">
                                        <span>{col.label}</span>
                                        {col.key && (
                                            <input
                                                type="text"
                                                placeholder={`Search ${col.label}`}
                                                className="px-2 py-1 text-xs rounded text-black bg-white"
                                                onChange={e =>
                                                    handleFilter(col.key, e.target.value)
                                                }
                                            />
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {state.data.length === 0 ? (
                            <tr>
                                <td colSpan={8} className="text-center py-6">
                                    No data found
                                </td>
                            </tr>
                        ) : (
                            state.data.map((val, i) => (
                                <tr
                                    key={i}
                                    className="odd:bg-gray-100 hover:bg-blue-50"
                                >
                                    <td className="px-3 py-2">
                                        #INV00{val.salereturn_invoiceno}
                                    </td>
                                    <td className="px-3 py-2">{val.customer}</td>
                                    <td className="px-3 py-2">
                                        {val.items?.length || 0}
                                    </td>
                                    <td className="px-3 py-2">{val.subtotal}</td>
                                    <td className="px-3 py-2">
                                        {val.discount_rate}%
                                    </td>
                                    <td className="px-3 py-2">{val.total} ₹</td>
                                    <td className="px-3 py-2">
                                        <button className="px-2 py-1 bg-blue-500 text-white rounded">
                                            Edit
                                        </button>
                                    </td>
                                    <td className="px-3 py-2">
                                        <button className="px-2 py-1 bg-red-500 text-white rounded">
                                            Cancel
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination 
                currentPage={state.page}
                totalpage={state.totalpage}
                NextPage={NextPage}
                PreviousPage={PreviousPage}
            />

            <button className="w-[150px] h-[40px] bg-blue-700 text-white rounded-[20px] shadow-lg" onClick={exportExcel}>Download Excel</button>

        </div>
    );
};

export default SaleReturnList;

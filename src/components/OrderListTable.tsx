import type { OrderData } from '../data/Order';
import { useMemo, useState } from "react";
import { FaChevronDown, FaChevronRight, FaChevronUp, FaEllipsisH } from "react-icons/fa";
import React from 'react';
import OrderDetail from './OrderDetail';
import { statusOptions } from '../data/DropdownOption';
import { format } from 'date-fns/format';


type Props = {
    rows: OrderData[];
};

const PAGE_SIZE = 15;

export default function OrderListTable({ rows }: Props) {
    const [expandedRows, setExpandedRows] = useState<number[]>([]);
    const [sortAsc, setSortAsc] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    const statusMap: Record<string, string> = Object.fromEntries(
        statusOptions.map(opt => [opt.value, opt.label])
    );

    const toggleRow = (id: number) => {
        setExpandedRows((prev) =>
            prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
        );
    };

    const sortedRows = useMemo(() => {
        return [...rows].sort((a, b) => {
            const dateA = new Date(a.date).getTime();
            const dateB = new Date(b.date).getTime();
            return sortAsc ? dateA - dateB : dateB - dateA;
        });
    }, [rows, sortAsc]);

    // Pagination calculations
    const totalPages = Math.ceil(sortedRows.length / PAGE_SIZE);
    const paginatedRows = useMemo(() => {
        const start = (currentPage - 1) * PAGE_SIZE;
        return sortedRows.slice(start, start + PAGE_SIZE);
    }, [sortedRows, currentPage]);

    // Masking function
    const maskNumber = (value: string | number): string => {
        const str = String(value);
        if (str.length < 3) return str;

        const first = str[0];
        const last = str[str.length - 1];
        const secondLast = str[str.length - 2];

        const maskedMiddle = "X".repeat(str.length - 3);
        return `${first}-${maskedMiddle}${secondLast}-${last}`;
    };

    return (
        <>
            <div className="overflow-x-auto">
                <table className="min-w-full border border-r border-gray-200 rounded-lg shadow-sm">
                    <thead className="bg-gray-100">
                        <tr className="text-blue-400 text-sm">
                            <th className="px-4 py-2 text-center" colSpan={2}>Account</th>
                            <th className="px-4 py-2 text-center">Operation</th>
                            <th className="px-4 py-2 text-center">Symbol</th>
                            <th className="px-4 py-2 text-center hidden sm:table-cell">Description</th>
                            <th className="px-4 py-2 text-center hidden sm:table-cell">Qty.</th>
                            <th className="px-4 py-2 text-center hidden sm:table-cell">Fixed Qty.</th>
                            <th className="px-4 py-2 text-center hidden sm:table-cell">Price</th>
                            <th className="px-4 py-2 text-center">Status</th>
                            <th className="px-4 py-2 text-center hidden sm:table-cell"
                                onClick={() => setSortAsc(!sortAsc)}
                            >
                                <span className=" cursor-pointer flex items-center gap-1 ">
                                    Date {sortAsc ? <FaChevronUp /> : <FaChevronDown />}
                                </span>
                            </th>
                            <th className="px-4 py-2 text-center hidden sm:table-cell">Expiration</th>
                            <th className="px-4 py-2 text-center hidden sm:table-cell">No. Ref.</th>
                            <th className="px-4 py-2 text-center hidden sm:table-cell">Ext. Ref.</th>
                            <th className="px-4 py-2 w-10"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            paginatedRows.length === 0 ? (
                            <tr>
                                <td colSpan={14} className="text-center text-gray-400 text-sm py-4">
                                    No data found
                                </td>
                            </tr>)
                            :
                            paginatedRows.map((row) => (
                                <React.Fragment key={row.id}>
                                    {/* Main row */}
                                    <tr className="border-0 text-sm hover:bg-gray-50">
                                        <td className="px-4 py-2 text-center">
                                            <button onClick={() => toggleRow(row.id)}>
                                                {expandedRows.includes(row.id) ? <FaChevronDown /> : <FaChevronRight />}
                                            </button>
                                        </td>
                                        <td className="px-4 py-2"><span className="font-semibold text-blue-500">{row.account}</span></td>
                                        <td className="px-4 py-2">{row.operation}</td>
                                        <td className="px-4 py-2"><span className="font-semibold">{row.symbol}</span></td>
                                        <td className="px-4 py-2 hidden sm:table-cell">{row.description}</td>
                                        <td className="px-4 py-2 hidden sm:table-cell">{row.quantity}</td>
                                        <td className="px-4 py-2 hidden sm:table-cell">{row.fixedQuantity}</td>
                                        <td className="px-4 py-2 hidden sm:table-cell">{row.price.toFixed(2)}</td>
                                        <td className="px-4 py-2">{statusMap[row.status] ?? row.status}</td>
                                        <td className="px-4 py-2 hidden sm:table-cell">
                                            {row.date ? format(new Date(row.date), "yyyy/MM/dd HH:mm:ss") : "-"}
                                        </td>
                                        <td className="px-4 py-2 hidden sm:table-cell">{row.expiration}</td>
                                        <td className="px-4 py-2 hidden sm:table-cell">{row.noOfRef}</td>
                                        <td className="px-4 py-2 hidden sm:table-cell">{maskNumber(row.extRef)}</td>
                                        <td className="px-4 py-2 text-right">
                                            <button className="p-2 rounded-full hover:bg-gray-100">
                                                <FaEllipsisH className="w-4 h-4 text-gray-500" />
                                            </button>
                                        </td>
                                    </tr>

                                    {/* Expanded detail row */}
                                    {expandedRows.includes(row.id) && (
                                        <tr className="bg-gray-50">
                                            <td colSpan={14} className="min-w-full px-4 py-2">
                                                <div className="p-2">
                                                    {row.detail && <OrderDetail detail={row.detail} />}
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                    </tbody>
                </table>
            </div>


            {/* Pagination controls */}
            <div className="flex justify-between items-center mt-4">
                <button
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
                    onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                >
                    Prev
                </button>
                <span>
                    Page {currentPage} of {totalPages}
                </span>
                <button
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
                    onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>
            </div>
        </>
    );
}
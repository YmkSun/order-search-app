import React, { useState, useEffect } from "react";
import { Button } from "@material-tailwind/react";
import DatePicker from "react-datepicker";
import "../index.css";
import "react-datepicker/dist/react-datepicker.css";
import { OrderService } from "../services/OrderService";
import type { OrderData } from "../data/Order";
import { periodOptions, statusOptions } from "../data/DropdownOption";
import OrderListTable from "./OrderListTable";

const OrderListPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [fromDate, setFromDate] = useState<Date | null>(null);
  const [toDate, setToDate] = useState<Date | null>(null);
  const [tableData, setTableData] = useState<OrderData[]>([]);

  useEffect(() => {
    const data = OrderService.getOrderDataList();
    setTableData(data);
  }, []);

  useEffect(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    setFromDate(startOfMonth);
    setToDate(endOfMonth);
  }, []);

  // Handler for search
  const search = () => {
    const results = OrderService.searchOrders(
      { from: fromDate, to: toDate },
    );
    setTableData(results);
  };

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">

        <h4 className="text-xl font-bold w-full md:w-auto">Search</h4>

        <div className="flex flex-wrap items-center gap-2">

          <div className="flex items-center gap-2 w-full md:w-auto">
            <label className="text-sm">Period</label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="p-1 text-sm border rounded-lg shadow w-full md:w-auto lg:w-30"
            >
              {periodOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <label className="text-sm">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="p-1 text-sm border rounded-lg shadow w-full md:w-auto lg:w-30"
            >
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <label className="text-sm">From</label>
            <DatePicker
              selected={fromDate}
              onChange={(date: Date | null) => setFromDate(date)}
              dateFormat="dd/MM/yyyy"
              className="p-1 text-sm border rounded-lg shadow w-full md:w-auto lg:w-30"
              placeholderText="Pick a date"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <label className="text-sm">To</label>
            <DatePicker
              selected={toDate}
              onChange={(date: Date | null) => setToDate(date)}
              dateFormat="dd/MM/yyyy"
              className="p-1 text-sm border rounded-lg shadow w-full md:w-auto lg:w-30"
              placeholderText="Pick a date"
            />
          </div>

          <Button className="bg-blue-500 text-white text-sm normal-case border hover:bg-blue-600 py-1.5 px-2.5 w-full md:w-auto"
            onClick={search}>
            Search
          </Button>
        </div>
      </div>

      <div className="">
        <p className="text-sm text-gray-500">{tableData && `Search Results: ${tableData.length}`}</p>
      </div>
      <br />
      <OrderListTable rows={tableData} />
    </div>
  );
};

export default OrderListPage;

import React from "react";
import type { OrderDetailData } from "../data/Order";
import { Button } from "@material-tailwind/react";
import { FaChevronCircleRight, FaChevronDown } from "react-icons/fa";
import WarningBox from "./WarningBox";

type OrderDetailProps = {
    detail: OrderDetailData;
};

const OrderDetail: React.FC<OrderDetailProps> = ({ detail }) => {
    const detailItems = [
        { label: "Net Amount", value: detail.netAmount },
        { label: "Price", value: detail.price },
        { label: "Exchange Rate", value: detail.exchangeRate },
        { label: "O\\S Limit", value: detail.osLimit },
        { label: "Reference Number", value: detail.referenceNo },
        { label: "Date \\ Time", value: detail.dateTime },
        { label: "Telephone", value: detail.telephone },
        { label: "User ID", value: detail.userId },
    ];

    return (
        <div>
            <div className="flex flex-wrap md:flex-row md:items-center md:justify-between mb-4 gap-4">
                {/* Left side */}
                <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                    <p className="text-blue-500 text-sm">
                        <span className="uppercase font-semibold">{detail.firstName} {detail.lastName}</span> {detail?.accountInfo && `(${detail.accountInfo})`}
                    </p>

                    <Button className="bg-white text-blue-500 normal-case border border-blue-500 hover:bg-white py-1 px-2 w-full md:w-auto flex items-center justify-center text-sm gap-1">
                        Full review details <FaChevronCircleRight />
                    </Button>
                </div>

                {/* Right side */}
                <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                    <Button className="bg-blue-500 text-white normal-case border hover:bg-blue-600 py-1 px-2 w-full md:w-auto text-sm">
                        Accept
                    </Button>

                    <Button className="bg-white text-red-500 normal-case border border-red-500 hover:bg-white py-1 px-2 w-full md:w-auto flex items-center justify-center text-sm gap-1">
                        Reject <FaChevronDown />
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 p-4 shadow-sm bg-white text-sm">
                {detailItems.map((item, index) => (
                    <div key={index} className="flex">
                        <span className="w-1/2">{item.label}:</span>
                        <span className="font-semibold w-1/2">{item.value}</span>
                    </div>
                ))}
            </div>

            <WarningBox />
        </div>
    );
};

export default OrderDetail;

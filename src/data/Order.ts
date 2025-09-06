export type OrderDetailData = {
    userId: string;
    firstName: string;
    lastName: string;
    accountInfo: string;
    netAmount: number;
    price: number;
    exchangeRate: number;
    referenceNo: string;
    dateTime: string;
    osLimit: number;
    telephone: string;
}

export type OrderData = {
    id: number;
    account: string;
    operation: string;
    symbol: string;
    description: string;
    quantity: string;
    fixedQuantity: string;
    price: number;
    status: string;
    date: string;
    expiration: string;
    noOfRef: string;
    extRef: string;
    detail?: OrderDetailData;
};
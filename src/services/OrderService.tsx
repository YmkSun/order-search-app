import type { OrderData } from "../data/Order";
import { orderList } from "../data/OrderListMockData";

export const OrderService = {
  getOrderDataList: () => {
    return orderList;
  },

  searchOrders: (
    dateRange: { from: Date | null; to: Date | null }
  ): OrderData[] => {
    return orderList.filter((order) => {
      const orderDate = new Date(order.date);

      const fromMatch = dateRange.from ? orderDate >= dateRange.from : true;
      const toMatch = dateRange.to ? orderDate <= dateRange.to : true;

      return fromMatch && toMatch;
    });
  },
};

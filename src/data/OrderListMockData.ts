import type { OrderData } from "./Order";

  export const orderList: OrderData[] = [
    {
      id: 1, account: "000000001", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "1", fixedQuantity: "1",
      price: 123.33, status: "waiting", date: "2025/01/01 03:02:14", expiration: "2025/04/01 03:02:14", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "John", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1230.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/01/01 04:10:32", osLimit: 12.1, telephone: "000-000-000", price: 12
      }
    },
    {
      id: 2, account: "000000002", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2025/02/01 13:22:00", expiration: "2025/05/01 13:22:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 3, account: "000000003", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/06/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 4, account: "000000004", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/07/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 5, account: "000000005", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2025/02/01 13:22:00", expiration: "2025/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 6, account: "000000006", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 7, account: "000000007", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/05/01 13:11:00", expiration: "2025/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 8, account: "000000008", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2025/02/01 13:22:00", expiration: "2025/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 9, account: "000000009", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 10, account: "000000010", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/05/01 13:11:00", expiration: "2025/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
        {
      id: 11, account: "000000011", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "1", fixedQuantity: "1",
      price: 123.33, status: "waiting", date: "2025/01/01 03:02:14", expiration: "2025/04/01 03:02:14", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "John", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1230.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/01/01 04:10:32", osLimit: 12.1, telephone: "000-000-000", price: 12
      }
    },
    {
      id: 12, account: "000000012", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2025/02/01 13:22:00", expiration: "2025/05/01 13:22:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 13, account: "000000013", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/06/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 14, account: "000000014", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/07/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 15, account: "000000015", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2025/02/01 13:22:00", expiration: "2025/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 16, account: "000000016", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 17, account: "000000017", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/05/01 13:11:00", expiration: "2025/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 18, account: "000000018", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2025/02/01 13:22:00", expiration: "2025/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 19, account: "000000019", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 20, account: "000000020", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/05/01 13:11:00", expiration: "2025/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },    {
      id: 21, account: "000000021", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "1", fixedQuantity: "1",
      price: 123.33, status: "waiting", date: "2025/01/01 03:02:14", expiration: "2025/04/01 03:02:14", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "John", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1230.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/01/01 04:10:32", osLimit: 12.1, telephone: "000-000-000", price: 12
      }
    },
    {
      id: 22, account: "000000022", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2025/02/01 13:22:00", expiration: "2025/05/01 13:22:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 23, account: "000000023", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/06/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 24, account: "000000024", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/07/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 25, account: "000000025", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2025/02/01 13:22:00", expiration: "2025/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 26, account: "000000026", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 27, account: "000000027", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/05/01 13:11:00", expiration: "2025/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 28, account: "000000028", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2025/02/01 13:22:00", expiration: "2025/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 29, account: "000000029", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/03/01 13:11:00", expiration: "2025/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 30, account: "000000020", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2025/05/01 13:11:00", expiration: "2025/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2025/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
        {
      id: 31, account: "000000031", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "1", fixedQuantity: "1",
      price: 123.33, status: "waiting", date: "2024/01/01 03:02:14", expiration: "2024/04/01 03:02:14", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "John", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1230.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/01/01 04:10:32", osLimit: 12.1, telephone: "000-000-000", price: 12
      }
    },
    {
      id: 32, account: "000000032", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2024/02/01 13:22:00", expiration: "2024/05/01 13:22:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 33, account: "000000033", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2024/03/01 13:11:00", expiration: "2024/06/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 34, account: "000000034", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2024/03/01 13:11:00", expiration: "2024/07/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 35, account: "000000035", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2024/02/01 13:22:00", expiration: "2024/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 36, account: "000000036", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2024/03/01 13:11:00", expiration: "2024/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 37, account: "000000037", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2024/05/01 13:11:00", expiration: "2024/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 38, account: "000000038", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2024/02/01 13:22:00", expiration: "2024/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 39, account: "000000039", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2024/03/01 13:11:00", expiration: "2024/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 40, account: "000000040", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2024/05/01 13:11:00", expiration: "2024/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2024/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
        {
      id: 41, account: "000000041", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "1", fixedQuantity: "1",
      price: 123.33, status: "waiting", date: "2023/01/01 03:02:14", expiration: "2023/04/01 03:02:14", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "John", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1230.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/01/01 04:10:32", osLimit: 12.1, telephone: "000-000-000", price: 12
      }
    },
    {
      id: 42, account: "000000042", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2023/02/01 13:22:00", expiration: "2023/05/01 13:22:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 43, account: "000000043", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2023/03/01 13:11:00", expiration: "2023/06/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 44, account: "000000044", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2023/03/01 13:11:00", expiration: "2023/07/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 45, account: "000000045", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2023/02/01 13:22:00", expiration: "2023/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 46, account: "000000046", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2023/03/01 13:11:00", expiration: "2023/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 47, account: "000000047", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2023/05/01 13:11:00", expiration: "2023/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 48, account: "000000048", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2023/02/01 13:22:00", expiration: "2023/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 49, account: "000000049", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2023/03/01 13:11:00", expiration: "2023/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 50, account: "000000050", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2023/05/01 13:11:00", expiration: "2023/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2023/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
        {
      id: 51, account: "000000051", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "1", fixedQuantity: "1",
      price: 123.33, status: "waiting", date: "2022/01/01 03:02:14", expiration: "2022/04/01 03:02:14", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "John", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1230.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/01/01 04:10:32", osLimit: 12.1, telephone: "000-000-000", price: 12
      }
    },
    {
      id: 52, account: "000000052", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2022/02/01 13:22:00", expiration: "2022/05/01 13:22:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 53, account: "000000053", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2022/03/01 13:11:00", expiration: "2022/06/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 54, account: "000000054", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2022/03/01 13:11:00", expiration: "2022/07/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 55, account: "000000055", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2022/02/01 13:22:00", expiration: "2022/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 56, account: "000000056", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2022/03/01 13:11:00", expiration: "2022/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 57, account: "000000057", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2022/05/01 13:11:00", expiration: "2022/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 58, account: "000000058", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "2", fixedQuantity: "2",
      price: 123.33, status: "waiting", date: "2022/02/01 13:22:00", expiration: "2022/03/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Peter", lastName: "Parker", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/02/01 13:45:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 59, account: "000000059", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2022/03/01 13:11:00", expiration: "2022/05/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/03/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    },
    {
      id: 60, account: "000000060", operation: "Buy", symbol: "NA", description: "NATIONAL BANK OF CDA", quantity: "3", fixedQuantity: "3",
      price: 123.33, status: "waiting", date: "2022/05/01 13:11:00", expiration: "2022/08/01 13:11:00", noOfRef: "12345678", extRef: "11223344",
      detail: {
        userId: "123456", firstName: "Jean", lastName: "Doe", accountInfo: "10103ZA - US Margin", netAmount: 1000.1,
        exchangeRate: 1000, referenceNo: "12345678", dateTime: "2022/05/01 13:22:00", osLimit: 12.1, telephone: "000-000-000", price: 120
      }
    }
  ];
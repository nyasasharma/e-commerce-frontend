const mockOrders = [
  {
    _id: "ORD001",
    orderDate: "2026-11-20T10:00:00Z",
    totalAmount: 1599,
    status: "Delivered",
    items: [
      {
        productId: "PROD001",
        productName: "Wireless Mouse",
        quantity: 1,
        price: 599,
      },
      {
        productId: "PROD002",
        productName: "Keyboard",
        quantity: 1,
        price: 1000,
      },
    ],
  },
  {
    _id: "ORD002",
    orderDate: "2026-11-23T14:30:00Z",
    totalAmount: 2499,
    status: "Shipped",
    items: [
      {
        productId: "PROD003",
        productName: "Headphones",
        quantity: 1,
        price: 2499,
      },
    ],
  },
  {
    _id: "ORD003",
    orderDate: "2026-11-25T09:00:00Z",
    totalAmount: 1198,
    status: "Processing",
    items: [
      {
        productId: "PROD001",
        productName: "Wireless Mouse",
        quantity: 2,
        price: 599,
      },
    ],
  },
];

export default mockOrders;

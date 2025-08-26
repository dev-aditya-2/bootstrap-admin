// Summary Cards
export const reportCards = [
    { title: "Total Orders", value: "1200", icon: "cart", bgColor: "bg-primary" },
    { title: "Total Revenue", value: "$75,000", icon: "currency-dollar", bgColor: "bg-success" },
    { title: "Total Customers", value: "350", icon: "people", bgColor: "bg-warning" },
    { title: "Products Sold", value: "950", icon: "box-seam", bgColor: "bg-info" },
  ];
  
  // Sales Chart Data new
  export const salesChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue",
        data: [12000, 15000, 13000, 17000, 19000, 22000],
        fill: false,
        borderColor: "rgb(75, 192, 192)",
        tension: 0.1,
      },
    ],
  };
  
  // Orders Chart Data
  export const ordersChartData = {
    labels: ["Electronics", "Apparel", "Books", "Accessories"],
    datasets: [
      {
        label: "Orders",
        data: [120, 90, 70, 50],
        backgroundColor: ["#0d6efd", "#198754", "#ffc107", "#0dcaf0"],
      },
    ],
  };
  
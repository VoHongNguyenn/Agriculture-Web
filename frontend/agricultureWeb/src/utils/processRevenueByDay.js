// import dayjs from "dayjs"; // dùng để xử lý ngày tháng
// import weekday from "dayjs/plugin/weekday";
// import isoWeek from "dayjs/plugin/isoWeek";

// dayjs.extend(weekday);
// dayjs.extend(isoWeek);

// const getRevenueByDay = (orderBills) => {
//   const weekDays = [
//     "Monday",
//     "Tuesday",
//     "Wednesday",
//     "Thursday",
//     "Friday",
//     "Saturday",
//     "Sunday",
//   ];

//   // Khởi tạo doanh thu các ngày = 0
//   const revenueMap = {
//     Monday: 0,
//     Tuesday: 0,
//     Wednesday: 0,
//     Thursday: 0,
//     Friday: 0,
//     Saturday: 0,
//     Sunday: 0,
//   };

//   orderBills.forEach((bill) => {
//     const day = dayjs(bill.createAt).format("dddd"); // ví dụ "Monday"
//     if (revenueMap[day] !== undefined && bill.statusBill === "SUCCESS") {
//       revenueMap[day] += bill.totalPrice;
//     }
//   });

//   // Chuyển object sang mảng để vẽ biểu đồ
//   return weekDays.map((day) => ({
//     day,
//     revenue: revenueMap[day],
//   }));
// };

export const getRevenueByWeekday = (orderBills) => {
  // Nếu orderBills không tồn tại hoặc không phải mảng thì trả về mảng toàn số 0
  if (!Array.isArray(orderBills) || orderBills.length === 0) {
    return new Array(7).fill(0);
  }

  const revenueByDay = new Array(7).fill(0); // Chủ nhật -> Thứ 7

  orderBills.forEach((bill) => {
    if (bill?.createAt && typeof bill.totalPrice === "number") {
      const date = new Date(bill.createAt);
      const dayIndex = date.getDay(); // 0 (CN) -> 6 (T7)
      revenueByDay[dayIndex] += bill.totalPrice;
    }
  });

  return revenueByDay;
};

export const weekdays = [
  "Chủ nhật",
  "Thứ 2",
  "Thứ 3",
  "Thứ 4",
  "Thứ 5",
  "Thứ 6",
  "Thứ 7",
];

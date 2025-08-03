import React, { useEffect, useRef, useState, useMemo } from "react";
import { getRevenueByWeekday, weekdays } from "../../utils/processRevenueByDay";
import Chart from "chart.js/auto";

const AdminWeeklyRevenueChart = ({ orderBills }) => {
  const chartRef = useRef(null); // Tham chiếu đến instance Chart.js
  const canvasRef = useRef(null); // Tham chiếu đến <canvas>
  const revenueByDay = useMemo(
    () => getRevenueByWeekday(orderBills),
    [orderBills]
  );

  useEffect(() => {
    if (!orderBills || orderBills.length === 0) return;

    // Hủy biểu đồ cũ nếu tồn tại
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    // Tạo biểu đồ mới
    const ctx = canvasRef.current.getContext("2d");
    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: weekdays,
        datasets: [
          {
            label: "Doanh thu (VNĐ)",
            data: revenueByDay,
            backgroundColor: "#e86a11",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "top" },
          title: {
            display: true,
            text: "Thống kê doanh thu theo ngày trong tuần",
          },
        },
      },
    });

    // Cleanup khi component unmount hoặc dữ liệu thay đổi
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [revenueByDay, orderBills]);

  if (!orderBills || orderBills.length === 0) {
    return (
      <p className="text-center mt-8 text-gray-500">
        Không có dữ liệu doanh thu
      </p>
    );
  }

  //   const data = {
  //     labels: weekdays,
  //     datasets: [
  //       {
  //         label: "Doanh thu (VNĐ)",
  //         data: revenueByDay,
  //         backgroundColor: "#4ade80",
  //       },
  //     ],
  //   };

  //   const options = {
  //     responsive: true,
  //     plugins: {
  //       legend: { position: "top" },
  //       title: {
  //         display: true,
  //         text: "Thống kê doanh thu theo ngày trong tuần",
  //       },
  //     },
  //   };

  //   return (
  //     <div>
  //       <div className="w-full md:w-2/3 mx-auto mt-8 bg-white p-4 rounded shadow">
  //         <Bar
  //           data={data}
  //           options={options}
  //           key={orderBills.length + revenueByDay.toString()} // Key độc đáo để buộc re-mount
  //         />
  //       </div>
  //     </div>
  //   );
  return (
    <div>
      <div className="w-full bg-white border-[1px] border-gray-300 p-4 rounded-md">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};

export default AdminWeeklyRevenueChart;

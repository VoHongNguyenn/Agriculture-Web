import { format } from "date-fns";

// export const formatDate = (isoString) => {
//   return format(new Date(isoString), "dd/MM/yyyy HH:mm");
// };
export const formatDate = (isoString) => {
  if (!isoString) return "N/A"; // Trả về "N/A" nếu không có giá trị hợp lệ
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "Invalid Date"; // Kiểm tra giá trị có hợp lệ không

  return format(date, "dd/MM/yyyy HH:mm");
};

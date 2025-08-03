import React from "react";

const Modal = ({ isOpen, onClose, text, action }) => {
  const handleAction = () => {
    action(); // Gọi hành động xóa
    onClose(); // Đóng modal sau khi xóa
  };

  if (!isOpen) {
    return null;
  }
  return (
    <div>
      <div className="fixed inset-0 bg-gray-50 bg-opacity-20 backdrop-blur-md  flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-xl shadow-lg w-[50%] max-w-md border-[1px] border-gray-300">
          <h2 className="text-lg font-semibold mb-4">{text}</h2>
          <p className="mb-6 text-gray-600">
            Hành động này không thể hoàn tác.
          </p>
          <div className="flex justify-end space-x-4">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400 text-gray-800"
            >
              Thoát
            </button>
            <button
              onClick={handleAction}
              className="px-4 py-2 rounded-md bg-red-500 hover:bg-red-600 text-white"
            >
              Đồng ý
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;

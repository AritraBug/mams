export default function NetMovementPopup({ open, onClose, movements }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg w-[400px]">
        <h2 className="text-xl font-semibold mb-4">Net Movement Details</h2>

        <div className="space-y-2">
          <p><b>Purchases:</b> {movements.purchases}</p>
          <p><b>Transfer In:</b> {movements.transferIn}</p>
          <p><b>Transfer Out:</b> {movements.transferOut}</p>
        </div>

        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}

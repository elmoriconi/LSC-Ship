type DeactivationAlertProps = {
  message: string
  onCancel: () => void
  onConfirm: () => void
}
export function DeactivateAlert({ message, onCancel, onConfirm }: DeactivationAlertProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-96 max-w-full">
        <p className="text-gray-800 text-lg font-medium break-words whitespace-normal">{message}</p>
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
          >
            No
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition"
          >
            Sì
          </button>
        </div>
      </div>
    </div>
  )
}

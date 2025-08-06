type DeactivationAlertProps = {
  message: string
  onCancel: () => void
  onConfirm: () => void
}

export function DeactivateAlert({ message, onCancel, onConfirm }: DeactivationAlertProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded shadow">
        <p>{message}</p>
        <div className="flex justify-end space-x-4 mt-4">
          <button onClick={onCancel} className="btn-cancel">No</button>
          <button onClick={onConfirm} className="btn-confirm">Sì</button>
        </div>
      </div>
    </div>
  )
}

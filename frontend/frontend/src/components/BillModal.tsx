type BillModalProps = {
  bill: {
    hours: number;
    chargedAmount: number;
  };
  entry: {
    plate_number: string;
    parking_name?: string;
    entry_datetime: string;
    exit_datetime: string | null;
  };
  onClose: () => void;
};

export function BillModal({ bill, entry, onClose }: BillModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bill-title"
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl">
            🧾
          </div>
          <h2
            id="bill-title"
            className="mt-3 text-xl font-bold text-slate-900"
          >
            Parking Bill
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Exit processed successfully
          </p>
        </div>

        <div className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Plate Number</span>
            <span className="font-semibold text-slate-900">
              {entry.plate_number}
            </span>
          </div>
          {entry.parking_name && (
            <div className="flex justify-between">
              <span className="text-slate-500">Parking</span>
              <span className="font-semibold text-slate-900">
                {entry.parking_name}
              </span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-slate-500">Entry Time</span>
            <span className="font-semibold text-slate-900">
              {new Date(entry.entry_datetime).toLocaleString()}
            </span>
          </div>
          {entry.exit_datetime && (
            <div className="flex justify-between">
              <span className="text-slate-500">Exit Time</span>
              <span className="font-semibold text-slate-900">
                {new Date(entry.exit_datetime).toLocaleString()}
              </span>
            </div>
          )}
          <div className="flex justify-between border-t border-slate-200 pt-3">
            <span className="text-slate-500">Duration</span>
            <span className="font-semibold text-slate-900">
              {bill.hours} hour{bill.hours !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-slate-700">Total Charged</span>
            <span className="text-lg font-bold text-emerald-700">
              RWF {bill.chargedAmount.toLocaleString()}
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-700"
        >
          Close
        </button>
      </div>
    </div>
  );
}

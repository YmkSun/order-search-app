export default function WarningBox() {
  return (
    <div className="bg-gray-50 p-8 rounded-md shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-sm font-semibold text-gray-500">Warning(s)</h2>
      </div>
      <ul className="list-disc list-inside text-sm text-gray-500 space-y-1">
        <li>To trade this security in this account, a currency conversion will be made at the current rate.</li>
        <li>A similar order has already been submitted.</li>
        <li>Your transaction will be processed the following business day.</li>
        <li>It is not possible to calculate the buying power of this order.</li>
        <li>
          A cancellation will not be possible during business hours on market orders.
          You can call a representative for more information.
        </li>
        <li>For the above-mentioned reason(s), your order will be processed by one of our representatives.</li>
      </ul>
    </div>
  );
}

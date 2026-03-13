export function calculateBilling(entryTime: Date, exitTime: Date, feePerHour: number) {
  const durationMs = exitTime.getTime() - entryTime.getTime();
  const hours = Math.ceil(durationMs / (1000 * 60 * 60));
  return {
    hours,
    chargedAmount: Number((hours * feePerHour).toFixed(2)),
  };
}

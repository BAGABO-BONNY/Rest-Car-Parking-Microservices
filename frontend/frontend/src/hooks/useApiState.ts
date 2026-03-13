import { useState } from "react";

export function useApiState<T>(initialData: T) {
  const [data, setData] = useState<T>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return {
    data,
    setData,
    loading,
    setLoading,
    error,
    setError,
  };
}

"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { fetchCarDataStart } from "@/store/slices/carDataSlice";
import LineChart from "@/components/LineChart";

export default function Home() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state: RootState) => state.carData);

  useEffect(() => {
    dispatch(fetchCarDataStart());
  }, [dispatch]);

  // Process data: sort by year-month and format for chart
  const processedData = [...data].sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    return a.month - b.month;
  });

  const labels = processedData.map(d => `${d.year}-${String(d.month).padStart(2, '0')}`);
  const values = processedData.map(d => d.count > 0 ? d.value / d.count : 0);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center py-12 px-8 bg-white dark:bg-black sm:items-start">
        <div className="w-full mb-12">
          {loading && <p className="text-center text-zinc-500">Cargando datos...</p>}
          {error && <p className="text-center text-red-500">Error: {error}</p>}
          {!loading && !error && labels.length > 0 && (
            <LineChart
              labels={labels}
              data={values}
              title="Car Data Statistics (Value/Count)"
            />
          )}
          {!loading && !error && labels.length === 0 && (
            <p className="text-center text-zinc-500">No hay datos disponibles.</p>
          )}
        </div>
      </main>
    </div>
  );
}

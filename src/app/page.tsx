"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { fetchCarDataStart, fetchMarksStart } from "@/store/slices/carDataSlice";
import LineChart from "@/components/LineChart";

export default function Home() {
  const dispatch = useDispatch();
  const { data, marks, loading, error } = useSelector((state: RootState) => state.carData);
  const [selectedMark, setSelectedMark] = useState<string>("");

  useEffect(() => {
    dispatch(fetchMarksStart());
    dispatch(fetchCarDataStart());
  }, [dispatch]);

  const handleMarkChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const mark = e.target.value;
    setSelectedMark(mark);
    dispatch(fetchCarDataStart(mark ? { tag: mark } : undefined));
  };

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
        <div className="w-full mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Estadísticas de Vehículos</h1>

          <div className="flex items-center gap-2">
            <label htmlFor="mark-select" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Marca:
            </label>
            <select
              id="mark-select"
              value={selectedMark}
              onChange={handleMarkChange}
              className="block w-full sm:w-48 rounded-md border border-zinc-300 bg-white py-2 px-3 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            >
              <option value="">Todas las marcas</option>
              {marks.map((mark) => (
                <option key={mark} value={mark}>
                  {mark}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="w-full mb-12">
          {loading && <p className="text-center text-zinc-500 italic">Cargando datos...</p>}
          {error && <p className="text-center text-red-500 bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">Error: {error}</p>}
          {!loading && !error && labels.length > 0 && (
            <LineChart
              labels={labels}
              data={values}
              title={`Car Data Statistics${selectedMark ? ` - ${selectedMark}` : ' (All Brands)'}`}
            />
          )}
          {!loading && !error && labels.length === 0 && (
            <p className="text-center text-zinc-500 py-20 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
              No hay datos disponibles para la selección actual.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

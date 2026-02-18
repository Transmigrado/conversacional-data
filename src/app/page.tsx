import Image from "next/image";
import LineChart from "@/components/LineChart";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center py-12 px-8 bg-white dark:bg-black sm:items-start">
        <div className="w-full mb-12">
          <LineChart />
        </div>
      </main>
    </div>
  );
}

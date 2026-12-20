import Aurora from "@/components/Aurora";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white">
      <div className="absolute inset-0">
        <Aurora />
      </div>
      <h1 className="relative z-10 p-10 text-4xl font-bold">Zika</h1>
    </main>
  );
}

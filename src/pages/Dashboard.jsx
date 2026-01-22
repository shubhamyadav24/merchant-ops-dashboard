import StatsCard from "../components/StatsCard";
import VolumeChart from "../components/VolumeChart";


export default function Dashboard({ merchants }) {
  const totalVolume = merchants.reduce((sum, m) => sum + m.monthlyVolume, 0);

  const activeCount = merchants.filter(m => m.status === "active").length;

  const avgSuccessRate =
    100 - merchants.reduce((sum, m) => sum + m.chargebackRatio, 0) / merchants.length;

  return (
    <>
      <h2>Dashboard Overview</h2>

      <div className="stats">
        <StatsCard title="Total Volume" value={`₹${totalVolume}`} />
        <StatsCard title="Active Merchants" value={activeCount} />
        <StatsCard title="Avg Success Rate" value={`${avgSuccessRate.toFixed(1)}%`} />
      </div>

      
    </>
  );
}

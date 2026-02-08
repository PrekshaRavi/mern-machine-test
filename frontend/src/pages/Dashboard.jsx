import Agents from "./Agents";
import UploadCSV from "./UploadCSV";

export default function Dashboard() {
  return (
    <div>
      <h2>Admin Dashboard</h2>

      <Agents />

      <hr />

      <UploadCSV />
    </div>
  );
}

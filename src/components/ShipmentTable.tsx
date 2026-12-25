import { ArrowUpDown, MoreHorizontal, PackageSearch } from "lucide-react";
import type { Shipment, ShipmentStatus } from "../types";

interface ShipmentTableProps {
  rows: Shipment[];
  onSelect: (shipment: Shipment) => void;
}

export default function ShipmentTable({ rows, onSelect }: ShipmentTableProps) {
  return (
    <div className="table-wrap">
      <table className="shipment-table">
        <thead><tr>
          <th><span className="th-label">Shipment <ArrowUpDown size={12} /></span></th>
          <th>Customer</th><th>Route</th><th>Carrier</th><th>Status</th><th>ETA</th><th></th>
        </tr></thead>
        <tbody>
          {rows.map((shipment) => <tr key={shipment.id} onClick={() => onSelect(shipment)} tabIndex={0} onKeyDown={(event) => event.key === "Enter" && onSelect(shipment)}>
            <td><span className="shipment-id">{shipment.id}</span><span className="tracking">{shipment.trackingNumber}</span></td>
            <td><span className="customer-name">{shipment.customer}</span><span className="tracking">{shipment.email}</span></td>
            <td><span className="route">{shipment.origin}</span><span className="tracking">to {shipment.destination}</span></td>
            <td><span className="carrier"><span className={`carrier-mark ${shipment.carrier.toLowerCase()}`}>{shipment.carrier[0]}</span>{shipment.carrier}</span></td>
            <td><StatusPill status={shipment.status} /></td>
            <td className="eta">{shipment.eta}</td>
            <td><button className="icon-button" aria-label={`More about ${shipment.id}`} onClick={(event) => { event.stopPropagation(); onSelect(shipment); }}><MoreHorizontal size={18} /></button></td>
          </tr>)}
          {rows.length === 0 && <tr><td colSpan={7}><div className="empty-state"><PackageSearch size={28}/><strong>No shipments found</strong><span>Try another search or status filter.</span></div></td></tr>}
        </tbody>
      </table>
    </div>
  );
}

export function StatusPill({ status }: { status: ShipmentStatus }) {
  const className = status.toLowerCase().replace(" ", "-");
  return <span className={`status-pill ${className}`}><span />{status}</span>;
}
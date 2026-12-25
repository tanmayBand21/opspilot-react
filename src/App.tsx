import { useMemo, useState } from "react";
import { useShipments } from "./features/shipments/hooks/useShipments";
import type { FormEvent } from "react";
import { Activity, ArrowUpRight, Bell, CalendarDays, Check, ChevronDown, CircleHelp, Clock3, Download, LayoutDashboard, MapPin, Menu, Package, Plus, Search, Settings, ShieldCheck, Truck, Users, Wallet, X, MoreHorizontal } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import StatCard from "./components/StatCard";
import ShipmentTable, { StatusPill } from "./components/ShipmentTable";
import { weeklyVolume } from "./data";
import type { Shipment, ShipmentStatus } from "./types";

type Filter = "All shipments" | ShipmentStatus;

export default function App() {
  const { shipments, setShipments, loading, error, retry } = useShipments();
  const [filter, setFilter] = useState<Filter>("All shipments");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Shipment | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [newCustomer, setNewCustomer] = useState("");
  const [newDestination, setNewDestination] = useState("");

  const filtered = useMemo(() => shipments.filter((shipment) => {
    const matchesFilter = filter === "All shipments" || shipment.status === filter;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [shipment.id, shipment.trackingNumber, shipment.customer, shipment.origin, shipment.destination, shipment.carrier].some((value) => value.toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  }), [shipments, filter, search]);

  const counts = useMemo(() => ({
    all: shipments.length,
    transit: shipments.filter((item) => item.status === "In transit").length,
    delivered: shipments.filter((item) => item.status === "Delivered").length,
    delayed: shipments.filter((item) => item.status === "Delayed").length
  }), [shipments]);

  function createShipment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const shipment: Shipment = {
      id: `SHP-${2050 + shipments.length}`,
      trackingNumber: `OP-8294-${2050 + shipments.length}`,
      customer: newCustomer.trim(),
      email: "new.customer@example.com",
      origin: "New York, US",
      destination: newDestination.trim(),
      carrier: "FedEx",
      status: "Processing",
      eta: "Dec 29, 2026",
      createdAt: "Dec 25, 2026",
      amount: 149,
      events: [{ label: "Order confirmed", location: "New York, US", time: "Just now", complete: true }, { label: "Preparing shipment", location: "New York, US", time: "In progress", complete: false }]
    };
    setShipments((current) => [shipment, ...current]);
    setSelected(shipment);
    setShowCreate(false);
    setNewCustomer("");
    setNewDestination("");
    setFilter("All shipments");
    setSearch("");
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand"><span className="brand-mark"><Activity size={19}/></span><span>ops<span className="brand-light">pilot</span></span><button className="mobile-close icon-button" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={18}/></button></div>
        <div className="workspace-switch"><span className="workspace-avatar">A</span><span><strong>Acme Logistics</strong><small>Workspace</small></span><ChevronDown size={15}/></div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="main-nav" aria-label="Main navigation">
          <button className="nav-link active"><LayoutDashboard size={17}/>Overview</button>
          <button className="nav-link" onClick={() => {setFilter("All shipments");document.getElementById("shipments")?.scrollIntoView({behavior:"smooth"});}}><Package size={17}/>Shipments<span className="nav-count">{counts.all}</span></button>
          <button className="nav-link" onClick={() => setFilter("In transit")}><Truck size={17}/>Tracking</button>
          <button className="nav-link" onClick={() => setFilter("Delayed")}><MapPin size={17}/>Exceptions<span className="nav-dot"/></button>
          <button className="nav-link"><Users size={17}/>Customers</button>
          <button className="nav-link"><Wallet size={17}/>Billing</button>
        </nav>
        <p className="nav-caption tools-caption">PREFERENCES</p>
        <nav className="main-nav">
          <button className="nav-link"><Settings size={17}/>Settings</button>
          <button className="nav-link"><CircleHelp size={17}/>Help center</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="plan-card"><div className="plan-heading"><ShieldCheck size={16}/>Starter workspace</div><p>Your workspace is looking good. Keep your operations moving.</p><div className="plan-meter"><span/></div><small>6 of 20 monthly shipments</small></div>
          <div className="user-profile"><div className="user-avatar">TB</div><span><strong>Tanmay Band</strong><small>Workspace admin</small></span><MoreHorizontal size={18}/></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={20}/></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="top-actions"><span className="today-label"><CalendarDays size={15}/> Dec 25, 2026</span><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">TB</div></div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><p className="eyebrow">FRIDAY, DECEMBER 25, 2026</p><h1>Good morning, Tanmay <span>✦</span></h1><p className="page-subtitle">Here's what's happening across your operations today.</p></div>
            <div className="welcome-actions"><button className="button button-secondary" onClick={() => window.print()}><Download size={16}/>Export report</button><button className="button button-primary" onClick={() => setShowCreate(true)}><Plus size={17}/>New shipment</button></div>
          </section>

          <section className="stats-grid" aria-label="Shipment summary">
            <StatCard label="Total shipments" value={String(counts.all).padStart(2,"0")} change="+12.8%" note="vs. previous 7 days" icon={<Package size={18}/>} tone="violet"/>
            <StatCard label="In transit" value={String(counts.transit).padStart(2,"0")} change="+4.2%" note="vs. previous 7 days" icon={<Truck size={18}/>} tone="blue"/>
            <StatCard label="Delivered" value={String(counts.delivered).padStart(2,"0")} change="+8.1%" note="vs. previous 7 days" icon={<Check size={18}/>} tone="green"/>
            <StatCard label="Delayed shipments" value={String(counts.delayed).padStart(2,"0")} change="-2.4%" note="vs. previous 7 days" icon={<Clock3 size={18}/>} tone="amber"/>
          </section>

          <section className="middle-grid">
            <article className="panel chart-panel">
              <div className="panel-heading"><div><h2>Shipment activity</h2><p>Delivery performance over the last 7 days</p></div><button className="select-button">Last 7 days <ChevronDown size={14}/></button></div>
              <div className="chart-legend"><span><i className="legend-delivered"/>Delivered</span><span><i className="legend-created"/>Created</span><strong><ArrowUpRight size={15}/> 14.6% <small>vs last week</small></strong></div>
              <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={weeklyVolume} margin={{top:10,right:8,left:-22,bottom:0}}><defs><linearGradient id="deliveredFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7565e8" stopOpacity={0.18}/><stop offset="100%" stopColor="#7565e8" stopOpacity={0}/></linearGradient><linearGradient id="createdFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#55b9a5" stopOpacity={0.12}/><stop offset="100%" stopColor="#55b9a5" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#edf0f5" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:"#9298a8",fontSize:11}} dy={10}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#9298a8",fontSize:11}}/><Tooltip contentStyle={{border:"1px solid #edf0f5",borderRadius:12,boxShadow:"0 8px 24px #20263a12"}}/><Area type="monotone" dataKey="delivered" stroke="#7565e8" strokeWidth={2.5} fill="url(#deliveredFill)"/><Area type="monotone" dataKey="created" stroke="#55b9a5" strokeWidth={2} fill="url(#createdFill)"/></AreaChart></ResponsiveContainer></div>
            </article>
            <article className="panel performance-panel">
              <div className="panel-heading"><div><h2>Delivery performance</h2><p>On-time delivery rate</p></div><button className="icon-button" aria-label="Performance options"><MoreHorizontal size={19}/></button></div>
              <div className="performance-score"><div className="score-ring"><div><strong>96.8%</strong><small>On time</small></div></div></div>
              <div className="performance-foot"><span><i className="legend-delivered"/>On-time deliveries</span><strong>1,248</strong></div>
              <div className="performance-foot"><span><i className="legend-late"/>Late deliveries</span><strong>41</strong></div>
              <div className="performance-note"><ArrowUpRight size={15}/> <strong>2.4%</strong> improvement from last month</div>
            </article>
          </section>

          <section className="panel shipments-panel" id="shipments">
            <div className="panel-heading shipments-heading"><div><h2>Recent shipments</h2><p>Keep an eye on your latest orders and deliveries.</p></div><button className="text-button" onClick={() => {setFilter("All shipments");setSearch("");}}>View all shipments <ArrowUpRight size={15}/></button></div>
            <div className="table-toolbar"><div className="filter-tabs">{(["All shipments","In transit","Delivered","Delayed","Processing"] as Filter[]).map((item) => <button key={item} className={filter===item?"filter-tab selected":"filter-tab"} onClick={() => setFilter(item)}>{item}{item==="All shipments"&&<span>{counts.all}</span>}</button>)}</div><label className="search-field"><Search size={16}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search shipments..." aria-label="Search shipments"/><kbd>⌘ K</kbd></label></div>
            {loading ? <div className="empty-state" role="status"><strong>Loading shipments…</strong><span>Getting the latest demo records.</span></div> : error ? <div className="empty-state" role="alert"><strong>Something went wrong</strong><span>{error}</span><button className="text-button" onClick={retry}>Try again</button></div> : <ShipmentTable rows={filtered} onSelect={setSelected}/>}
            <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{shipments.length}</strong> shipments</span><div><button disabled className="pagination-button">Previous</button><button className="pagination-button current">1</button><button disabled className="pagination-button">Next</button></div></div>
          </section>
          <footer className="page-footer"><span>© 2026 OpsPilot. Operations, made clearer.</span><span><i/> All systems operational</span></footer>
        </div>
      </main>

      {selected && <div className="overlay" onMouseDown={(event) => event.target===event.currentTarget&&setSelected(null)}><aside className="detail-drawer"><div className="drawer-top"><span className="eyebrow">SHIPMENT DETAILS</span><button className="icon-button" onClick={() => setSelected(null)} aria-label="Close details"><X size={19}/></button></div><div className="drawer-title"><div><h2>{selected.id}</h2><p>{selected.trackingNumber}</p></div><StatusPill status={selected.status}/></div><div className="drawer-route"><div className="route-point"><span className="route-dot start"/><div><small>FROM</small><strong>{selected.origin}</strong></div></div><div className="route-line"/><div className="route-point"><span className="route-dot end"/><div><small>DELIVER TO</small><strong>{selected.destination}</strong></div></div></div><div className="drawer-info"><div><span>Customer</span><strong>{selected.customer}</strong></div><div><span>Carrier</span><strong>{selected.carrier}</strong></div><div><span>Estimated delivery</span><strong>{selected.eta}</strong></div><div><span>Shipment value</span><strong>${selected.amount.toFixed(2)}</strong></div></div><h3 className="timeline-heading">Tracking history</h3><div className="timeline">{selected.events.map((item,index)=><div className="timeline-item" key={item.label}><span className={item.complete?"timeline-check complete":"timeline-check"}>{item.complete?<Check size={12}/>:null}</span><div><strong>{item.label}</strong><p>{item.location}</p><small>{item.time}</small></div>{index!==selected.events.length-1&&<i/>}</div>)}</div><button className="button button-primary drawer-action" onClick={() => setSelected(null)}>Done</button></aside></div>}

      {showCreate && <div className="overlay" onMouseDown={(event) => event.target===event.currentTarget&&setShowCreate(false)}><form className="create-modal" onSubmit={createShipment}><div className="drawer-top"><span className="eyebrow">NEW RECORD</span><button type="button" className="icon-button" onClick={() => setShowCreate(false)} aria-label="Close form"><X size={19}/></button></div><h2>Create a shipment</h2><p className="modal-subtitle">Add a shipment to your operations workspace.</p><label className="form-label">Customer name<input required minLength={2} value={newCustomer} onChange={(event)=>setNewCustomer(event.target.value)} placeholder="e.g. Alex Morgan"/></label><label className="form-label">Destination<input required minLength={2} value={newDestination} onChange={(event)=>setNewDestination(event.target.value)} placeholder="e.g. San Francisco, US"/></label><div className="form-note"><ShieldCheck size={16}/> This demo stores new records in local page state only.</div><div className="modal-actions"><button type="button" className="button button-secondary" onClick={()=>setShowCreate(false)}>Cancel</button><button type="submit" className="button button-primary"><Plus size={16}/>Create shipment</button></div></form></div>}
    </div>
  );
}
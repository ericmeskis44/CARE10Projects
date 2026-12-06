import { useMemo, useState, type FormEvent } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDownToLine,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Database,
  Gauge,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  X,
} from "lucide-react";

type Reading = {
  id: number;
  vehicle: string;
  model: string;
  temperature: number | null;
  battery: number | null;
  speed: number | null;
  received: string;
};

type Issue = {
  label: string;
  detail: string;
};

const startingReadings: Reading[] = [
  {
    id: 1,
    vehicle: "VH-001",
    model: "Delivery Van",
    temperature: 86,
    battery: 13.9,
    speed: 64,
    received: "10:42:18 AM",
  },
  {
    id: 2,
    vehicle: "VH-002",
    model: "Box Truck",
    temperature: 112,
    battery: 13.7,
    speed: 72,
    received: "10:41:52 AM",
  },
  {
    id: 3,
    vehicle: "VH-003",
    model: "Service Van",
    temperature: 91,
    battery: 14.1,
    speed: 48,
    received: "10:41:09 AM",
  },
  {
    id: 4,
    vehicle: "VH-004",
    model: "Delivery Van",
    temperature: null,
    battery: 13.8,
    speed: 51,
    received: "10:40:44 AM",
  },
  {
    id: 5,
    vehicle: "VH-005",
    model: "Pickup Truck",
    temperature: 88,
    battery: 9.4,
    speed: 83,
    received: "10:39:31 AM",
  },
  {
    id: 6,
    vehicle: "VH-006",
    model: "Box Truck",
    temperature: 94,
    battery: 13.6,
    speed: 0,
    received: "10:38:56 AM",
  },
  {
    id: 7,
    vehicle: "VH-007",
    model: "Service Van",
    temperature: 79,
    battery: 14.0,
    speed: 57,
    received: "10:38:11 AM",
  },
  {
    id: 8,
    vehicle: "VH-008",
    model: "Delivery Van",
    temperature: 103,
    battery: 13.5,
    speed: 69,
    received: "10:37:49 AM",
  },
  {
    id: 9,
    vehicle: "VH-009",
    model: "Pickup Truck",
    temperature: 87,
    battery: 13.8,
    speed: 46,
    received: "10:36:27 AM",
  },
  {
    id: 10,
    vehicle: "VH-010",
    model: "Box Truck",
    temperature: 90,
    battery: 13.9,
    speed: 61,
    received: "10:35:03 AM",
  },
  {
    id: 11,
    vehicle: "VH-011",
    model: "Delivery Van",
    temperature: 84,
    battery: 14.2,
    speed: 58,
    received: "10:34:41 AM",
  },
  {
    id: 12,
    vehicle: "VH-012",
    model: "Service Van",
    temperature: 96,
    battery: 13.7,
    speed: 74,
    received: "10:33:15 AM",
  },
];

function inspectReading(reading: Reading): Issue[] {
  const issues: Issue[] = [];

  if (reading.temperature === null) {
    issues.push({
      label: "Missing temperature",
      detail: "No engine temperature value was received.",
    });
  } else if (reading.temperature < 40 || reading.temperature > 110) {
    issues.push({
      label: "Temperature out of range",
      detail: `${reading.temperature}°C is outside the sample validation range of 40–110°C.`,
    });
  }

  if (reading.battery === null) {
    issues.push({
      label: "Missing battery voltage",
      detail: "No battery voltage value was received.",
    });
  } else if (reading.battery < 11.5 || reading.battery > 15.5) {
    issues.push({
      label: "Battery voltage out of range",
      detail: `${reading.battery.toFixed(1)} V is outside the sample validation range of 11.5–15.5 V.`,
    });
  }

  if (reading.speed === null) {
    issues.push({
      label: "Missing speed",
      detail: "No vehicle speed value was received.",
    });
  } else if (reading.speed < 0 || reading.speed > 160) {
    issues.push({
      label: "Speed out of range",
      detail: `${reading.speed} km/h is outside the sample validation range of 0–160 km/h.`,
    });
  }

  return issues;
}

function App() {
  const [readings, setReadings] = useState<Reading[]>(startingReadings);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [activeSection, setActiveSection] = useState("overview");
  const [selected, setSelected] = useState<Reading | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [formError, setFormError] = useState("");
  const [newVehicle, setNewVehicle] = useState("");
  const [newTemperature, setNewTemperature] = useState("");
  const [newBattery, setNewBattery] = useState("");
  const [newSpeed, setNewSpeed] = useState("");
  const [notice, setNotice] = useState("");
  const [lastChecked, setLastChecked] = useState("Just now");

  const enriched = useMemo(
    () =>
      readings.map((reading) => ({
        ...reading,
        issues: inspectReading(reading),
      })),
    [readings],
  );
  const issueCount = enriched.filter((item) => item.issues.length > 0).length;
  const validCount = readings.length - issueCount;

  const filtered = enriched.filter((item) => {
    const matchesSearch = `${item.vehicle} ${item.model}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "flagged"
        ? item.issues.length > 0
        : item.issues.length === 0);
    return matchesSearch && matchesFilter;
  });

  function navigate(section: string) {
    setActiveSection(section);

    if (section === "overview") {
      setFilter("all");
    } else if (section === "vehicles") {
      setFilter("all");
    } else if (section === "issues") {
      setFilter("flagged");
    }
  }

  function runValidation() {
    setLastChecked(
      new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
    );
    setNotice(
      `Validation complete. ${issueCount} of ${readings.length} vehicle records need attention.`,
    );
    window.setTimeout(() => setNotice(""), 4000);
  }

  function addReading(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const vehicleId = newVehicle.trim().toUpperCase();

    if (!vehicleId) {
      setFormError("Please enter a vehicle ID.");
      return;
    }

    const duplicate = readings.some(
      (item) => item.vehicle.toUpperCase() === vehicleId,
    );

    if (duplicate) {
      setFormError("This vehicle ID already exists. Please enter a unique ID.");
      return;
    }

    const numericFields = [
      { name: "Engine temperature", value: newTemperature },
      { name: "Battery voltage", value: newBattery },
      { name: "Vehicle speed", value: newSpeed },
    ];

    for (const field of numericFields) {
      if (field.value.trim() !== "" && !Number.isFinite(Number(field.value))) {
        setFormError(`${field.name} must be a valid number.`);
        return;
      }
    }

    const nextId = Math.max(...readings.map((item) => item.id), 0) + 1;

    const reading: Reading = {
      id: nextId,
      vehicle: vehicleId,
      model: "New vehicle",
      temperature: newTemperature.trim() === "" ? null : Number(newTemperature),
      battery: newBattery.trim() === "" ? null : Number(newBattery),
      speed: newSpeed.trim() === "" ? null : Number(newSpeed),
      received: new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      }),
    };

    setReadings((current) => [reading, ...current]);
    setShowAdd(false);
    setNewVehicle("");
    setNewTemperature("");
    setNewBattery("");
    setNewSpeed("");
    setFormError("");
    setNotice(`${reading.vehicle} was added and is included in validation.`);

    window.setTimeout(() => setNotice(""), 4000);
  }

  function exportCsv() {
    const rows = [
      [
        "Vehicle",
        "Model",
        "Received",
        "Temperature (C)",
        "Battery (V)",
        "Speed (km/h)",
        "Status",
        "Issue Count",
        "Issues",
      ],
      ...filtered.map((item) => [
        item.vehicle,
        item.model,
        item.received,
        item.temperature ?? "",
        item.battery ?? "",
        item.speed ?? "",
        item.issues.length ? "Needs attention" : "Valid",
        item.issues.length,
        item.issues.map((issue) => issue.label).join("; "),
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "vehicle-data-validation-report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    setNotice(`CSV report exported with ${filtered.length} vehicle records.`);
    window.setTimeout(() => setNotice(""), 4000);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Activity size={20} />
          </div>
          <div>
            <strong>VDC</strong>
            <span>VEHICLE DATA CHECKER</span>
          </div>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <button
          className={`nav-item ${activeSection === "overview" ? "active" : ""}`}
          onClick={() => navigate("overview")}
        >
          <Gauge size={18} /> Overview
        </button>

        <button
          className={`nav-item ${activeSection === "vehicles" ? "active" : ""}`}
          onClick={() => navigate("vehicles")}
        >
          <Truck size={18} /> Vehicle records
        </button>

        <button
          className={`nav-item ${activeSection === "issues" ? "active" : ""}`}
          onClick={() => navigate("issues")}
        >
          <AlertTriangle size={18} /> Data issues
          <span className="nav-count">{issueCount}</span>
        </button>

        <div className="sidebar-bottom">
          <div className="help-icon">
            <CircleHelp size={17} />
          </div>
          <div>
            <strong>Sample environment</strong>
            <span>Demonstration data only</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span>{" "}
            <strong>
              {activeSection === "issues"
                ? "Data issues"
                : activeSection === "vehicles"
                  ? "Vehicle records"
                  : "Overview"}
            </strong>
          </div>
          <div className="topbar-right">
            <span className="live-dot"></span> Sample data environment
            <div className="avatar">VD</div>
          </div>
        </header>

        <div className="page-wrap">
          <section className="page-heading">
            <div>
              <div className="eyebrow">FLEET DATA QUALITY</div>
              <h1>Vehicle data overview</h1>
              <p>
                Review incoming vehicle readings and identify records that may
                need attention.
              </p>
            </div>
            <button className="button button-primary" onClick={runValidation}>
              <ShieldCheck size={17} /> Run validation
            </button>
          </section>

          {notice && (
            <div className="notice">
              <CheckCircle2 size={17} />
              {notice}
              <button onClick={() => setNotice("")} aria-label="Dismiss">
                <X size={16} />
              </button>
            </div>
          )}

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total records</span>
                <div className="stat-icon blue">
                  <Database size={18} />
                </div>
              </div>
              <div className="stat-number">{readings.length}</div>
              <div className="stat-foot">Vehicle records in this sample</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Valid records</span>
                <div className="stat-icon green">
                  <CheckCircle2 size={18} />
                </div>
              </div>
              <div className="stat-number">{validCount}</div>
              <div className="stat-foot">
                <span className="green-text">
                  {readings.length
                    ? Math.round((validCount / readings.length) * 100)
                    : 0}
                  %
                </span>{" "}
                passed the checks
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Needs attention</span>
                <div className="stat-icon orange">
                  <AlertTriangle size={18} />
                </div>
              </div>
              <div className="stat-number">{issueCount}</div>
              <div className="stat-foot">
                <span className="orange-text">
                  {issueCount
                    ? "Review flagged readings"
                    : "No issues detected"}
                </span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Last validation</span>
                <div className="stat-icon purple">
                  <Activity size={18} />
                </div>
              </div>
              <div className="stat-number time-stat">{lastChecked}</div>
              <div className="stat-foot">Local validation time</div>
            </div>
          </section>

          <section className="content-card">
            <div className="card-heading">
              <div>
                <h2>Vehicle readings</h2>
                <p>Review each vehicle's latest sample sensor values.</p>
              </div>
              <div className="heading-actions">
                <button className="button button-outline" onClick={exportCsv}>
                  <ArrowDownToLine size={16} /> Export CSV
                </button>
                <button
                  className="button button-primary"
                  onClick={() => setShowAdd(true)}
                >
                  + Add reading
                </button>
              </div>
            </div>

            <div className="table-toolbar">
              <div className="search-box">
                <Search size={16} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search vehicle ID or type..."
                />
              </div>
              <div className="filter-wrap">
                <SlidersHorizontal size={15} />
                <select
                  value={filter}
                  onChange={(event) => setFilter(event.target.value)}
                  aria-label="Filter records"
                >
                  <option value="all">All records</option>
                  <option value="valid">Valid only</option>
                  <option value="flagged">Needs attention</option>
                </select>
                <ChevronDown size={14} />
              </div>
              <span className="result-count">
                Showing {filtered.length} of {readings.length}
              </span>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>VEHICLE</th>
                    <th>ENGINE TEMP.</th>
                    <th>BATTERY</th>
                    <th>SPEED</th>
                    <th>DATA STATUS</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="vehicle-cell">
                          <div className="vehicle-icon">
                            <Truck size={17} />
                          </div>
                          <div>
                            <strong>{item.vehicle}</strong>
                            <span>{item.model}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        {item.temperature === null ? (
                          <span className="missing-value">Missing</span>
                        ) : (
                          <span
                            className={
                              item.temperature > 110 || item.temperature < 40
                                ? "bad-value"
                                : ""
                            }
                          >
                            {item.temperature}°C
                          </span>
                        )}
                      </td>
                      <td>
                        {item.battery === null ? (
                          <span className="missing-value">Missing</span>
                        ) : (
                          <span
                            className={
                              item.battery > 15.5 || item.battery < 11.5
                                ? "bad-value"
                                : ""
                            }
                          >
                            {item.battery.toFixed(1)} V
                          </span>
                        )}
                      </td>
                      <td>
                        {item.speed === null ? (
                          <span className="missing-value">Missing</span>
                        ) : (
                          <span>{item.speed} km/h</span>
                        )}
                      </td>
                      <td>
                        {item.issues.length ? (
                          <span className="status-pill flagged">
                            <i /> {item.issues.length}{" "}
                            {item.issues.length === 1 ? "issue" : "issues"}
                          </span>
                        ) : (
                          <span className="status-pill valid">
                            <i /> Valid
                          </span>
                        )}
                      </td>
                      <td>
                        <button
                          className="view-button"
                          onClick={() => setSelected(item)}
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={6} className="empty-state">
                        No vehicle records match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <span>Validation rules use illustrative sample ranges.</span>
              <span>{readings.length} records total</span>
            </div>
          </section>

          <section className="bottom-grid">
            <div className="content-card chart-card">
              <div className="card-heading">
                <div>
                  <h2>Data quality summary</h2>
                  <p>Current validation results</p>
                </div>
                <span className="mini-tag">LIVE SAMPLE</span>
              </div>

              <div className="quality-row">
                <div className="quality-label">
                  <span>Valid records</span>
                  <strong>{validCount}</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill good-fill"
                    style={{
                      width: `${readings.length ? (validCount / readings.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div className="quality-row">
                <div className="quality-label">
                  <span>Flagged records</span>
                  <strong>{issueCount}</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill issue-fill"
                    style={{
                      width: `${readings.length ? (issueCount / readings.length) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div className="quality-legend">
                <span>
                  <i className="legend-good" /> Valid
                </span>
                <span>
                  <i className="legend-issue" /> Needs attention
                </span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <CircleHelp size={19} />
              </div>
              <div>
                <h3>About these checks</h3>
                <p>
                  This prototype uses sample validation ranges to demonstrate
                  how missing and out-of-range readings can be identified. The
                  ranges are not manufacturer specifications or a substitute for
                  vehicle diagnostics.
                </p>
              </div>
            </div>
          </section>

          <footer className="page-footer">
            <span>
              Vehicle Data Checker <b>•</b> Portfolio prototype
            </span>
            <span>All vehicle and sensor readings are simulated.</span>
          </footer>
        </div>
      </main>

      {selected && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div className="modal">
            <div className="modal-header">
              <div>
                <span className="eyebrow">VEHICLE RECORD</span>
                <h2>{selected.vehicle}</h2>
              </div>
              <button
                className="icon-button"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            <div className="detail-grid">
              <div>
                <span>Vehicle type</span>
                <strong>{selected.model}</strong>
              </div>
              <div>
                <span>Received</span>
                <strong>{selected.received}</strong>
              </div>
              <div>
                <span>Engine temperature</span>
                <strong>
                  {selected.temperature === null
                    ? "Missing"
                    : `${selected.temperature}°C`}
                </strong>
              </div>
              <div>
                <span>Battery voltage</span>
                <strong>
                  {selected.battery === null
                    ? "Missing"
                    : `${selected.battery.toFixed(1)} V`}
                </strong>
              </div>
              <div>
                <span>Vehicle speed</span>
                <strong>
                  {selected.speed === null
                    ? "Missing"
                    : `${selected.speed} km/h`}
                </strong>
              </div>
              <div>
                <span>Overall status</span>
                <strong
                  className={
                    inspectReading(selected).length
                      ? "orange-text"
                      : "green-text"
                  }
                >
                  {inspectReading(selected).length
                    ? "Needs attention"
                    : "Valid"}
                </strong>
              </div>
            </div>

            <div className="issues-panel">
              <h3>Validation results</h3>
              {inspectReading(selected).length ? (
                inspectReading(selected).map((issue, index) => (
                  <div className="issue-detail" key={index}>
                    <AlertTriangle size={17} />
                    <div>
                      <strong>{issue.label}</strong>
                      <span>{issue.detail}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-issues">
                  <CheckCircle2 size={18} /> No validation issues found for this
                  record.
                </div>
              )}
            </div>

            <button
              className="button button-primary modal-done"
              onClick={() => setSelected(null)}
            >
              Close details
            </button>
          </div>
        </div>
      )}

      {showAdd && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowAdd(false);
          }}
        >
          <form className="modal add-modal" onSubmit={addReading}>
            <div className="modal-header">
              <div>
                <span className="eyebrow">NEW SAMPLE</span>
                <h2>Add vehicle reading</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setShowAdd(false)}
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>

            <label>
              Vehicle ID
              <input
                required
                value={newVehicle}
                onChange={(event) => setNewVehicle(event.target.value)}
                placeholder="e.g. VH-013"
              />
            </label>

            <div className="form-grid">
              <label>
                Engine temperature (°C)
                <input
                  type="number"
                  step="any"
                  value={newTemperature}
                  onChange={(event) => setNewTemperature(event.target.value)}
                  placeholder="e.g. 88"
                />
              </label>
              <label>
                Battery voltage (V)
                <input
                  type="number"
                  step="any"
                  value={newBattery}
                  onChange={(event) => setNewBattery(event.target.value)}
                  placeholder="e.g. 13.8"
                />
              </label>
              <label>
                Speed (km/h)
                <input
                  type="number"
                  step="any"
                  value={newSpeed}
                  onChange={(event) => setNewSpeed(event.target.value)}
                  placeholder="e.g. 60"
                />
              </label>
            </div>

            <p className="form-hint">
              Leave a sensor field blank to test missing-data validation.
            </p>

            {formError && (
              <div className="notice">
                <AlertTriangle size={17} />
                {formError}
              </div>
            )}
            <div className="modal-actions">
              <button
                type="button"
                className="button button-outline"
                onClick={() => setShowAdd(false)}
              >
                Cancel
              </button>
              <button type="submit" className="button button-primary">
                Add and validate
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;

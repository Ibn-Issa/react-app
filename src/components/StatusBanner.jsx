import { useState } from "react";

function StatusBanner() {
  const [status, setStatus] = useState("");

  return (
    <div className="card p-4 shadow-sm text-center">
      <h4 className="mb-3">Action Status</h4>

      <div className="btn-group mb-3">
        <button
          className="btn btn-success"
          onClick={() => setStatus("success")}
        >
          Mark Success
        </button>
        <button className="btn btn-danger" onClick={() => setStatus("danger")}>
          Mark Error
        </button>
        <button className="btn btn-info" onClick={() => setStatus("info")}>
          Show Info
        </button>
        <button className="btn btn-success" onClick={() => setStatus("")}>
          Clear
        </button>
      </div>

      {status && (
        <div className={`alert alert-${status}`}>
            {status === "success" && "Operation completed successfully"}
            {status === "danger" && "Something went wrong, please try again"}
            {status === "info" && "This is an info alert"}
        </div>
      )}
    </div>
  );
}

export default StatusBanner;

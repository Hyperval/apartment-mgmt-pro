import { useState, useEffect } from "react";
import supabase from "./supabase";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SectionHeader from "./components/SectionHeader";
import ResidentCard from "./components/ResidentCard";
import MaintenanceCard from "./components/MaintenanceCard";
import NoticeCard from "./components/NoticeCard";
import FacilityCard from "./components/FacilityCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  var [residents, setResidents] = useState([]);
  var [requests, setRequests] = useState([]);
  var [notices, setNotices] = useState([]);
  var [facilities, setFacilities] = useState([]);
  var [loading, setLoading] = useState(true);
  var [toast, setToast] = useState("");

  useEffect(function () {
    fetchResidents();
    fetchRequests();
    fetchNotices();
    fetchFacilities();
  }, []);

  function fetchResidents() {
    supabase
      .from("residents")
      .select("*")
      .order("id", { ascending: true })
      .then(function (result) {
        if (result.error) {
          console.error("Error fetching residents:", result.error);
        } else {
          setResidents(result.data);
        }
      });
  }

  function fetchRequests() {
    supabase
      .from("maintenance_requests")
      .select("*")
      .order("id", { ascending: true })
      .then(function (result) {
        if (result.error) {
          console.error("Error fetching requests:", result.error);
        } else {
          setRequests(result.data);
        }
        setLoading(false);
      });
  }

  function fetchNotices() {
    supabase
      .from("notices")
      .select("*")
      .order("id", { ascending: true })
      .then(function (result) {
        if (result.error) {
          console.error("Error fetching notices:", result.error);
        } else {
          setNotices(result.data);
        }
      });
  }

  function fetchFacilities() {
    supabase
      .from("facilities")
      .select("*")
      .order("id", { ascending: true })
      .then(function (result) {
        if (result.error) {
          console.error("Error fetching facilities:", result.error);
        } else {
          setFacilities(result.data);
        }
      });
  }

  function showToast(text) {
    setToast(text);
    setTimeout(function () {
      setToast("");
    }, 3000);
  }

  function handleResolve(request) {
    if (request.resolved) {
      showToast("This request is already resolved");
      return;
    }

    supabase
      .from("maintenance_requests")
      .update({ resolved: true })
      .eq("id", request.id)
      .then(function (result) {
        if (result.error) {
          showToast("Failed to resolve: " + result.error.message);
          return;
        }
        showToast("Resolved: " + request.issue + " (Flat " + request.flat + ")");
        fetchRequests();
      });
  }

  var resolvedRequests = requests.filter(function (r) {
    return r.resolved === true;
  });

  var pendingRequests = requests.filter(function (r) {
    return r.resolved !== true;
  });

  return (
    <div className="app">
      <Navbar totalResolved={resolvedRequests.length} />

      <Hero
        totalResidents={residents.length}
        totalPending={pendingRequests.length}
        totalFacilities={facilities.length}
        latestNotice={notices[0]}
      />

      <div className="container">
        <div className="stats">
          <div className="stat">
            <h3>{residents.length}</h3>
            <p>Residents</p>
          </div>
          <div className="stat">
            <h3>{pendingRequests.length}</h3>
            <p>Open Requests</p>
          </div>
          <div className="stat">
            <h3>{resolvedRequests.length}</h3>
            <p>Resolved</p>
          </div>
          <div className="stat">
            <h3>{facilities.length}</h3>
            <p>Facilities</p>
          </div>
        </div>
      </div>

      <section id="residents" className="section">
        <div className="container">
          <SectionHeader
            number="01"
            title="Residents Directory"
            subtitle="Everyone registered in the apartment complex"
          />
          {loading ? (
            <p className="loading">Loading...</p>
          ) : (
            <div className="card-grid">
              {residents.map(function (resident, index) {
                return <ResidentCard key={resident.id} resident={resident} index={index} />;
              })}
            </div>
          )}
        </div>
      </section>

      <section id="maintenance" className="section section-alt">
        <div className="container">
          <SectionHeader
            number="02"
            title="Maintenance Requests"
            subtitle="Track issues raised by residents and mark them resolved"
          />
          {loading ? (
            <p className="loading">Loading...</p>
          ) : (
            <div className="card-grid">
              {requests.map(function (request, index) {
                return (
                  <MaintenanceCard
                    key={request.id}
                    request={request}
                    onResolve={handleResolve}
                    isResolved={request.resolved}
                    index={index}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section id="resolved" className="section">
        <div className="container">
          <SectionHeader
            number="03"
            title="Resolved Requests"
            subtitle="History of completed maintenance work"
          />
          {resolvedRequests.length === 0 ? (
            <p className="empty-state">No resolved requests yet. Mark a request as resolved above.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Flat</th>
                    <th>Issue</th>
                    <th>Date</th>
                    <th>Priority</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {resolvedRequests.map(function (r) {
                    return (
                      <tr key={r.id}>
                        <td className="cell-strong">{r.flat}</td>
                        <td>{r.issue}</td>
                        <td>{r.date}</td>
                        <td>
                          <span className={"pill priority-" + r.priority.toLowerCase()}>{r.priority}</span>
                        </td>
                        <td>
                          <span className="pill pill-done">Completed</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <section id="notices" className="section section-alt">
        <div className="container">
          <SectionHeader
            number="04"
            title="Notice Board"
            subtitle="Announcements from the management and committees"
          />
          <div className="notice-grid">
            {notices.map(function (notice, index) {
              return <NoticeCard key={notice.id} notice={notice} index={index} />;
            })}
          </div>
        </div>
      </section>

      <section id="facilities" className="section">
        <div className="container">
          <SectionHeader
            number="05"
            title="Facilities"
            subtitle="Amenities available inside the complex"
          />
          <div className="card-grid">
            {facilities.map(function (facility, index) {
              return <FacilityCard key={facility.id} facility={facility} index={index} />;
            })}
          </div>
        </div>
      </section>

      <Footer />

      {toast !== "" ? <div className="toast">{toast}</div> : null}
    </div>
  );
}

export default App;

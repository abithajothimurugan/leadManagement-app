import React, { useEffect, useState } from "react";
import { getLeads } from "../services/api";
import { useNavigate } from "react-router-dom";

const LeadList = () => {
    const [search, setSearch] = useState("");
    const [sourceFilter, setSourceFilter] = useState("");
    const [leads, setLeads] = useState([]);

    const navigate = useNavigate();

    const fetchAll = async () => {
        try {
            const res = await getLeads();
            setLeads(res.data.data);
        } catch (err) {
            console.log("Error fetching leads", err);
        }
    };

    useEffect(() => {
        fetchAll();

        const interval = setInterval(() => {
            fetchAll();
        }, 3000); 

        return () => clearInterval(interval); 
    }, []);


  
    const filteredLeads = leads.filter((lead) => {
        const name = (lead.name || lead.Name || "").toLowerCase();
        const leadSource = (lead.source || "").toLowerCase();
        const searchValue = search.toLowerCase();
        const sourceValue = sourceFilter.toLowerCase();

        return (
            name.includes(searchValue) &&
            (sourceValue === "" || leadSource === sourceValue)
        );
    });

    return (
        <div className="LeadList-container">
            <div className="Leadlist-header">
                <h3>Lead List</h3>
            </div>

            <div className="filters">
                <input
                    type="search"
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={sourceFilter}
                    onChange={(e) => setSourceFilter(e.target.value)}
                >
                    <option value="">All Sources</option>
                    <option value="Website">Website</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Referral">Referral</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            <div className="table-responsive">
                <table className="lead-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Source</th>
                            <th>Created Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredLeads.length > 0 ? (
                            filteredLeads.map((lead) => (
                                <tr key={lead._id}>
                                    <td>{lead.name || lead.Name}</td>
                                    <td>{lead.email}</td>
                                    <td>{lead.source}</td>
                                    <td>
                                        {lead.createdAt
                                            ? new Date(lead.createdAt).toLocaleDateString()
                                            : "-"}
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => navigate(`/${lead._id}`)}
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" style={{ textAlign: "center" }}>
                                    No Leads Found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeadList;


import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSingleLead } from "../services/api";

const LeadDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [lead, setLead] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchLead = async () => {
        try {
            const res = await getSingleLead(id);
            setLead(res.data.data);
        } catch (err) {
            console.log("Error fetching lead", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLead();
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (!lead) return <p>Lead not found</p>;

    return (
        <div className="lead-detail-container">
            <h2>Lead Details</h2>

            <div><strong>Name:</strong> {lead.name}</div>
            <div><strong>Email:</strong> {lead.email}</div>
            <div><strong>Phone:</strong> {lead.phone || "-"}</div>
            <div><strong>Company:</strong> {lead.company || "-"}</div>
            <div><strong>Message:</strong> {lead.message || "-"}</div>
            <div><strong>Source:</strong> {lead.source || "-"}</div>
            <div>
                <strong>Created At:</strong>{" "}
                {lead.createdAt
                    ? new Date(lead.createdAt).toLocaleString()
                    : "-"}
            </div>

            <button onClick={() => navigate(-1)}>Back</button>
        </div>
    );
};

export default LeadDetail;

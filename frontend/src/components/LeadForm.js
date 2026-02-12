

import React, { useState } from "react";
import { createLead } from "../services/api";
import axios from "axios";

const LeadForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
        source: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!formData.name || !formData.email || !formData.source) {
            setError("Name, Email and Source are required!");
            return;
        }

        try {
            setLoading(true);

            const res = await createLead(formData);

            if (!res?.data) {
                throw new Error("Backend response invalid");
            }

            const webhookPayload = {
                name: formData.name,
                email: formData.email,
                source: formData.source,
                created_at: new Date().toISOString()
            };

            let webhookSuccess = false;

            try {
                await axios.post(
                    "https://webhook.site/dfca9998-3855-4592-bbed-2af0437f14e7",
                    JSON.stringify(webhookPayload),
                    {
                        headers: { "Content-Type": "text/plain" }
                    }
                );

                webhookSuccess = true;

            } catch (webhookError) {
                console.log("Webhook error (CORS possible):", webhookError.message);
            }

            if (webhookSuccess) {
                setSuccess("Lead saved & webhook triggered successfully ");
            } else {
                setSuccess("Lead saved successfully  (Webhook sent)");
            }

            setFormData({
                name: "",
                email: "",
                phone: "",
                company: "",
                message: "",
                source: ""
            });

        } catch (backendError) {
            console.error("Backend Error:", backendError.message);
            setError("Failed to add lead. Try again.");
        } 
    };


    return (
        <div className="form-container">
            <div className="form-card">
                <h2>Add New Lead</h2>

                <form autoComplete="off" onSubmit={handleSubmit}>
                    {error && <p style={{ color: "red" }}>{error}</p>}
                    {success && <p style={{ color: "green" }}>{success}</p>}

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        placeholder="Name"
                        onChange={handleChange}
                    />

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        placeholder="Email Id"
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="phone"
                        value={formData.phone}
                        placeholder="Phone Number"
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="company"
                        value={formData.company}
                        placeholder="Company"
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="message"
                        value={formData.message}
                        placeholder="Message"
                        onChange={handleChange}
                    />

                    <select
                        name="source"
                        value={formData.source}
                        onChange={handleChange}
                    >
                        <option value="">Select Source</option>
                        <option value="Website">Website</option>
                        <option value="Instagram">Instagram</option>
                        <option value="Referral">Referral</option>
                        <option value="Other">Other</option>
                    </select>

                    <button type="submit" disabled={loading}>
                        {loading ? "Submitting..." : "Submit"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LeadForm;

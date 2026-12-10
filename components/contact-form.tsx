"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, User, Building, Phone, MessageSquare } from "lucide-react";
import { ConfirmationScreen } from "./confirmation-screen";

const inputStyle = {
  width: "100%",
  padding: "0.75rem 0.75rem 0.75rem 2.75rem",
  background: "rgba(14,14,22,0.9)",
  border: "1px solid rgba(0,229,255,0.2)",
  color: "#F0F2F5",
  fontFamily: "'Barlow', sans-serif",
  fontSize: "0.9rem",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

const labelStyle = {
  display: "block",
  fontFamily: "'Share Tech Mono', monospace",
  fontSize: "0.65rem",
  letterSpacing: "0.15em",
  textTransform: "uppercase" as const,
  color: "rgba(0,229,255,0.75)",
  marginBottom: "0.5rem",
};

const iconStyle = {
  position: "absolute" as const,
  left: "0.75rem",
  top: "50%",
  transform: "translateY(-50%)",
  color: "rgba(0,229,255,0.5)",
};

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    companyName: "",
    phone: "",
    serviceInterest: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [leadScore, setLeadScore] = useState<string | undefined>(undefined);
  const [error, setError] = useState("");
  const [focused, setFocused] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Failed to submit form");

      // Capture score for personalized confirmation
      setLeadScore(data.leadScore);
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getFocusBorder = (field: string) => ({
    ...inputStyle,
    borderColor: focused === field ? "var(--cyan)" : "rgba(0,229,255,0.2)",
    boxShadow: focused === field ? "0 0 12px rgba(0,229,255,0.1)" : "none",
  });

  // ─── After submission: show the animated confirmation screen ───
  if (submitted) {
    return (
      <ConfirmationScreen
        name={formData.name || "Operator"}
        leadScore={leadScore}
      />
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
    >
      {error && (
        <div
          style={{
            padding: "1rem",
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.3)",
            fontFamily: "'Barlow', sans-serif",
            fontSize: "0.9rem",
            color: "#ef4444",
          }}
        >
          {error}
        </div>
      )}

      {/* Name + Email row */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
      >
        <div>
          <label htmlFor="name" style={labelStyle}>
            Name *
          </label>
          <div style={{ position: "relative" }}>
            <User size={15} style={iconStyle} />
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name"
              onFocus={() => setFocused("name")}
              onBlur={() => setFocused("")}
              style={getFocusBorder("name")}
            />
          </div>
        </div>
        <div>
          <label htmlFor="email" style={labelStyle}>
            Email *
          </label>
          <div style={{ position: "relative" }}>
            <Mail size={15} style={iconStyle} />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your@email.com"
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused("")}
              style={getFocusBorder("email")}
            />
          </div>
        </div>
      </div>

      {/* Company + Phone row */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
      >
        <div>
          <label htmlFor="companyName" style={labelStyle}>
            Company
          </label>
          <div style={{ position: "relative" }}>
            <Building size={15} style={iconStyle} />
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Your company"
              onFocus={() => setFocused("company")}
              onBlur={() => setFocused("")}
              style={getFocusBorder("company")}
            />
          </div>
        </div>
        <div>
          <label htmlFor="phone" style={labelStyle}>
            Phone
          </label>
          <div style={{ position: "relative" }}>
            <Phone size={15} style={iconStyle} />
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (305) 000-0000"
              onFocus={() => setFocused("phone")}
              onBlur={() => setFocused("")}
              style={getFocusBorder("phone")}
            />
          </div>
        </div>
      </div>

      {/* Service Interest */}
      <div>
        <label htmlFor="serviceInterest" style={labelStyle}>
          Operation of Interest
        </label>
        <select
          id="serviceInterest"
          name="serviceInterest"
          value={formData.serviceInterest}
          onChange={handleChange}
          onFocus={() => setFocused("service")}
          onBlur={() => setFocused("")}
          style={{
            ...getFocusBorder("service"),
            paddingLeft: "0.75rem",
            appearance: "none",
            cursor: "pointer",
          }}
        >
          <option value="" style={{ background: "#0a0a0f" }}>
            Select an operation
          </option>
          <option value="Astra Orion Pi" style={{ background: "#0a0a0f" }}>
            Astra Orion Pi — Swarm Intelligence
          </option>
          <option
            value="Autonomous Business Systems"
            style={{ background: "#0a0a0f" }}
          >
            Autonomous Business Systems
          </option>
          <option
            value="Precision Digital Architecture"
            style={{ background: "#0a0a0f" }}
          >
            Precision Digital Architecture
          </option>
          <option
            value="Algorithmic Growth Engines"
            style={{ background: "#0a0a0f" }}
          >
            Algorithmic Growth Engines
          </option>
          <option
            value="Cinematic Narrative Swarms"
            style={{ background: "#0a0a0f" }}
          >
            Cinematic Narrative Swarms
          </option>
          <option
            value="Phygital Architecture"
            style={{ background: "#0a0a0f" }}
          >
            Phygital Asset Architecture
          </option>
          <option value="Other" style={{ background: "#0a0a0f" }}>
            Other
          </option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" style={labelStyle}>
          Project Brief *
        </label>
        <div style={{ position: "relative" }}>
          <MessageSquare
            size={15}
            style={{ ...iconStyle, top: "1rem", transform: "none" }}
          />
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            placeholder="Tell us what you're building, what's broken, or what you need to dominate..."
            onFocus={() => setFocused("message")}
            onBlur={() => setFocused("")}
            style={{
              ...getFocusBorder("message"),
              paddingTop: "0.75rem",
              resize: "vertical",
              minHeight: 120,
            }}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold"
        style={{
          width: "100%",
          justifyContent: "center",
          opacity: loading ? 0.6 : 1,
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? (
          "Transmitting..."
        ) : (
          <>
            <Send size={15} />
            Submit Brief
          </>
        )}
      </button>
    </motion.form>
  );
}

"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import JobCard from "@/components/JobCard";

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] =
    useState("");

  const [form, setForm] = useState({
    title: "",
    location: "",
    type: "",
  });

  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  async function fetchJobs() {
    try {
      const res = await axios.get(
        "http://localhost:3001/jobs"
      );

      setJobs(res.data);
    } catch (err) {
      setError("Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    const newErrors: any = {};

    if (form.title.length < 3) {
      newErrors.title =
        "Title must be at least 3 characters";
    }

    if (form.location.length < 2) {
      newErrors.location =
        "Location must be at least 2 characters";
    }

    if (!form.type) {
      newErrors.type =
        "Please select job type";
    }

    setErrors(newErrors);

    if (
      Object.keys(newErrors).length > 0
    ) {
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:3001/jobs",
        form
      );

      setJobs((prev) => [
        res.data,
        ...prev,
      ]);

      setForm({
        title: "",
        location: "",
        type: "",
      });

      setErrors({});
    } catch (err) {
      alert("Failed to add job");
    }
  }

  const filteredJobs = jobs.filter(
    (job) =>
      job.title
        .toLowerCase()
        .includes(
          debouncedSearch.toLowerCase()
        ) ||
      job.location
        .toLowerCase()
        .includes(
          debouncedSearch.toLowerCase()
        )
  );

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Job Listings</h1>

      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <br />
      <br />

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Job Title"
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value,
            })
          }
        />

        {errors.title && (
          <p>{errors.title}</p>
        )}

        <br />

        <input
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={(e) =>
            setForm({
              ...form,
              location: e.target.value,
            })
          }
        />

        {errors.location && (
          <p>{errors.location}</p>
        )}

        <br />

        <select
          value={form.type}
          onChange={(e) =>
            setForm({
              ...form,
              type: e.target.value,
            })
          }
        >
          <option value="">
            Select Type
          </option>
          <option value="Full-Time">
            Full-Time
          </option>
          <option value="Part-Time">
            Part-Time
          </option>
          <option value="Contract">
            Contract
          </option>
        </select>

        {errors.type && (
          <p>{errors.type}</p>
        )}

        <br />
        <br />

        <button type="submit">
          Add Job
        </button>
      </form>

      <hr />

      {filteredJobs.length === 0 ? (
        <p>No jobs found</p>
      ) : (
        filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
          />
        ))
      )}
    </div>
  );
}
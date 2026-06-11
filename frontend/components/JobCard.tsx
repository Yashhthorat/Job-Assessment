type Props = {
  job: any;
};

export default function JobCard({
  job,
}: Props) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "16px",
        marginBottom: "12px",
        borderRadius: "8px",
      }}
    >
      <h3>{job.title}</h3>

      <p>
        Location: {job.location}
      </p>

      <p>
        Type: {job.type}
      </p>

      <p>
        Posted:{" "}
        {job.postedAt
          ? new Date(
              job.postedAt
            ).toLocaleDateString()
          : "Today"}
      </p>
    </div>
  );
}
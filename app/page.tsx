export default function Home() {
  const courses = [
    { name: "Advanced React Patterns", progress: 75 },
    { name: "Next.js Mastery", progress: 50 },
    { name: "TypeScript Pro", progress: 85 },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#111827",
        color: "white",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>
        Welcome Back, Student 👋
      </h1>

      <div
        style={{
          background: "#2563eb",
          padding: "25px",
          borderRadius: "15px",
          marginBottom: "30px",
        }}
      >
        <h2>Daily Learning Streak</h2>
        <h1>15 🔥</h1>
        <p>Keep learning every day</p>
      </div>

      <h2>Courses Progress</h2>

      {courses.map((course) => (
        <div
          key={course.name}
          style={{
            background: "#1f2937",
            padding: "20px",
            marginTop: "15px",
            borderRadius: "10px",
          }}
        >
          <h3>{course.name}</h3>

          <div
            style={{
              width: "100%",
              height: "10px",
              background: "#374151",
              borderRadius: "10px",
            }}
          >
            <div
              style={{
                width: `${course.progress}%`,
                height: "10px",
                background: "#22c55e",
                borderRadius: "10px",
              }}
            />
          </div>

          <p style={{ marginTop: "10px" }}>
            {course.progress}% Complete
          </p>
        </div>
      ))}
    </div>
  );
}
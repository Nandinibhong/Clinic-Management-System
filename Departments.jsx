import React from "react";
const Departments = () => {
  const departmentsArray = [
    { name: "Pediatrics", imageUrl: "/departments/pedia.jpg" },
    { name: "Orthopedics", imageUrl: "/departments/ortho.jpg" },
    { name: "Cardiology", imageUrl: "/departments/cardio.jpg" },
    { name: "Neurology", imageUrl: "/departments/neuro.jpg" },
    { name: "Oncology", imageUrl: "/departments/onco.jpg" },
    { name: "Radiology", imageUrl: "/departments/radio.jpg" },
    { name: "Physical Therapy", imageUrl: "/departments/therapy.jpg" },
    { name: "Dermatology", imageUrl: "/departments/derma.jpg" },
    { name: "ENT", imageUrl: "/departments/ent.jpg" },
  ];
  return (
    <div className="container departments">
      <h2>Departments</h2>
      <div
        className="departments-grid"
        style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}
      >
        {departmentsArray.map((dept, index) => (
          <div
            key={index}
            className="department-card"
            style={{
              flex: "1 1 200px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "10px",
              textAlign: "center",
            }}
          >
            <img
              src={dept.imageUrl}
              alt={dept.name}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
            <h3 style={{ marginTop: "10px" }}>{dept.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Departments;

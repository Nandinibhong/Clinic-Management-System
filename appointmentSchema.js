import mongoose from "mongoose";
const appointmentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minLength: [3, "First name must contain at least 3 characters"],
  },
  lastName: {
    type: String,
    required: true,
    minLength: [3, "Last name must contain at least 3 characters"],
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
    minLength: [10, "Phone number must contain at least 10 digits"],
    maxLength: [10, "Phone number must contain at most 10 digits"],
  },
  nic: {
    type: String,
    required: true,
    minLength: [12, "NIC must contain at least 12 digits"],
    maxLength: [12, "NIC must contain at most 12 digits"],
  },
  dob: {
    type: Date,
    required: [true, "Dob is required"],
  },
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female"],
  },
  appointment_date: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
  },
  doctor: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
  },
  hasVisited: {
    type: Boolean,
    default: false,
  },
  doctorId: {
    type: mongoose.Schema.ObjectId,
    required: true,
    ref: "User",
  },
  patientId: {
    type: mongoose.Schema.ObjectId,
    required: true,
    ref: "User",
  },
  address: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["Pending", "Accepted", "Rejected"],
    default: "Pending",
  },
});
const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;

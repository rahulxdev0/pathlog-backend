// models/Permission.js
import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema({
  module: {
    type: String, // e.g. users, reports, appointments
    required: true
  },
  action: {
    type: String, // create, view, update, delete
    required: true
  }
}, { timestamps: true });

permissionSchema.index({ module: 1, action: 1 }, { unique: true });

export default mongoose.model("Permission", permissionSchema);

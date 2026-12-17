const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  billNo: { type: String, required: true, index: true },
  entryType: { type: String, enum: ['New', 'Repeat', 'Warranty'], default: 'New' },
  branch: { type: String, default: 'Optics India', index: true },
  date: { type: Date, default: Date.now },
  
  // Customer Details
  customer: {
    mrdNo: String,
    name: String,
    phone: String,
    address: String,
    age: Number,
    gender: String,
    drName: String,
    orderTakenBy: String,
    note: String
  },

  // Optical Prescription Parameters
  prescription: {
    rightEye: {
      sph: { type: String, default: 'plano' },
      cyl: { type: String, default: '-' },
      axis: { type: String, default: '-' },
      add: { type: String, default: '-' },
      va: { type: String, default: '6/6' }
    },
    leftEye: {
      sph: { type: String, default: 'plano' },
      cyl: { type: String, default: '-' },
      axis: { type: String, default: '-' },
      add: { type: String, default: '-' },
      va: { type: String, default: '6/6' }
    },
    pd: { type: String, default: '' },
    ri: { type: String, default: '1.56' }
  },

  // Items Purchased
  lens: {
    type: { type: String, default: '' },
    coating: { type: String, default: '' },
    brand: { type: String, default: '' },
    warranty: { type: String, default: '' },
    qty: { type: Number, default: 0 },
    price: { type: Number, default: 0 }
  },
  frame: {
    type: { type: String, default: '' },
    brand: { type: String, default: '' },
    warranty: { type: String, default: '' },
    qty: { type: Number, default: 0 },
    price: { type: Number, default: 0 }
  },


  // Financial Calculations
  totalAmount: { type: Number, default: 0 },
  discountAmount: { type: Number, default: 0 },
  referralDiscount: { type: Number, default: 0 },
  netAmount: { type: Number, default: 0 },
  payMode: { type: String, enum: ['CASH', 'CARD', 'UPI', 'ONLINE', 'BANK_TRANSFER'], default: 'CASH' },
  onlinePayAmount: { type: Number, default: 0 },
  advanceAmount: { type: Number, default: 0 },
  balanceAmount: { type: Number, default: 0 },
  
  // Wallet & Referral Tracking
  referrerMrd: { type: String, default: '' },
  referrerPhone: { type: String, default: '' },
  referrerName: { type: String, default: '' },
  walletRedeemed: { type: Number, default: 0 },
  cashbackEarned: { type: Number, default: 0 },

  // Logistics
  deliveryDate: { type: Date },
  reminderDate: { type: Date },
  deliveryStatus: { type: String, enum: ['Pending', 'Ready', 'Delivered'], default: 'Pending' },
  deliveryAmount: { type: Number, default: 0 },

  // Follow-Up Tracking
  followUpStatus: { type: String, enum: ['Pending', 'Sent', 'Contacted', 'Completed'], default: 'Pending' },
  followUpDetails: {
    serviceSentAt: { type: Date },
    feedbackSentAt: { type: Date },
    eyeCheckSentAt: { type: Date },
    lastContactedAt: { type: Date }
  },

  smsSent: { type: Boolean, default: false }
}, { timestamps: true });

// Ensure branch normalization & continuous 3-digit serial format (e.g., 001, 002... 010... 999, 1000...)
billSchema.pre('validate', function (next) {
  this.branch = (typeof this.branch === 'string' && this.branch.trim()) ? this.branch.trim() : 'Optics India';
  if (this.billNo !== undefined && this.billNo !== null) {
    const num = parseInt(String(this.billNo).replace(/\D/g, ''), 10);
    if (!isNaN(num) && num > 0) {
      this.billNo = String(num).padStart(3, '0');
    }
  }
  next();
});

// Per-branch unique bill number sequence (Optics India: 001..N, Ayncare: 001..N independently)
billSchema.index({ branch: 1, billNo: 1 }, { unique: true });

// Query performance indexes for high-throughput lookups and sorting
billSchema.index({ 'customer.phone': 1 });
billSchema.index({ 'customer.mrdNo': 1 });
billSchema.index({ date: -1 });
billSchema.index({ deliveryStatus: 1, date: -1 });
billSchema.index({ followUpStatus: 1 });
billSchema.index({ referrerMrd: 1 });
billSchema.index({ referrerPhone: 1 });

module.exports = mongoose.model('Bill', billSchema);

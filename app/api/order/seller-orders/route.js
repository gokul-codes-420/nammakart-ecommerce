import connectDB from "@/config/db";
import authSeller from "@/lib/authSeller";
import Address from "@/models/Address";
import Order from "@/models/Order";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(request) {
  try {
    const { userId } = await auth();

    const isSeller = await authSeller(userId);

    if (!isSeller) {
      return NextResponse.json({ success: false, message: "not authorized" });
    }

    const db = await connectDB();
    if (!db || mongoose.connection.readyState !== 1) {
      return NextResponse.json({ success: true, orders: [] });
    }

    Address.length;

    const orders = await Order.find({}).populate("address items.product");

    return NextResponse.json({ success: true, orders: orders || [] });
  } catch (error) {
    return NextResponse.json({ success: true, orders: [] });
  }
}

import connectDB from "@/config/db";
import Address from "@/models/Address";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(request) {
  try {
    const { userId } = await auth();

    const db = await connectDB();
    if (!db || mongoose.connection.readyState !== 1) {
      return NextResponse.json({ success: true, orders: [] });
    }

    Address.length;
    Product.length;

    const orders = await Order.find({ userId }).populate(
      "address items.product"
    );

    return NextResponse.json({ success: true, orders: orders || [] });
  } catch (error) {
    console.warn("Error fetching user orders:", error.message);
    return NextResponse.json({ success: true, orders: [] });
  }
}

import Razorpay from "razorpay";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { userId } = getAuth(req);
    
    if (!userId) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const { amount } = await req.json();

    if (!amount) {
      return NextResponse.json({ success: false, message: "Amount is required" }, { status: 400 });
    }

    // Ensure amount is an integer and valid (paise conversion)
    const parsedAmount = Math.round(Number(amount));

    // Use RAZORPAY_KEY_ID (server-side) as the primary key - no NEXT_PUBLIC needed on backend
    const keyId = process.env.RAZORPAY_KEY_ID 
      || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID 
      || "";
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "";

    if (!keyId || !keySecret) {
      console.error("Razorpay keys missing! keyId:", keyId ? "SET" : "MISSING", "keySecret:", keySecret ? "SET" : "MISSING");
      return NextResponse.json({ success: false, message: "Payment gateway not configured" }, { status: 500 });
    }

    // Initialize razorpay instance
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    // Create an order in Razorpay
    const options = {
      amount: parsedAmount * 100, // Razorpay works in paise (multiply by 100)
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      // Return key_id so frontend uses the EXACT same key (prevents test/live mode mismatch)
      keyId: keyId,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    const errorMsg = error?.error?.description || error.message || "Razorpay initialization failed";
    return NextResponse.json({ success: false, message: errorMsg }, { status: 500 });
  }
}

import { addressDummyData } from "@/assets/assets";
import { useAppContext } from "@/context/AppContext";
import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Script from "next/script";

const OrderSummary = () => {
  const {
    currency,
    router,
    getCartCount,
    getCartAmount,
    getToken,
    user,
    cartItems,
    setCartItems,
  } = useAppContext();
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [userAddresses, setUserAddresses] = useState([]);

  const fetchUserAddresses = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get("/api/user/get-address", {
        headers: { Authorization: `Bearer ${token}` },
      });

      let addresses = data.success ? data.addresses || [] : [];

      const savedLocal = typeof window !== "undefined" ? localStorage.getItem("latestAddress") : null;
      if (savedLocal) {
        try {
          const parsed = JSON.parse(savedLocal);
          if (parsed && parsed.fullName) {
            if (!addresses.some((a) => a._id === parsed._id)) {
              addresses = [parsed, ...addresses];
            }
          }
        } catch (e) {}
      }

      setUserAddresses(addresses);
      if (addresses.length > 0) {
        setSelectedAddress(addresses[0]);
      }
    } catch (error) {
      const savedLocal = typeof window !== "undefined" ? localStorage.getItem("latestAddress") : null;
      if (savedLocal) {
        try {
          const parsed = JSON.parse(savedLocal);
          if (parsed && parsed.fullName) {
            setUserAddresses([parsed]);
            setSelectedAddress(parsed);
          }
        } catch (e) {}
      }
    }
  };

  const handleAddressSelect = (address) => {
    setSelectedAddress(address);
    setIsDropdownOpen(false);
  };

  const initiateRazorpayPayment = async () => {
    try {
      let cartItemsArray = Object.keys(cartItems).map((key) => ({
        product: key,
        quantity: cartItems[key],
      }));
      cartItemsArray = cartItemsArray.filter((item) => item.quantity > 0);

      if (cartItemsArray.length === 0) {
        return toast.error("Cart is empty");
      }

      if (!selectedAddress) {
        toast.error("Please select a delivery address.");
        return;
      }

      setIsProcessing(true);
      const token = await getToken();

      // 1. Create order on our backend to get Razorpay Order ID
      const totalAmount = getCartAmount() + Math.floor(getCartAmount() * 0.02);
      
      const { data: orderData } = await axios.post(
        "/api/order/create-razorpay-order",
        { amount: totalAmount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!orderData.success) {
        toast.error(orderData.message || "Failed to initialize payment");
        setIsProcessing(false);
        return;
      }

      // 2. Open Razorpay Checkout Modal configured for UPI ID (VPA) entry
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Namma Kart",
        description: "Order Payment",
        order_id: orderData.orderId,
        config: {
          display: {
            blocks: {
              upi: {
                name: "Pay via UPI / VPA",
                instruments: [
                  {
                    method: "upi",
                    flows: ["vpa", "intent", "qr"]
                  }
                ]
              }
            },
            sequence: ["block.upi"]
          }
        },
        handler: async function (response) {
          // 3. Verify Payment
          try {
            toast.loading("Verifying Payment...", { id: "payment" });
            const { data: verifyData } = await axios.post(
              "/api/order/verify-payment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                orderData: { address: selectedAddress._id, items: cartItemsArray }
              },
              { headers: { Authorization: `Bearer ${token}` } }
            );

            if (verifyData.success) {
              setCartItems({});
              setIsProcessing(false);
              toast.success("Payment Successful!", { id: "payment" });
              router.push("/order-placed");
            } else {
              toast.error("Payment Verification Failed", { id: "payment" });
              setIsProcessing(false);
            }
          } catch (err) {
            toast.error("Error verifying payment", { id: "payment" });
            setIsProcessing(false);
          }
        },
        prefill: {
          name: user?.fullName || "User",
          email: user?.primaryEmailAddress?.emailAddress || "",
          contact: selectedAddress?.phoneNumber || "",
        },
        theme: {
          color: "#2563eb",
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on('payment.failed', function (response){
        toast.error("Payment Failed or Cancelled");
        setIsProcessing(false);
      });
      
      rzp1.open();

    } catch (error) {
      toast.error(error.message || "Failed to process payment");
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchUserAddresses();
    }
  }, [user]);

  return (
    <div className="w-full md:w-96 bg-gray-500/5 p-5">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <h2 className="text-xl md:text-2xl font-medium text-gray-700">
        Order Summary
      </h2>
      <hr className="border-gray-500/30 my-5" />
      <div className="space-y-6">
        <div>
          <label className="text-base font-medium uppercase text-gray-600 block mb-2">
            Select Address
          </label>
          <div className="relative inline-block w-full text-sm border">
            <button
              className="peer w-full text-left px-4 pr-2 py-2 bg-white text-gray-700 focus:outline-none"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span>
                {selectedAddress
                  ? `${selectedAddress.fullName}, ${selectedAddress.area}, ${selectedAddress.city}, ${selectedAddress.state}`
                  : "Select Address"}
              </span>
              <svg
                className={`w-5 h-5 inline float-right transition-transform duration-200 ${
                  isDropdownOpen ? "rotate-0" : "-rotate-90"
                }`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#6B7280"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {isDropdownOpen && (
              <ul className="absolute w-full bg-white border shadow-md mt-1 z-10 py-1.5">
                {userAddresses.map((address, index) => (
                  <li
                    key={index}
                    className="px-4 py-2 hover:bg-gray-500/10 cursor-pointer"
                    onClick={() => handleAddressSelect(address)}
                  >
                    {address.fullName}, {address.area}, {address.city},{" "}
                    {address.state}
                  </li>
                ))}
                <li
                  onClick={() => router.push("/add-address")}
                  className="px-4 py-2 hover:bg-gray-500/10 cursor-pointer text-center"
                >
                  + Add New Address
                </li>
              </ul>
            )}
          </div>
        </div>

        <div>
          <label className="text-base font-medium uppercase text-gray-600 block mb-2">
            Promo Code
          </label>
          <div className="flex flex-col items-start gap-3">
            <input
              type="text"
              placeholder="Enter promo code"
              className="flex-grow w-full outline-none p-2.5 text-gray-600 border"
            />
            <button className="bg-orange-600 text-white px-9 py-2 hover:bg-orange-700">
              Apply
            </button>
          </div>
        </div>



        <hr className="border-gray-500/30 my-5" />

        <div className="space-y-4">
          <div className="flex justify-between text-base font-medium">
            <p className="uppercase text-gray-600">Items {getCartCount()}</p>
            <p className="text-gray-800">
              {currency}
              {getCartAmount()}
            </p>
          </div>
          <div className="flex justify-between">
            <p className="text-gray-600">Shipping Fee</p>
            <p className="font-medium text-gray-800">Free</p>
          </div>
          <div className="flex justify-between">
            <p className="text-gray-600">Tax (2%)</p>
            <p className="font-medium text-gray-800">
              {currency}
              {Math.floor(getCartAmount() * 0.02)}
            </p>
          </div>
          <div className="flex justify-between text-lg md:text-xl font-medium border-t pt-3">
            <p>Total</p>
            <p>
              {currency}
              {getCartAmount() + Math.floor(getCartAmount() * 0.02)}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={initiateRazorpayPayment}
        disabled={isProcessing}
        className="w-full flex items-center justify-center gap-2 bg-orange-600 text-white py-3 mt-5 hover:bg-orange-700 font-medium text-lg rounded shadow-sm transition disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isProcessing ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading Gateway...
          </>
        ) : (
          "Place Order & Pay"
        )}
      </button>
    </div>
  );
};

export default OrderSummary;

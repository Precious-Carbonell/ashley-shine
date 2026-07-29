import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container } from "../components/ui";
import { api, CreateOrderRequest } from "../lib/api";

type Step = "shipping" | "method" | "payment";

const steps: { id: Step; label: string; num: number }[] = [
  { id: "shipping", label: "Address", num: 1 },
  { id: "method", label: "Shipping", num: 2 },
  { id: "payment", label: "Payment", num: 3 },
];

interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

function Checkout() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>("shipping");
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    fullName: "", street: "", city: "", state: "", zipCode: "", country: "US", phone: "",
  });
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const stepIndex = steps.findIndex((s) => s.id === currentStep);

  function goNext() {
    if (currentStep === "shipping") setCurrentStep("method");
    else if (currentStep === "method") setCurrentStep("payment");
  }

  function goBack() {
    if (currentStep === "method") setCurrentStep("shipping");
    else if (currentStep === "payment") setCurrentStep("method");
  }

  async function handlePlaceOrder() {
    setProcessing(true);
    setError("");
    try {
      const token = localStorage.getItem("token") || "";
      const orderData: CreateOrderRequest = {
        shippingAddress,
        paymentMethod: "card",
      };
      const res = await api.createOrder(orderData, token);
      navigate(`/order-confirmation/${res.data._id}`);
    } catch (err: any) {
      setError(err.message || "Failed to place order. Please try again.");
      setProcessing(false);
    }
  }

  return (
    <Container className="py-10 max-w-3xl">
      <h1 className="text-3xl font-heading mb-8 text-center">Checkout</h1>

      {/* Step indicator */}
      <StepIndicator steps={steps} currentIndex={stepIndex} />

      {/* Error */}
      {error && (
        <div className="bg-accent/10 text-accent text-sm px-4 py-3 rounded-2xl mb-6">
          {error}
        </div>
      )}

      {/* Steps */}
      {currentStep === "shipping" && (
        <ShippingForm
          address={shippingAddress}
          onChange={setShippingAddress}
          onNext={goNext}
        />
      )}
      {currentStep === "method" && (
        <ShippingMethodStep
          selected={shippingMethod}
          onChange={setShippingMethod}
          onNext={goNext}
          onBack={goBack}
        />
      )}
      {currentStep === "payment" && (
        <PaymentStep
          address={shippingAddress}
          method={shippingMethod}
          processing={processing}
          onPlaceOrder={handlePlaceOrder}
          onBack={goBack}
        />
      )}
    </Container>
  );
}

export default Checkout;

/* ─── Step Indicator ─── */
function StepIndicator({ steps, currentIndex }: { steps: { id: string; label: string; num: number }[]; currentIndex: number }) {
  return (
    <div className="flex items-center justify-center mb-10">
      {steps.map((step, idx) => (
        <div key={step.id} className="flex items-center">
          <div className={`flex items-center gap-2 ${idx <= currentIndex ? "text-accent" : "text-text/30"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors ${
              idx < currentIndex
                ? "bg-accent border-accent text-white"
                : idx === currentIndex
                ? "border-accent text-accent"
                : "border-border text-text/30"
            }`}>
              {idx < currentIndex ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              ) : (
                step.num
              )}
            </div>
            <span className="text-sm font-medium hidden sm:inline">{step.label}</span>
          </div>
          {idx < steps.length - 1 && (
            <div className={`w-10 sm:w-16 h-0.5 mx-2 rounded-full ${
              idx < currentIndex ? "bg-accent" : "bg-border"
            }`} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Step 1: Shipping Address ─── */
function ShippingForm({
  address,
  onChange,
  onNext,
}: {
  address: ShippingAddress;
  onChange: (a: ShippingAddress) => void;
  onNext: () => void;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function update(field: keyof ShippingAddress, value: string) {
    onChange({ ...address, [field]: value });
    if (errors[field]) setErrors((e) => ({ ...e, [field]: "" }));
  }

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!address.fullName.trim()) errs.fullName = "Full name is required";
    if (!address.street.trim()) errs.street = "Street address is required";
    if (!address.city.trim()) errs.city = "City is required";
    if (!address.state.trim()) errs.state = "State is required";
    if (!address.zipCode.trim()) errs.zipCode = "ZIP code is required";
    if (!address.phone.trim()) errs.phone = "Phone number is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onNext();
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="font-heading font-semibold text-lg mb-6">Shipping Address</h2>

      <div className="grid gap-4">
        <FormField label="Full Name" error={errors.fullName}>
          <input
            type="text"
            value={address.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Jane Doe"
            className="form-input"
          />
        </FormField>

        <FormField label="Street Address" error={errors.street}>
          <input
            type="text"
            value={address.street}
            onChange={(e) => update("street", e.target.value)}
            placeholder="123 Beauty Lane, Apt 4"
            className="form-input"
          />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="City" error={errors.city}>
            <input
              type="text"
              value={address.city}
              onChange={(e) => update("city", e.target.value)}
              placeholder="Los Angeles"
              className="form-input"
            />
          </FormField>
          <FormField label="State" error={errors.state}>
            <input
              type="text"
              value={address.state}
              onChange={(e) => update("state", e.target.value)}
              placeholder="CA"
              className="form-input"
            />
          </FormField>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="ZIP Code" error={errors.zipCode}>
            <input
              type="text"
              value={address.zipCode}
              onChange={(e) => update("zipCode", e.target.value)}
              placeholder="90210"
              className="form-input"
            />
          </FormField>
          <FormField label="Country" error={errors.country}>
            <select
              value={address.country}
              onChange={(e) => update("country", e.target.value)}
              className="form-input"
            >
              <option value="US">United States</option>
              <option value="CA">Canada</option>
              <option value="UK">United Kingdom</option>
              <option value="AU">Australia</option>
            </select>
          </FormField>
        </div>

        <FormField label="Phone Number" error={errors.phone}>
          <input
            type="tel"
            value={address.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+1 (555) 123-4567"
            className="form-input"
          />
        </FormField>
      </div>

      <button type="submit" className="btn-primary w-full mt-6">
        Continue to Shipping Method
      </button>
    </form>
  );
}

/* ─── Step 2: Shipping Method ─── */
function ShippingMethodStep({
  selected,
  onChange,
  onNext,
  onBack,
}: {
  selected: string;
  onChange: (m: string) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const methods = [
    { id: "standard", label: "Standard Shipping", time: "5-7 business days", price: "Free (orders $50+) / $5.99" },
    { id: "express", label: "Express Shipping", time: "2-3 business days", price: "$8.99" },
    { id: "overnight", label: "Overnight Shipping", time: "Next business day", price: "$14.99" },
  ];

  return (
    <div className="card">
      <h2 className="font-heading font-semibold text-lg mb-6">Shipping Method</h2>

      <div className="space-y-3">
        {methods.map((method) => (
          <label
            key={method.id}
            className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
              selected === method.id
                ? "border-accent bg-accent/5"
                : "border-border hover:border-highlight"
            }`}
          >
            <input
              type="radio"
              name="shipping-method"
              value={method.id}
              checked={selected === method.id}
              onChange={() => onChange(method.id)}
              className="sr-only"
            />
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              selected === method.id ? "border-accent" : "border-border"
            }`}>
              {selected === method.id && <div className="w-2.5 h-2.5 rounded-full bg-accent" />}
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{method.label}</p>
              <p className="text-xs text-text/50">{method.time}</p>
            </div>
            <span className="text-sm font-medium text-text/70">{method.price}</span>
          </label>
        ))}
      </div>

      <div className="flex gap-3 mt-6">
        <button onClick={onBack} className="btn-secondary flex-1">Back</button>
        <button onClick={onNext} className="btn-primary flex-1">Continue to Payment</button>
      </div>
    </div>
  );
}

/* ─── Step 3: Payment (Stripe test mode) ─── */
function PaymentStep({
  address,
  method,
  processing,
  onPlaceOrder,
  onBack,
}: {
  address: ShippingAddress;
  method: string;
  processing: boolean;
  onPlaceOrder: () => void;
  onBack: () => void;
}) {
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("12/28");
  const [cvc, setCvc] = useState("123");
  const [nameOnCard, setNameOnCard] = useState(address.fullName);

  return (
    <div className="space-y-6">
      {/* Payment form */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading font-semibold text-lg">Payment Details</h2>
          <span className="text-xs bg-highlight/50 text-text/60 px-2.5 py-1 rounded-full">
            🔒 Stripe Test Mode
          </span>
        </div>

        <div className="grid gap-4">
          <FormField label="Name on Card">
            <input
              type="text"
              value={nameOnCard}
              onChange={(e) => setNameOnCard(e.target.value)}
              className="form-input"
            />
          </FormField>

          <FormField label="Card Number">
            <div className="relative">
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="4242 4242 4242 4242"
                className="form-input pr-12"
                maxLength={19}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                <svg className="w-8 h-5 text-text/30" viewBox="0 0 32 20" fill="currentColor">
                  <rect width="32" height="20" rx="3" opacity="0.1" />
                  <circle cx="12" cy="10" r="6" opacity="0.3" />
                  <circle cx="20" cy="10" r="6" opacity="0.2" />
                </svg>
              </div>
            </div>
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Expiry Date">
              <input
                type="text"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                placeholder="MM/YY"
                className="form-input"
                maxLength={5}
              />
            </FormField>
            <FormField label="CVC">
              <input
                type="text"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                placeholder="123"
                className="form-input"
                maxLength={4}
              />
            </FormField>
          </div>
        </div>

        <p className="text-xs text-text/40 mt-4 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
          </svg>
          Test card pre-filled. Use 4242 4242 4242 4242 for successful payment.
        </p>
      </div>

      {/* Order review */}
      <div className="card">
        <h3 className="font-heading font-semibold text-sm mb-3">Shipping to</h3>
        <p className="text-sm text-text/70">
          {address.fullName}<br />
          {address.street}<br />
          {address.city}, {address.state} {address.zipCode}<br />
          {address.country} · {address.phone}
        </p>
        <p className="text-xs text-text/50 mt-2 capitalize">
          Method: {method} shipping
        </p>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} disabled={processing} className="btn-secondary flex-1">
          Back
        </button>
        <button onClick={onPlaceOrder} disabled={processing} className="btn-primary flex-1 disabled:opacity-50">
          {processing ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Processing...
            </span>
          ) : (
            "Place Order"
          )}
        </button>
      </div>
    </div>
  );
}

/* ─── Form Field Helper ─── */
function FormField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-sm font-medium block mb-1.5">{label}</label>
      {children}
      {error && <p className="text-xs text-accent mt-1">{error}</p>}
    </div>
  );
}

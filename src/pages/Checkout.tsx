import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronLeft,
  CreditCard,
  Lock,
  Shield,
  Check,
  BookOpen,
  Clock,
  Award,
  Star,
  Tag,
} from "lucide-react";

const Checkout = () => {
  const { courseId } = useParams();
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal">("card");

  // Mock course data
  const course = {
    id: courseId || "1",
    title: "The Complete 2024 Web Development Bootcamp",
    instructor: "Dr. Angela Yu",
    rating: 4.7,
    students: 892000,
    duration: "65 hours",
    lessons: 438,
    price: 14.99,
    originalPrice: 99.99,
    thumbnail: null,
  };

  const discount = Math.round((1 - course.price / course.originalPrice) * 100);
  const couponDiscount = couponApplied ? 5 : 0;
  const finalPrice = course.price - couponDiscount;

  const handleApplyCoupon = () => {
    if (couponCode.toLowerCase() === "eduflow10") {
      setCouponApplied(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="h-16 bg-card border-b border-border flex items-center px-6">
        <Link to={`/course/${courseId}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="h-5 w-5" />
          <span>Back to course</span>
        </Link>
        <div className="flex-1 flex justify-center">
          <Link to="/" className="text-xl font-bold text-gradient">
            EduFlow
          </Link>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Lock className="h-4 w-4" />
          Secure Checkout
        </div>
      </header>

      <main className="container py-8">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Summary - Mobile */}
              <div className="lg:hidden bg-card rounded-xl border border-border p-6">
                <div className="flex gap-4">
                  <div className="h-20 w-28 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="h-8 w-8 text-primary/50" />
                  </div>
                  <div>
                    <h3 className="font-semibold line-clamp-2">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-lg font-bold">${finalPrice.toFixed(2)}</span>
                      <span className="text-sm text-muted-foreground line-through">${course.originalPrice}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="bg-card rounded-xl border border-border p-6">
                <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <button
                    onClick={() => setPaymentMethod("card")}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      paymentMethod === "card"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <CreditCard className="h-6 w-6 mx-auto mb-2" />
                    <span className="text-sm font-medium">Credit / Debit Card</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod("paypal")}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      paymentMethod === "paypal"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="h-6 flex items-center justify-center mb-2 text-lg font-bold text-info">
                      PayPal
                    </div>
                    <span className="text-sm font-medium">PayPal</span>
                  </button>
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardName">Name on Card</Label>
                      <Input id="cardName" placeholder="John Smith" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <div className="relative">
                        <Input id="cardNumber" placeholder="1234 5678 9012 3456" className="pr-16" />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                          <div className="h-6 w-9 bg-gradient-to-br from-primary to-primary/50 rounded text-xs flex items-center justify-center text-primary-foreground font-bold">
                            VISA
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input id="expiry" placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvc">CVC</Label>
                        <Input id="cvc" placeholder="123" />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "paypal" && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>You will be redirected to PayPal to complete your purchase.</p>
                  </div>
                )}
              </div>

              {/* Billing Address */}
              <div className="bg-card rounded-xl border border-border p-6">
                <h2 className="text-lg font-semibold mb-4">Billing Address</h2>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="country">Country</Label>
                      <Input id="country" placeholder="United States" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip">ZIP / Postal Code</Label>
                      <Input id="zip" placeholder="94102" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-success" />
                  30-Day Money-Back Guarantee
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-success" />
                  Secure SSL Encryption
                </div>
              </div>
            </div>

            {/* Order Summary - Desktop */}
            <div className="hidden lg:block">
              <div className="bg-card rounded-xl border border-border p-6 sticky top-24">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

                {/* Course Card */}
                <div className="flex gap-4 pb-4 border-b border-border">
                  <div className="h-20 w-28 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="h-8 w-8 text-primary/50" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-sm line-clamp-2">{course.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">by {course.instructor}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-3 w-3 text-accent fill-accent" />
                      <span className="text-xs">{course.rating}</span>
                      <span className="text-xs text-muted-foreground">
                        ({(course.students / 1000).toFixed(0)}K)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Course Features */}
                <div className="py-4 border-b border-border space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {course.duration} of content
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    {course.lessons} lessons
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="h-4 w-4" />
                    Certificate of completion
                  </div>
                </div>

                {/* Coupon */}
                <div className="py-4 border-b border-border">
                  <Label className="text-sm">Have a coupon?</Label>
                  <div className="flex gap-2 mt-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter coupon"
                        className="pl-10"
                        disabled={couponApplied}
                      />
                    </div>
                    <Button
                      variant="outline"
                      onClick={handleApplyCoupon}
                      disabled={couponApplied || !couponCode}
                    >
                      {couponApplied ? <Check className="h-4 w-4" /> : "Apply"}
                    </Button>
                  </div>
                  {couponApplied && (
                    <p className="text-sm text-success mt-2 flex items-center gap-1">
                      <Check className="h-4 w-4" />
                      Coupon applied! $5 off
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-2">
                    Try: EDUFLOW10
                  </p>
                </div>

                {/* Price Breakdown */}
                <div className="py-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Original Price</span>
                    <span className="line-through text-muted-foreground">${course.originalPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sale Discount</span>
                    <span className="text-success">-{discount}%</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Coupon Discount</span>
                      <span className="text-success">-${couponDiscount.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="font-semibold">Total</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold">${finalPrice.toFixed(2)}</span>
                      <Badge variant="destructive" className="ml-2">{discount}% off</Badge>
                    </div>
                  </div>

                  <Button variant="hero" className="w-full" size="lg">
                    Complete Purchase
                  </Button>

                  <p className="text-xs text-center text-muted-foreground mt-4">
                    By completing your purchase you agree to our{" "}
                    <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
                    {" "}and{" "}
                    <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Complete Button */}
          <div className="lg:hidden fixed bottom-0 inset-x-0 bg-card border-t border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold">Total</span>
              <span className="text-xl font-bold">${finalPrice.toFixed(2)}</span>
            </div>
            <Button variant="hero" className="w-full" size="lg">
              Complete Purchase
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;

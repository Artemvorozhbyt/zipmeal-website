import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Package, Mail, Lock, User as UserIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";

export function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    // Determine role based on email
    let role: 'customer' | 'courier' | 'admin' = 'customer';
    if (email.includes('admin')) {
      role = 'admin';
    } else if (email.includes('courier')) {
      role = 'courier';
    }

    const success = signup(name, email, password, role);
    
    if (success) {
      toast.success(`Welcome to ZipMeal! 🎉`);
      
      // Navigate based on role
      if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else if (role === 'courier') {
        navigate('/courier', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } else {
      toast.error("Email already exists");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:block space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl">
              <Package className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                ZipMeal
              </h1>
              <p className="text-gray-600">Your Favorite Food Delivery</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">
              Start your delicious journey! 🍔
            </h2>
            <p className="text-lg text-gray-600">
              Create an account and explore hundreds of restaurants offering amazing food delivered to your doorstep.
            </p>

            <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-orange-200">
              <h3 className="font-bold text-lg mb-3">What you get:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span>
                  Access to 500+ restaurants
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span>
                  Fast delivery to your door
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span>
                  Order tracking in real-time
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-orange-500">✓</span>
                  Exclusive deals & discounts
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <Card className="w-full border-2 border-orange-200 shadow-2xl rounded-3xl">
          <CardHeader className="text-center">
            <div className="lg:hidden flex items-center justify-center gap-2 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Package className="w-7 h-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                ZipMeal
              </h1>
            </div>
            <CardTitle className="text-3xl">Create Account</CardTitle>
            <CardDescription className="text-base">
              Join ZipMeal and start ordering today
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-base">Full Name</Label>
                  <div className="relative mt-2">
                    <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10 h-12 border-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-base">Email</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12 border-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="password" className="text-base">Password</Label>
                  <div className="relative mt-2">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 h-12 border-2"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
                </div>

                <div>
                  <Label htmlFor="confirmPassword" className="text-base">Confirm Password</Label>
                  <div className="relative mt-2">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 h-12 border-2"
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-lg bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600"
              >
                Create Account
              </Button>

              <p className="text-center text-sm text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="text-orange-600 font-semibold hover:underline">
                  Sign in
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

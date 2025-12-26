import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import { Wand2, Zap, Shield, ArrowRight } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Sign In Form */}
      <div className="w-full lg:w-1/2 flex flex-col">
        {/* Mobile Header */}
        <div className="lg:hidden p-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-semibold">MagicLabs</span>
          </Link>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-[420px] space-y-8">
            {/* Desktop Logo */}
            <div className="hidden lg:block">
              <Link href="/" className="flex items-center gap-2">
                <span className="text-xl font-semibold">MagicLabs</span>
              </Link>
            </div>

            {/* Header */}
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Welcome back
              </h2>
              <p className="text-muted-foreground">
                Sign in to continue creating with AI
              </p>
            </div>

            {/* Clerk Sign In Component */}
            <SignIn 
              appearance={{
                elements: {
                  rootBox: "w-full",
                  cardBox: "shadow-none w-full",
                  card: "shadow-none w-full p-0",
                  headerTitle: "hidden",
                  headerSubtitle: "hidden",
                  socialButtonsBlockButton: "border border-border bg-background hover:bg-accent transition-colors",
                  socialButtonsBlockButtonText: "font-medium",
                  dividerLine: "bg-border",
                  dividerText: "text-muted-foreground",
                  formFieldLabel: "text-foreground font-medium",
                  formFieldInput: "border-border bg-background focus:ring-2 focus:ring-ring focus:border-transparent",
                  formButtonPrimary: "bg-black hover:bg-gray-800 text-white shadow-sm",
                  footerActionLink: "text-black hover:text-gray-700 font-medium",
                  formFieldInputShowPasswordButton: "text-muted-foreground hover:text-foreground",
                  identityPreviewEditButton: "text-black hover:text-gray-700",
                  formResendCodeLink: "text-black hover:text-gray-700",
                  otpCodeFieldInput: "border-border",
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Right Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-black text-white flex-col justify-between p-12 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-40 right-20 w-80 h-80 bg-white/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-white/15 rounded-full blur-3xl" />
        </div>

        {/* Header */}
        <div className="relative z-10 flex justify-end">
          <Link 
            href="/signup" 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/20 text-sm font-medium hover:bg-white/10 transition-colors"
          >
            Create Account
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Main Content */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl xl:text-5xl font-bold leading-tight">
              Your creative toolkit awaits
            </h1>
            <p className="text-lg text-gray-300 max-w-md">
              Pick up where you left off and continue creating amazing visuals with AI-powered tools.
            </p>
          </div>

          {/* Stats/Features */}
          <div className="grid grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-gray-400" />
              </div>
              <div className="text-3xl font-bold">10+</div>
              <p className="text-sm text-gray-400">AI Models</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-gray-400" />
              </div>
              <div className="text-3xl font-bold">8K</div>
              <p className="text-sm text-gray-400">Max Resolution</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-gray-400" />
              </div>
              <div className="text-3xl font-bold">100%</div>
              <p className="text-sm text-gray-400">Commercial Rights</p>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 space-y-4">
          <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
            <p className="text-gray-300 italic">
              &quot;MagicLabs has completely transformed our creative workflow. We&apos;re producing content 10x faster with better quality.&quot;
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-600 to-gray-800" />
              <div>
                <p className="font-medium">Sarah Chen</p>
                <p className="text-sm text-gray-400">Creative Director, Studio X</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

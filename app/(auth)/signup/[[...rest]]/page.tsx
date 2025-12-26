import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { Sparkles, ImageIcon, VideoIcon, Wand2 } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-black text-white flex-col justify-between p-12 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white/20 rounded-full blur-3xl" />
          <div className="absolute bottom-40 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/15 rounded-full blur-3xl" />
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-semibold text-white">MagicLabs</span>
          </Link>
        </div>

        {/* Main Content */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl xl:text-5xl font-bold leading-tight">
              Create stunning visuals with AI intelligence
            </h1>
            <p className="text-lg text-gray-300 max-w-md">
              Join thousands of creators using MagicLabs to generate professional images, videos, and motion graphics in seconds.
            </p>
          </div>

          {/* Features */}
          <div className="grid gap-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                <ImageIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium">Image Generation</h3>
                <p className="text-sm text-gray-400">Multiple AI models with precision controls</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                <VideoIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium">Video Generation</h3>
                <p className="text-sm text-gray-400">Professional 4K videos with editing suite</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-medium">Motion Graphics</h3>
                <p className="text-sm text-gray-400">Animated logos and kinetic typography</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-sm text-gray-400">
            Start with 100 free credits • No credit card required
          </p>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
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
            {/* Header */}
            <div className="space-y-2 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Create your account
              </h2>
              <p className="text-muted-foreground">
                Start creating stunning visuals with AI
              </p>
            </div>

            {/* Clerk Sign Up Component */}
            <SignUp 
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
                  formButtonPrimary: "bg-red-600 hover:bg-red-700 text-white shadow-sm",
                  footerActionLink: "text-black hover:text-gray-700 font-medium",
                  formFieldInputShowPasswordButton: "text-muted-foreground hover:text-foreground",
                  identityPreviewEditButton: "text-black hover:text-gray-700",
                  formResendCodeLink: "text-black hover:text-gray-700",
                  otpCodeFieldInput: "border-border",
                },
              }}
            />

            {/* Additional Info */}
            <div className="text-center space-y-4">
              <p className="text-xs text-muted-foreground">
                By signing up, you agree to our{" "}
                <Link href="/terms" className="underline hover:text-foreground transition-colors">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Footer */}
        <div className="lg:hidden p-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            Start with 100 free credits • No credit card required
          </p>
        </div>
      </div>
    </div>
  );
}
'use client';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import Link from "next/link";
import { 
  ImageIcon, 
  VideoIcon, 
  Sparkles, 
  Palette, 
  Layers, 
  Wand2,
  BookOpen,
  HelpCircle,
  FileText,
  Users,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Sign } from "crypto";

const products = [
  {
    icon: ImageIcon,
    label: 'Image Generation',
    description: 'Create stunning images with AI. Multiple models, styles, and precision controls.',
    href: '/products/image-generation',
  },
  {
    icon: VideoIcon,
    label: 'Video Generation',
    description: 'Generate professional videos from text or images. Up to 4K resolution.',
    href: '/products/video-generation',
  },
  {
    icon: Sparkles,
    label: 'Motion Graphics',
    description: 'Animated illustrations, logo animations, and kinetic typography.',
    href: '/products/motion-graphics',
  },
  {
    icon: Palette,
    label: 'Brand Kit',
    description: 'Complete brand identity with logos, colors, typography, and guidelines.',
    href: '/products/brand-kit',
  },
  {
    icon: Layers,
    label: 'Smart Templates',
    description: 'Pre-built workflows for social media, ads, presentations, and more.',
    href: '/products/templates',
  },
  {
    icon: Wand2,
    label: 'AI Canvas',
    description: 'Infinite workspace with spatial intelligence and layer management.',
    href: '/products/canvas',
  },
];

const resources = [
  {
    icon: BookOpen,
    label: 'Documentation',
    description: 'Learn how to get the most out of MagicLabs.',
    href: '/docs',
  },
  {
    icon: FileText,
    label: 'Blog',
    description: 'Tips, tutorials, and the latest updates.',
    href: '/blog',
  },
  {
    icon: Users,
    label: 'Community',
    description: 'Join our community of creators and designers.',
    href: '/community',
  },
  {
    icon: HelpCircle,
    label: 'Help Center',
    description: 'Get answers to common questions.',
    href: '/help',
  },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-sans text-black">
            MagicLabs
          </span>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {/* Products Dropdown */}
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-1 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {products.map((product) => (
                    <li key={product.href}>
                      <NavigationMenuLink asChild>
                        <Link 
                          href={product.href} 
                          className="flex items-start gap-3 select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <product.icon className="h-5 w-5 mt-0.5" />
                          <div className="space-y-1">
                            <div className="text-sm font-medium leading-none">{product.label}</div>
                            <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Resources Dropdown */}
            <NavigationMenuItem>
              <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[350px] gap-1">
                  {resources.map((resource) => (
                    <li key={resource.href}>
                      <NavigationMenuLink asChild>
                        <Link 
                          href={resource.href} 
                          className="flex items-start gap-3 select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <resource.icon className="h-5 w-5 mt-0.5" />
                          <div className="space-y-1">
                            <div className="text-sm font-medium leading-none">{resource.label}</div>
                            <p className="line-clamp-2 text-sm text-muted-foreground">{resource.description}</p>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Pricing Link */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/pricing">Pricing</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Enterprise Link */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/enterprise">Enterprise</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Community Link */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                <Link href="/community">Community</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <SignedOut>
            <Link 
              href="/signup" 
              className="inline-flex h-9 items-center justify-center rounded-md bg-black px-4 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition-all hover:shadow-md"
            >
              Get Started Free
            </Link>
          </SignedOut>
          <SignedIn>
            <Link 
              href="/dashboard" 
              className="inline-flex h-9 items-center justify-center rounded-md bg-black px-4 text-sm font-medium text-white shadow-sm hover:bg-gray-800 transition-all hover:shadow-md"
            >
              Dashboard
            </Link>
          </SignedIn>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 rounded-md hover:bg-accent transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            {/* Products Section */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">Products</h3>
              <div className="space-y-1">
                {products.map((product) => (
                  <Link
                    key={product.href}
                    href={product.href}
                    className="flex items-center gap-3 rounded-md p-2 hover:bg-accent transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <product.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{product.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Resources Section */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">Resources</h3>
              <div className="space-y-1">
                {resources.map((resource) => (
                  <Link
                    key={resource.href}
                    href={resource.href}
                    className="flex items-center gap-3 rounded-md p-2 hover:bg-accent transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <resource.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{resource.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="space-y-1">
              <Link
                href="/pricing"
                className="block rounded-md p-2 text-sm font-medium hover:bg-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link
                href="/enterprise"
                className="block rounded-md p-2 text-sm font-medium hover:bg-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Enterprise
              </Link>
            </div>

            {/* Mobile CTA */}
            <div className="pt-4 border-t border-border/40 space-y-2">
              <SignedOut>
              <Link
                href="/signup"
                className="block w-full text-center rounded-md bg-black p-2 text-sm font-medium text-white hover:bg-gray-800 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started Free
              </Link>
              </SignedOut>
              <SignedIn>
              <Link
                href="/dashboard"
                className="block w-full text-center rounded-md bg-black p-2 text-sm font-medium text-white hover:bg-gray-800 transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              </SignedIn>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
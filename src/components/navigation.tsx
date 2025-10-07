"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  LayoutDashboard,
  Users,
  FileText,
  Package,
  Menu,
  Crown,
  Settings,
  LogOut,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Clientes",
    href: "/clients",
    icon: Users,
  },
  {
    name: "Contratos",
    href: "/contracts",
    icon: FileText,
  },
  {
    name: "Kits",
    href: "/kits",
    icon: Package,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-brand-black px-6 pb-4">
        <div className="flex h-16 shrink-0 items-center">
          <Crown className="h-8 w-8 text-brand-gold" />
          <span className="ml-2 text-xl font-bold text-white">Solenis</span>
        </div>
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        pathname === item.href
                          ? "bg-brand-gold text-brand-black"
                          : "text-gray-300 hover:text-white hover:bg-gray-800",
                        "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-all duration-200"
                      )}
                    >
                      <item.icon
                        className={cn(
                          pathname === item.href
                            ? "text-brand-black"
                            : "text-gray-400 group-hover:text-white",
                          "h-6 w-6 shrink-0"
                        )}
                        aria-hidden="true"
                      />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="mt-auto">
              <div className="space-y-1">
                <Link
                  href="/settings"
                  className="text-gray-300 hover:text-white hover:bg-gray-800 group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold"
                >
                  <Settings
                    className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-white"
                    aria-hidden="true"
                  />
                  Configurações
                </Link>
                <button className="text-gray-300 hover:text-white hover:bg-gray-800 group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold w-full">
                  <LogOut
                    className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-white"
                    aria-hidden="true"
                  />
                  Sair
                </button>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="lg:hidden"
          size="icon"
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Abrir menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 bg-brand-black border-gray-800">
        <div className="flex h-16 shrink-0 items-center">
          <Crown className="h-8 w-8 text-brand-gold" />
          <span className="ml-2 text-xl font-bold text-white">Solenis</span>
        </div>
        <nav className="flex flex-1 flex-col mt-8">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        pathname === item.href
                          ? "bg-brand-gold text-brand-black"
                          : "text-gray-300 hover:text-white hover:bg-gray-800",
                        "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-all duration-200"
                      )}
                    >
                      <item.icon
                        className={cn(
                          pathname === item.href
                            ? "text-brand-black"
                            : "text-gray-400 group-hover:text-white",
                          "h-6 w-6 shrink-0"
                        )}
                        aria-hidden="true"
                      />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
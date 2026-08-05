import { useAuth } from "@/_core/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { getLoginUrl } from "@/const";
import { useIsMobile } from "@/hooks/useMobile";
import { LayoutDashboard, LogOut, PanelLeft, Settings, UserCircle2, UserPlus, Users } from "lucide-react";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { DashboardLayoutSkeleton } from './DashboardLayoutSkeleton';
import { Button } from "./ui/button";
import { LocalAuthPanel } from "./LocalAuthPanel";

import {
  Building2,
  Boxes,
  Server,
  Database,
  Network,
  Shield,
  FileText,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Building2, label: "Sistemas de Negocio", path: "/negocio-sistema" },
  { icon: Boxes, label: "Aplicaciones", path: "/aplicaciones" },
  { icon: Server, label: "INFRAESTRUCTURA", path: "/servidores" },
  { icon: Database, label: "Bases de Datos", path: "/bases-datos" },
  { icon: Network, label: "RED", path: "/red-balanceo" },
  { icon: Shield, label: "Seguridad BD", path: "/seguridad-bd" },
  { icon: Users, label: "Usuarios", path: "/usuarios" },
  { icon: FileText, label: "Auditoría", path: "/auditoria" },
];

const SIDEBAR_WIDTH_KEY = "sidebar-width";
const DEFAULT_WIDTH = 280;
const MIN_WIDTH = 200;
const MAX_WIDTH = 480;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = localStorage.getItem(SIDEBAR_WIDTH_KEY);
    return saved ? parseInt(saved, 10) : DEFAULT_WIDTH;
  });
  const [showLocalAuth, setShowLocalAuth] = useState(false);
  const { loading, user } = useAuth();

  useEffect(() => {
    localStorage.setItem(SIDEBAR_WIDTH_KEY, sidebarWidth.toString());
  }, [sidebarWidth]);

  if (loading) {
    return <DashboardLayoutSkeleton />
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background px-4 py-10">
        <div className="flex flex-col items-center gap-6 w-full max-w-lg">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              Acceso al panel OTIC
            </h1>
            <p className="text-sm text-muted-foreground max-w-md">
              Usa el usuario local para entrar o crea uno nuevo desde aquí. El administrador inicial es ojsegura con la contraseña 123456.
            </p>
          </div>

          <LocalAuthPanel authConfigured={Boolean(import.meta.env.VITE_OAUTH_PORTAL_URL?.trim() && import.meta.env.VITE_APP_ID?.trim())} />

          <Button
            variant="outline"
            onClick={() => {
              window.location.href = getLoginUrl();
            }}
            size="lg"
            className="w-full"
          >
            Continuar con OAuth si está configurado
          </Button>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": `${sidebarWidth}px`,
        } as CSSProperties
      }
    >
      <DashboardLayoutContent
        setSidebarWidth={setSidebarWidth}
        showLocalAuth={showLocalAuth}
        setShowLocalAuth={setShowLocalAuth}
      >
        {children}
      </DashboardLayoutContent>
    </SidebarProvider>
  );
}

type DashboardLayoutContentProps = {
  children: React.ReactNode;
  setSidebarWidth: (width: number) => void;
  showLocalAuth: boolean;
  setShowLocalAuth: (value: boolean) => void;
};

function DashboardLayoutContent({
  children,
  setSidebarWidth,
  showLocalAuth,
  setShowLocalAuth,
}: DashboardLayoutContentProps) {
  const { user, logout } = useAuth();
  const [location, setLocation] = useLocation();
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const activeMenuItem = menuItems.find(item => item.path === location);
  const isMobile = useIsMobile();
  const topbarUserLabel = user?.name?.trim() || user?.username?.trim() || "Usuario";

  useEffect(() => {
    if (isCollapsed) {
      setIsResizing(false);
    }
  }, [isCollapsed]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const sidebarLeft = sidebarRef.current?.getBoundingClientRect().left ?? 0;
      const newWidth = e.clientX - sidebarLeft;
      if (newWidth >= MIN_WIDTH && newWidth <= MAX_WIDTH) {
        setSidebarWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isResizing, setSidebarWidth]);

  return (
    <>
      <div className="relative" ref={sidebarRef}>
        <Sidebar
          collapsible="icon"
          className="border-r border-gray-200 bg-gradient-to-b from-white via-gray-50 to-green-50/30 text-sidebar-foreground shadow-xl"
          disableTransition={isResizing}
        >
          <SidebarHeader className="h-20 justify-center border-b border-gray-200 bg-white/95 text-sidebar-foreground backdrop-blur-sm">
            <div className="flex items-center gap-3 px-4 transition-all w-full">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-green-700 shadow-lg shadow-green-600/20">
                  <span className="text-white font-bold text-sm">M</span>
                </div>
                {!isCollapsed && (
                  <div className="flex flex-col min-w-0">
                    <span className="truncate text-sm font-bold leading-tight tracking-tight text-gray-900">
                      Inventario OTIC
                    </span>
                    <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gray-500">
                      MinAmbiente
                    </span>
                  </div>
                )}
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="gap-0 py-4">
            <SidebarMenu className="px-3 gap-1">
              {menuItems.map(item => {
                const isActive = location === item.path;
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      isActive={isActive}
                      onClick={() => setLocation(item.path)}
                      tooltip={item.label}
                      className={`h-10 px-3 transition-all font-medium rounded-lg ${isActive
                        ? "bg-green-600 text-white shadow-md shadow-green-600/20"
                        : "text-gray-600 hover:bg-green-50 hover:text-green-900"
                        }`}
                    >
                      <item.icon
                        className={`h-5 w-5 shrink-0 ${isActive ? "text-white" : "text-gray-500"}`}
                      />
                      <span className="ml-3">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarContent>

          <SidebarFooter className="space-y-3 border-t border-gray-200 bg-white/95 p-3 backdrop-blur-sm">
            <Button
              variant="outline"
              className="w-full justify-start gap-2 border-gray-200 bg-white text-gray-700 transition-colors hover:border-green-200 hover:bg-green-50 hover:text-green-900"
              onClick={() => setShowLocalAuth(true)}
            >
              <UserPlus className="h-4 w-4" />
              <span>Crear usuario</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-green-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring group-data-[collapsible=icon]:justify-center">
                  <Avatar className="h-9 w-9 shrink-0 border border-green-100 bg-green-600 text-white">
                    <AvatarFallback className="text-xs font-medium bg-green-600 text-white">
                      {user?.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
                    <p className="truncate text-sm font-medium leading-none text-gray-900">
                      {user?.name || "-"}
                    </p>
                    <p className="mt-1.5 truncate text-xs text-gray-500">
                      {user?.email || "-"}
                    </p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" sideOffset={6} align="end" className="w-48 border-gray-200 bg-white text-card-foreground shadow-lg">
                <DropdownMenuItem
                  onClick={logout}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Cerrar sesión</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>
        <div
          className={`absolute top-0 right-0 w-1 h-full cursor-col-resize hover:bg-sidebar-primary/20 transition-colors ${isCollapsed ? "hidden" : ""}`}
          onMouseDown={() => {
            if (isCollapsed) return;
            setIsResizing(true);
          }}
          style={{ zIndex: 50 }}
        />
      </div>

      <SidebarInset className="bg-background">
        <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-gradient-to-r from-green-600 via-green-600 to-green-700 px-6 sticky top-0 z-40 shadow-md">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleSidebar}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-white/90 transition-all hover:bg-white/15 hover:text-white focus:outline-none"
              aria-label="Toggle navigation"
            >
              <PanelLeft className="h-5 w-5" />
            </button>

            <div className="mx-2 hidden h-8 w-[1px] bg-white/15 sm:block" />

            <div className="flex flex-col">
              <h2 className="text-xl font-semibold tracking-tight text-white">
                {activeMenuItem?.label ?? "Dashboard"}
              </h2>
              <div className="flex items-center gap-2 text-xs font-medium text-white/75">
                <span>OTIC</span>
                <span>•</span>
                <span>Gestión de Inventario</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white lg:flex">
              <div className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
              Sistema Activo
            </div>

            <div className="h-8 w-px bg-white/25" />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 rounded-full border border-white/15 bg-white/8 px-2 py-1.5 text-white/90 backdrop-blur-sm transition-all duration-200 hover:border-white/25 hover:bg-white/12 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 data-[state=open]:border-white/25 data-[state=open]:bg-white/12">
                  <span className="max-w-[180px] truncate text-sm font-medium text-white/90">
                    {topbarUserLabel}
                  </span>
                  <Avatar className="h-10 w-10 border border-white/60 bg-white/95 text-green-700 shadow-sm shadow-black/5">
                    <AvatarFallback className="bg-white/95 text-sm font-semibold text-green-700">
                      {(topbarUserLabel.charAt(0) || "U").toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" sideOffset={10} className="w-56 overflow-hidden rounded-xl border-gray-200 p-0 shadow-lg">
                <DropdownMenuItem disabled className="bg-gray-50 px-4 py-3 text-gray-500 opacity-100 data-[disabled]:opacity-100">
                  <UserCircle2 className="h-4 w-4" />
                  <span className="truncate">{topbarUserLabel}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-0" />
                <DropdownMenuItem className="px-4 py-3 text-gray-700 transition-colors focus:bg-gray-100 focus:text-gray-900 data-[highlighted]:bg-gray-100 data-[highlighted]:text-gray-900" onClick={() => setLocation("/usuarios")}>
                  <Settings className="h-4 w-4" />
                  <span>Configuración</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-0" />
                <DropdownMenuItem
                  onClick={logout}
                  variant="destructive"
                  className="px-4 py-3 transition-colors text-red-700 focus:bg-red-50 focus:text-red-700 data-[highlighted]:bg-red-50 data-[highlighted]:text-red-700"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Cerrar sesión</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1600px] flex-1 animate-in fade-in p-8 duration-500">
          {showLocalAuth && (
            <div className="mb-6">
              <LocalAuthPanel authConfigured={Boolean(import.meta.env.VITE_OAUTH_PORTAL_URL?.trim() && import.meta.env.VITE_APP_ID?.trim())} />
            </div>
          )}
          {children}
        </main>
      </SidebarInset>
    </>
  );
}

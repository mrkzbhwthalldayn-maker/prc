
"use client";

import { Sidebar, Menu, sidebarClasses } from "react-pro-sidebar";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { FaBars } from "react-icons/fa";
import { useParams, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { FaFileWaveform, FaRegNewspaper } from "react-icons/fa6";
import { MdOutlineManageAccounts } from "react-icons/md";
import { IconType } from "react-icons/lib";
import { GoHome } from "react-icons/go";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { HiMiniBars2 } from "react-icons/hi2";
import ToggleTheme from "@/components/theme-toggle";
import { GiTeacher } from "react-icons/gi";
import Logout from "@/components/logout";
import { IoMdLogOut } from "react-icons/io";
import { TbMessageSearch } from "react-icons/tb";

const NavigationRailItem = ({
  href,
  collapsed = false,
  Icon,
  name,
  onClick,
}: {
  href: string;
  collapsed?: boolean;
  Icon: IconType;
  name: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement> | undefined;
}) => {
  const pathname = usePathname();
  const { lang } = useParams<{ lang: string }>();

  const localizedHref = `/${lang}${href}`;
  const isActive =
    pathname === localizedHref ||
    pathname.startsWith(`${localizedHref}/`);

  return (
    <Link
      aria-label={name}
      onClick={onClick}
      className={cn(
        "flex justify-between hover:bg-primary/10 px-4 py-2 w-[80%] mx-auto items-center gap-1 sm:gap-2",
        "whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        collapsed && "justify-center w-full rounded-none",
        isActive && "text-primary bg-primary/20"
      )}
      href={localizedHref}
    >
      {!collapsed && (
        <div>
          <span>{name}</span>
        </div>
      )}
      <div>
        <Icon size={20} />
      </div>
    </Link>
  );
};

const NavigationRailHomeItem = ({
  href,
  collapsed,
  Icon,
  name,
  onClick,
}: {
  href: string;
  collapsed: boolean;
  Icon: IconType;
  name: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement> | undefined;
}) => {
  const pathname = usePathname();
  const { lang } = useParams<{ lang: string }>();

  const localizedHref = `/${lang}${href}`;

  return (
    <Link
      onClick={onClick}
      aria-label={name}
      className={cn(
        "flex justify-between hover:bg-primary/10 px-4 py-2 w-[80%] mx-auto items-center gap-1 sm:gap-2",
        "whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        collapsed && "justify-center w-full rounded-none",
        localizedHref === pathname && "text-primary bg-primary/20"
      )}
      href={localizedHref}
    >
      {!collapsed && (
        <div>
          <span>{name}</span>
        </div>
      )}
      <div>
        <Icon size={20} />
      </div>
    </Link>
  );
};

const NavigationRail = () => {
  const [collapsed, setCollapsed] = useState<boolean>(true);

  return (
    <Sidebar
      rootStyles={{
        [`.${sidebarClasses.container}`]: {
          backgroundColor: "hsl(var(--secondary))",
        },
      }}
      rtl
      className="fixed top-0 right-0 bg-secondary h-screen"
      collapsed={collapsed}
    >
      <div
        className={cn(
          "w-full flex items-center justify-between px-2 py-2",
          collapsed && "justify-center px-0 py-2"
        )}
      >
        <Button
          dir="rtl"
          size={"icon"}
          variant={"ghost"}
          onClick={() => setCollapsed(!collapsed)}
        >
          <FaBars />
        </Button>
      </div>

      <Menu>
        <li className="my-2">
          <NavigationRailHomeItem
            collapsed={collapsed}
            href="/dashboard"
            Icon={GoHome}
            name="لوحة التحكم"
          />
        </li>

        <li className="my-2">
          <NavigationRailItem
            collapsed={collapsed}
            href="/dashboard/users"
            Icon={MdOutlineManageAccounts}
            name="الموظفين"
          />
        </li>

        <li className="my-2">
          <NavigationRailItem
            collapsed={collapsed}
            href="/dashboard/articles"
            Icon={FaRegNewspaper}
            name="المقالات"
          />
        </li>

        <li className="my-2">
          <NavigationRailItem
            collapsed={collapsed}
            href="/dashboard/faculty"
            Icon={GiTeacher}
            name="هيئة التدريس"
          />
        </li>

        <li className="my-2">
          <NavigationRailItem
            collapsed={collapsed}
            href="/dashboard/contact"
            Icon={TbMessageSearch}
            name="الرسائل"
          />
        </li>

        <li className="my-2">
          <NavigationRailItem
            collapsed={collapsed}
            href="/dashboard/regulations"
            Icon={FaFileWaveform}
            name="نماذج ولوائح"
          />
        </li>
      </Menu>
    </Sidebar>
  );
};

export const DashboardNavigation = () => {
  const [open, setOpen] = useState(false);

  const toggleOpen = () => setOpen(!open);

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger className="block md:hidden">
        <Button asChild variant={"ghost"} size={"icon"}>
          <HiMiniBars2 size={24} />
        </Button>
      </SheetTrigger>

      <SheetContent>
        <nav className="w-full mt-10">
          <ul className="flex items-center flex-col h-full text-center justify-center gap-5 w-full">
            <li className="my-2 w-full">
              <NavigationRailHomeItem
                href="/dashboard"
                Icon={GoHome}
                name="لوحة التحكم"
                collapsed={false}
                onClick={toggleOpen}
              />
            </li>

            <li className="w-full">
              <NavigationRailItem
                href="/dashboard/users"
                Icon={FaRegNewspaper}
                name="الموظفين"
                onClick={toggleOpen}
              />
            </li>

            <li className="w-full">
              <NavigationRailItem
                href="/dashboard/articles"
                Icon={MdOutlineManageAccounts}
                name="المقالات"
                onClick={toggleOpen}
              />
            </li>

            <li className="w-full">
              <NavigationRailItem
                href="/dashboard/faculty"
                Icon={GiTeacher}
                name="هيئة التدريس"
                onClick={toggleOpen}
              />
            </li>

            <li className="w-full">
              <NavigationRailItem
                href="/dashboard/contact"
                Icon={TbMessageSearch}
                onClick={toggleOpen}
                name="طلبات المراسلة"
              />
            </li>

            <li className="w-full">
              <NavigationRailItem
                href="/dashboard/regulations"
                Icon={FaFileWaveform}
                onClick={toggleOpen}
                name="نماذج ولوائح"
              />
            </li>
          </ul>
        </nav>

        <div className="flex justify-center items-center flex-col gap-1"></div>
      </SheetContent>
    </Sheet>
  );
};

export const DashboardHeader = () => {
  return (
    <header className="w-full phone-only:flex justify-between items-center hidden bg-secondary px-4 py-2">
      <DashboardNavigation />

      <div className="flex items-center gap-2">
        <ToggleTheme />
        <Logout>
          <Button variant={"destructive"} className="md:hidden" size={"icon"}>
            <IoMdLogOut className="w-4 h-4" />
          </Button>
        </Logout>
      </div>
    </header>
  );
};

export default NavigationRail;

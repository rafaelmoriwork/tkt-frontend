import type { ReactNode } from "react";
import type { Route } from "next";

export type Acl = {
  permissions: string[];
};

export type PublicRouteItem = {
  route: Route;
};

export type PrivateRouteItem = {
  title: string;
  icon: ReactNode;
  permission: string;
  route: Route;
};

export type PrivateRouteMain = {
  title: string;
  icon: ReactNode;
  RouteItems: PrivateRouteItem[];
};

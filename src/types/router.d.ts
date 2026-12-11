import "vue-router";
import type { User } from "./auth";

declare module "vue-router" {
  interface RouteMeta {
    requiresAuth?: boolean;
    guestOnly?: boolean;
    roles?: User["role"][];
  }
}

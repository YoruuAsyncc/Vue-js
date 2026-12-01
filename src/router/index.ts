import { createRouter, createWebHistory } from "vue-router";
import DashboardView from "../views/DashboardView.vue";
import ProductsView from "../views/ProductsView.vue";
import CategoryView from "../views/CategoryView.vue";
import AppLayout from "../components/layout/AppLayout.vue";

const isAuthenticated = true;

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: "/login",
      name: "login",
      component: () => import("../views/LoginView.vue"),
      meta: {
        requiresAuth: false,
        guestOnly: true,
      },
    },
    {
      path: "/",
      component: AppLayout,
      redirect: { name: "dashboard" },
      meta: {
        requiresAuth: true,
      },
      children: [
        {
          path: "dashboard",
          name: "dashboard",
          component: DashboardView,
        },
        {
          path: "products",
          name: "products",
          component: ProductsView,
        },
        {
          path: "products/:id",
          name: "product-detail",
          component: () => import("../views/ProductsDetailView.vue"),
          beforeEnter: (to) => {
            const productId = Number(to.params.id);

            if (!Number.isInteger(productId) || productId <= 0) {
              return { name: "products" };
            }
          },
        },
        {
          path: "category",
          name: "category",
          component: CategoryView,
        },
      ],
    },
  ],
});

// router guards

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated) {
    return {
      name: "login",
    };
  }

  if (to.meta.guestOnly && isAuthenticated) {
    return {
      name: "dashboard",
    };
  }
});

export default router;

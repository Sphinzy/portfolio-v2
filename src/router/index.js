import { createRouter, createWebHistory } from "vue-router";
import { watch } from "vue";
import { useLanguage } from "@/composables/useLanguage";

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/pages/Home.vue"),
    meta: { titleKey: "meta.homeTitle", descKey: "meta.homeDesc" },
  },
  {
    path: "/about",
    name: "about",
    component: () => import("@/pages/About.vue"),
    meta: { titleKey: "meta.aboutTitle", descKey: "meta.aboutDesc" },
  },
  {
    path: "/projects",
    name: "projects",
    component: () => import("@/pages/Projects.vue"),
    meta: { titleKey: "meta.projectsTitle", descKey: "meta.projectsDesc" },
  },
  {
    path: "/projects/:slug",
    name: "project-details",
    component: () => import("@/pages/ProjectDetails.vue"),
    meta: { titleKey: "meta.projectDetailsTitle", descKey: "meta.projectsDesc" },
  },
  {
    path: "/certificates",
    name: "certificates",
    component: () => import("@/pages/Certificates.vue"),
    meta: { titleKey: "meta.certificatesTitle", descKey: "meta.certificatesDesc" },
  },
  {
    path: "/contact",
    name: "contact",
    component: () => import("@/pages/Contact.vue"),
    meta: { titleKey: "meta.contactTitle", descKey: "meta.contactDesc" },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("@/pages/NotFound.vue"),
    meta: { titleKey: "meta.notFoundTitle", descKey: "meta.homeDesc" },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0, behavior: "smooth" };
  },
});

function updateHeadMeta(route) {
  const { t } = useLanguage();
  if (route.meta?.titleKey) {
    document.title = t(route.meta.titleKey);
  }
  if (route.meta?.descKey) {
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute("content", t(route.meta.descKey));
    }
  }
}

router.afterEach((to) => {
  updateHeadMeta(to);
});

const { lang } = useLanguage();
watch(lang, () => {
  updateHeadMeta(router.currentRoute.value);
});

export default router;

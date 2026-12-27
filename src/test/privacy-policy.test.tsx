import { QueryClient } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/site/Footer";
import { Preloader } from "@/components/site/Preloader";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { Route as ContactRoute } from "@/routes/contact";
import { Route as PrivacyRoute } from "@/routes/privacy-policy";

async function renderWithRouter(initialPath: string) {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });

  const PrivacyComponent = PrivacyRoute.options.component!;
  const ContactComponent = ContactRoute.options.component!;

  const privacyRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/privacy-policy",
    component: () => (
      <>
        <PrivacyComponent />
        <Footer />
        <WhatsAppButton />
      </>
    ),
  });

  const contactRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/contact",
    component: () => (
      <>
        <ContactComponent />
        <Footer />
        <WhatsAppButton />
      </>
    ),
  });

  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => (
      <>
        <Footer />
        <WhatsAppButton />
      </>
    ),
  });

  const routeTree = rootRoute.addChildren([homeRoute, privacyRoute, contactRoute]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
    context: { queryClient: new QueryClient() },
  });

  await router.load();
  return render(<RouterProvider router={router} />);
}

describe("Privacy Policy integration", () => {
  it("sets required page title and meta description on /privacy-policy", async () => {
    const head = await PrivacyRoute.options.head?.({} as never);
    const meta = head?.meta ?? [];
    expect(meta).toContainEqual({ title: "Privacy Policy | Elwoura" });
    expect(meta).toContainEqual({
      name: "description",
      content:
        "Read Elwoura's Privacy Policy to understand how we collect, use and protect personal information shared through our website and communication channels.",
    });
  });

  it("renders all Privacy Policy sections, contact details, footer link, and WhatsApp button", async () => {
    await renderWithRouter("/privacy-policy");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Privacy Policy" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Effective Date: 27 December 2026")).toBeInTheDocument();
    expect(screen.getByText("Last Updated: 27 December 2026")).toBeInTheDocument();
    expect(screen.getByText("Introduction")).toBeInTheDocument();
    expect(screen.getByText("Information We Collect")).toBeInTheDocument();
    expect(screen.getByText("How We Use Your Information")).toBeInTheDocument();
    expect(screen.getByText("Contact Form Information")).toBeInTheDocument();
    expect(screen.getByText("WhatsApp Communication")).toBeInTheDocument();
    expect(screen.getByText("Website Hosting and Third-Party Services")).toBeInTheDocument();
    expect(screen.getByText("Sharing of Information")).toBeInTheDocument();
    expect(screen.getByText("Data Security")).toBeInTheDocument();
    expect(screen.getByText("Data Retention")).toBeInTheDocument();
    expect(screen.getByText("Your Privacy Rights")).toBeInTheDocument();
    expect(screen.getByText("Third-Party Websites")).toBeInTheDocument();
    expect(screen.getByText("Changes to This Privacy Policy")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Contact Us" })).toBeInTheDocument();
    expect(screen.getByText("elwouramarketing@gmail.com")).toBeInTheDocument();
    expect(screen.getByText("Udaipur, Rajasthan, India")).toBeInTheDocument();
    expect(screen.getByText("Creative Strategy. Better Reach. Real Growth.")).toBeInTheDocument();

    const footerLinks = screen.getAllByRole("link", { name: "Privacy Policy" });
    expect(footerLinks.some((el) => el.getAttribute("href") === "/privacy-policy")).toBe(true);

    const whatsappLink = screen.getByRole("link", { name: "Chat on WhatsApp" });
    expect(whatsappLink).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/918107035735"),
    );
  });

  it("renders the privacy notice above the submit button on /contact with a /privacy-policy link", async () => {
    await renderWithRouter("/contact");

    expect(
      await screen.findByText(/We use the information you provide to respond to your enquiry/i),
    ).toBeInTheDocument();

    const links = screen.getAllByRole("link", { name: "Privacy Policy" });
    expect(links.length).toBeGreaterThanOrEqual(2);
    for (const link of links) {
      expect(link).toHaveAttribute("href", "/privacy-policy");
    }

    expect(screen.getByPlaceholderText("Your name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email address")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Phone number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Tell us about your project")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Send message/i })).toBeInTheDocument();
  });

  it("dismisses the Preloader overlay reliably after timeout", () => {
    vi.useFakeTimers();
    const { container } = render(<Preloader />);
    expect(container.firstChild).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(3200);
    });

    expect(container.firstChild).toBeNull();
    vi.useRealTimers();
  });
});

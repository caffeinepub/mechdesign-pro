# MechDesign Pro

## Current State
Single-page React app with smooth-scroll sections: Navbar, HeroSection, StatsBar, ServicesSection, AboutSection, IndustriesSection, ProcessSection, RecentProjects, TestimonialsSection, ContactSection, Footer. Blue/white/black color theme. @tanstack/react-router is installed but not yet used.

## Requested Changes (Diff)

### Add
- **TanStack Router** file-based routing: `src/frontend/src/routes/__root.tsx` and `src/frontend/src/routes/index.tsx` for homepage, `src/frontend/src/routes/services.$slug.tsx` for service detail (product) pages
- **ServiceDetailPage** — full-featured service/product detail page accessible at `/services/[slug]`. Sample page for "cad-3d-modeling" as default demo.
- **New services inspired by dmechhub.in**: 3D Printing, New Product Development (NPD) — add as service cards with new images
- **WhyChooseUs section** — 4 key differentiators with icons (Accuracy, Speed, Cost Efficiency, Quality) between AboutSection and IndustriesSection
- **"Get Quote" floating CTA** on ServiceDetailPage

### Modify
- **App.tsx / main.tsx**: Set up TanStack Router with createRouter, RouterProvider
- **ServicesSection**: Each service card "Learn More" button now navigates to `/services/[slug]`
- **RecentProjects**: Each card "View Details" button links to relevant service page
- **Navbar**: Add "Products" nav link or update "Services" to navigate by route
- Services list expanded to 8 total: CAD/3D Modeling, Structural FEA, Sheet Metal Design, Product Design, Reverse Engineering, Drafting & Documentation, 3D Printing, New Product Development

### Remove
- Nothing removed — all existing sections kept

## Implementation Plan
1. Set up TanStack Router in `main.tsx` with `createRouter` + `RouterProvider`
2. Create `src/routes/__root.tsx` with root layout (no Navbar/Footer wrapping — homepage keeps its own layout)
3. Create `src/routes/index.tsx` that renders the existing `<App />` homepage
4. Create `src/routes/services.$slug.tsx` with full ServiceDetailPage component
5. ServiceDetailPage structure:
   - Full-width dark banner with service title + breadcrumb + hero image
   - Overview section (what it is, who it's for)
   - Key Features grid (6 bullet features with icons)
   - Process/How We Work (4 steps specific to that service)
   - Technologies Used (logos/names: SolidWorks, CATIA, ANSYS, AutoCAD, etc.)
   - Related Projects (2 sample mini-cards)
   - FAQ accordion (4 questions)
   - CTA section: dark blue-black background, "Get a Free Quote" button linking to homepage contact
6. Update ServicesSection to use `<Link>` from TanStack Router on each card
7. Add 3D Printing and NPD cards to ServicesSection with new images
8. Add WhyChooseUs section to App.tsx between About and Industries
9. Create `src/components/WhyChooseUs.tsx`

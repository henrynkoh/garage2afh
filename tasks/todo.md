# Garage2AFH Landing Page — Build Plan

## Goal
Convert the HTML blueprint landing page into a modern Next.js 16 app with lead capture, flowcharts, and WA AFH-focused content.

## Checklist
- [x] Scaffold Next.js 16 + TypeScript + Tailwind
- [x] Build landing page components (header, hero, CTAs, flowcharts, footer)
- [x] Implement lead capture modal with Server Action + Zod validation
- [x] Add SVG flowchart visuals (AFH pipeline)
- [x] SEO metadata + mobile-responsive styling
- [x] Verify build passes

## Review
Built a Next.js 16 App Router landing page with:
- Yellow/black brand styling matching the original HTML blueprint
- Two interactive CTA buttons opening a lead capture modal
- Server Action (`submit-lead.ts`) with Zod validation for name, email, property type, revenue goal
- Two SVG flowcharts (full AFH pipeline + WA compliance detail)
- SEO metadata and Open Graph tags
- README with Mailchimp/ConvertKit integration instructions

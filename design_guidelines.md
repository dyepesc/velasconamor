# E-Commerce Design Guidelines: Candles & Bedroom Furniture

## Design Approach

**Reference-Based Approach** inspired by premium e-commerce leaders:
- **Shopify**: Clean product grids, clear categorization
- **Etsy**: Warm, artisanal aesthetic for home goods
- **Airbnb**: Card-based layouts with excellent imagery

**Design Principles:**
1. Visual-first product presentation with high-quality imagery
2. Warm, inviting atmosphere suitable for home goods
3. Clear categorization and effortless filtering
4. Seamless shopping experience from browse to cart

## Typography

**Font Families:** (via Google Fonts CDN)
- **Primary:** Poppins (headings, navigation, buttons)
- **Secondary:** Inter (body text, product descriptions, prices)

**Type Scale:**
- Hero/Main Headings: text-5xl lg:text-6xl font-bold
- Section Headings: text-3xl lg:text-4xl font-semibold
- Product Names: text-xl font-semibold
- Category Labels: text-sm font-medium uppercase tracking-wider
- Body Text: text-base
- Prices: text-2xl font-bold
- Small Text/Metadata: text-sm

## Layout System

**Spacing Primitives:** Tailwind units of **2, 4, 8, 12, 16, 20**
- Tight spacing: p-2, gap-2 (tags, small elements)
- Standard spacing: p-4, gap-4, m-4 (cards, buttons)
- Section spacing: py-12 md:py-16 lg:py-20
- Large spacing: p-8, gap-8 (major sections)

**Container Strategy:**
- Full-width header/footer: w-full
- Content areas: max-w-7xl mx-auto px-4
- Product grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4

## Component Library

### Navigation
- **Sticky Header:** Logo left, main nav center (Home, Candles, Beds & Nightstands), cart icon + item count badge right
- **Secondary Nav:** Category filters below main nav (collapsible on mobile)
- Search bar integrated into header with icon

### Hero Section
- **Full-width hero image** (1920x800px) showing cozy bedroom with candles
- Overlay with blurred background buttons
- Centered headline: "Transform Your Space" + subheadline
- Dual CTAs: "Shop Candles" and "Shop Bedroom Furniture" (blurred glass-morphism effect)

### Product Grid
- **Card Design:**
  - Square product image (1:1 ratio) with subtle hover zoom
  - Product name below image
  - Price prominent (large, bold)
  - Category tag (top-left corner of image)
  - "Add to Cart" button (appears on hover desktop, always visible mobile)
  - Rating stars (5-star display)

### Filtering System
- **Sidebar (desktop) / Drawer (mobile):**
  - Category toggles (Candles, Beds, Nightstands)
  - For Candles: Season checkboxes (Christmas, Spring, Summer, Fall)
  - For Beds: Size checkboxes (Single, Double, Children's)
  - Price range slider
  - "Clear Filters" link
  - Active filter pills displayed above product grid

### Product Detail Page
- **Two-column layout:**
  - Left: Large product image with thumbnail gallery below
  - Right: Product name, price, description, quantity selector, size/season dropdown (if applicable), "Add to Cart" CTA
- Related products carousel at bottom

### Shopping Cart
- **Slide-out drawer from right:**
  - Header with "Shopping Cart" title and close button
  - Cart items list (thumbnail, name, quantity controls, price, remove button)
  - Subtotal calculation
  - "Checkout" CTA button (full-width, prominent)
  - "Continue Shopping" link
- Mini cart preview on hover over cart icon in header

### Footer
- **Four-column grid:**
  - Shop (Candles, Beds, Nightstands links)
  - Customer Service (Shipping, Returns, Contact)
  - About (Our Story, Sustainability)
  - Newsletter signup form
- Social media icons
- Payment method badges
- Copyright notice

### Additional Components
- **Section Headers:** Centered with decorative line breaks
- **Featured Collections:** 2-column grid showcasing seasonal candles and bedroom sets
- **Trust Badges:** Free shipping, secure checkout, money-back guarantee (icon + text)
- **Breadcrumb Navigation:** On product detail and category pages

## Images

**Required Images:**
1. **Hero Image:** Warm, inviting bedroom scene with lit candles on nightstand (1920x800px)
2. **Product Images:** Square format (800x800px minimum):
   - Candles: Lifestyle shots with seasonal styling
   - Beds: Styled bedroom setups showing full bed
   - Nightstands: Both standalone and in-context shots
3. **Category Banners:** Rectangular headers for Candles and Beds sections (1200x400px)
4. **Lifestyle Gallery:** 4-6 images showing products in beautiful home settings

**Image Treatment:**
- Soft shadows on product cards
- Gentle rounded corners (rounded-lg)
- Consistent aspect ratios within categories
- High-quality, well-lit photography with consistent styling

**Placeholder Strategy:** Use subtle gradient backgrounds with product name text for missing images during development

## Interaction Patterns

- Smooth scroll to sections
- Instant filter updates (no page reload)
- Cart drawer slides in smoothly
- Product image zoom on hover (subtle 1.05 scale)
- Quantity selectors with +/- buttons
- Toast notifications for "Added to Cart" feedback

This design creates a premium, user-friendly e-commerce experience that showcases your candles and bedroom furniture beautifully while providing intuitive navigation and seamless shopping functionality.
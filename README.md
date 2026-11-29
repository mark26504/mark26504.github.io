# -mark26504.github.io

Personal portfolio website showcasing my .NET backend development skills and projects.

Mark Sameeh is a Back-End .NET Developer and Information Technology graduate (July 2026).

- [GitHub](https://github.com/mark26504)
- [LinkedIn](https://www.linkedin.com/in/marksameeh)

## Local preview

Serve the repository root with a local static preview at `http://127.0.0.1:5500`. Open the homepage, a page under `projects/`, or `credits.html` for the artwork credits. Use a preview that supports byte ranges for video seeking. The site uses HTML, CSS, vanilla JavaScript, and SVG with no package installation or build step. Keep test output and browser profiles in the ignored `.hero-final-review/` directory or outside the repository.

## Project status

Phases 1 through 10 are complete, including the Phase 7.1 Hero and About Me enhancement. The sticky navbar links to Home, About, Projects, Skills, and Contact, with a GitHub shortcut, Download CV, and a keyboard-accessible mobile menu. On mobile the enhanced menu starts collapsed, and the full navigation remains available without JavaScript. Phase 11 is GitHub Pages Deployment, pending manual approval.

The hero uses the approved, unchanged `assets/images/profile/mark-profile.png` with two cyan rings. C#, SQL Server, and Redis sit on the left, and ASP.NET Core, EF Core, and Docker sit on the right. Once the decoded portrait's stage is in view, the entrance reveals the rings at 0–500 ms, slides the portrait up from the Hero divider at 300–1800 ms, and staggers the badges at 700–2100 ms. The portrait stays still at the divider as the badges float gently. The composition is visible with reduced motion or JavaScript disabled. The hero stacks below `64rem`.

The technology grid uses eight local SVGs. It includes the Devicon C# mark, the .NET and EF Core project logos, GitHub’s Actions navigation icon, and licensed Primer symbols for ASP.NET Core, SQL Server, Redis, and Docker. See [Credits & Licenses](credits.html) for individual sources, licenses, and trademark notices.

The Redis artwork and notice appear on the credits page, linked from the footer.

About Me places the biography alongside the relocated original Conceptual Backend Stack from `64rem`. The original SVG, runtime particles, deployment illustration, and pause/resume control move together. The continuous effects pause offscreen and in hidden tabs. The diagram stays readable with reduced motion or JavaScript disabled.

Personal details and the four highlights appear below a divider. Education spans the full information panel above Location, Availability, and Work Preference. The panel and highlights sit side by side from `64rem`, and the statistics use four columns from `80rem`. The 36 endpoints belong to the Library Management API. The featured project count covers the Library Management API, Eatopia API, E-Commerce API, and Gym Management System. The education entry records a Bachelor's Degree in Computers and Information Technology, with a specialization in Information Technology, from the Faculty of Computers and Information Technology at The Egyptian E-Learning University (EELU), graduated July 2026.

Selected Work shows those four projects with local 4:3 WebP covers from the supplied promotional artwork. The carousel shows one complete card on mobile, two from `48rem`, and three from `64rem`. It supports arrows, pagination, keyboard navigation, and native horizontal scrolling with scroll snap. The track also works without JavaScript. The cards link to their GitHub repositories, and the Library Management API card also links to its deployed Swagger documentation.

The Library card's cover, title, and Explore Project action open its [case study](projects/library-management.html). The same action opens the [Eatopia](projects/eatopia.html), [E-Commerce](projects/ecommerce.html), and [Gym Management System](projects/gym.html) case studies from their cards.

The Library and E-Commerce covers show illustrated Swagger screens. The Library cover uses an illustrative hostname, shows an “Admin” group, and labels borrowing returns `PUT`. The [deployed Swagger specification](https://library-management-api.runasp.net/swagger/v1/swagger.json) groups user administration under Users and lists `POST` for borrowing returns. The E-Commerce artwork says “Clean Architecture.” Its case study documents the actual project references and patterns. The Gym cover shows sample dashboard counts.

Publication clearance for the third-party marks embedded in the supplied covers is unverified. Review the applicable [Docker](https://www.docker.com/legal/trademark-guidelines/), [Microsoft](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks), [Redis](https://redis.io/legal/redis-trademark-policy/), [Stripe](https://stripe.com/legal/marks), and [Swagger](https://swagger.io/license/) terms before publishing the artwork.

## Technical Skills

[Technical Skills](index.html#skills) follows Selected Work. One panel groups skills into six rows for Backend Development, Databases & Caching, Architecture & Patterns, Security & Authentication, DevOps & Deployment, and Development Tools. Category icons and headings sit above the tags on narrow screens and alongside them from `48rem`. The Skills link uses the shared sticky header offset and active section tracking.

## Contact

[Contact](index.html#contact) provides five direct links for email, phone, WhatsApp, LinkedIn, and GitHub. The phone number is isolated left-to-right and the external websites open in a new tab. On narrow screens, the links appear above the decorative SVG. From `64rem`, the introduction and illustration sit alongside the five cards. The SVG shows particles moving along communication paths and shares its pause state with the About control. The illustration remains visible with reduced motion or JavaScript disabled.

## Footer and CV

The homepage footer uses the shared container with a top divider, the MS. logo, a copyright year that updates in JavaScript with a 2026 fallback, and links to Home and Credits & Licenses. Back to top respects reduced motion and the sticky header.

Download CV in the desktop navbar, mobile menu, and Hero saves `Mark_Sameeh_CV.pdf` using a relative link and the native HTML `download` attribute. To update it, replace `assets/documents/Mark_Sameeh_CV.pdf` with the approved PDF under the same filename, then verify the download from both controls.

## Library Management API case study

The case study uses `css/projects.css` and `js/projects.js` for reusable layouts and an optional fullscreen image viewer. Every technical section and figure is visible in the page flow. The viewer supports zoom, reset, panning, keyboard access, and focus restoration. Figure links also open the image directly without JavaScript. Future case studies should reuse this structure and add previous or next links as their destinations become available.

Use `.case-main` and `.case-hero` on new case study pages so they inherit the shared hero inset of about 24–32px on mobile and 32–48px on desktop. The hero stacks below `64rem` and top-aligns the copy and cover in two columns. For Solution Explorer captures, crop blank space below the last project while preserving the entire header, toolbar, and project tree. Keep the native image proportions and set the HTML dimensions to match the cropped file.

The case study was checked against [LibraryManagementAPI at `0790454`](https://github.com/mark26504/LibraryManagementAPI/tree/079045485714d6249aabcdaae38a6a55e3c0eaba) and the [deployed v1 OpenAPI document](https://library-management-api.runasp.net/swagger/v1/swagger.json). The solution targets .NET 10 and contains seven projects. The 36 operations are counted by HTTP method and path and exclude `/health` and `/health/ready`. The source places JWT generation in Services and configures separate health probes. The public HTTPS Swagger link was checked directly. IIS, hosted SQL Server 2025, availability limits, and hosted email restrictions are documented by the project. Postman checks and CI deployment probes provide separate kinds of evidence, with no automated unit, integration, regression, or coverage result asserted.

The case study reuses `assets/images/projects/library-management.webp`. The five authentic screenshots, verified ERD, and three original diagrams are in `assets/images/projects/library/`. The screenshots use lossless WebP. The published Postman copy masks workspace and account labels and an unrelated collection name. The Docker Desktop copy masks three local container IDs and the account badge. The GitHub Actions copy masks two profile images. The Solution Explorer and Swagger captures required no redaction. The Solution Explorer copy crops the blank bottom area to 607 × 420. The schema artwork now uses the EF Core default name `__EFMigrationsHistory`.

## Eatopia API case study

The case study follows the Library layout and image viewer. Eatopia was a collaborative graduation project with three backend developers. The [reviewed source at `287feeb`](https://github.com/mark26504/Eatopia-Backend/tree/287feebd2dd370370a43f0dacc67d031442139fb) has four projects targeting .NET 8 and 93 distinct v1 controller operations. The count excludes unversioned routes and the SignalR hub. Source code confirms the Python integration, and the public repository provides local Swagger setup.

The diagrams in `assets/images/projects/eatopia/` show all 28 application tables plus EF migration history, with one overview and seven module diagrams. Solid connectors represent migration-defined foreign keys. Dashed connectors mark EF mappings with no matching constraint in the checked-in DDL. The current model and repair SQL name the chat type column `MessageType`, while the supplied SQL Server capture shows `MediaType`. The supplied Solution Explorer and Swagger PNGs are displayed directly. The raw database captures served as references.

The public demo at `assets/videos/eatopia/eatopia-demo-public.mp4` preserves the full 2:12 recording, original frame size, playback speed, and audio track. The exported frames permanently mask local file details, account and profile information, sensitive form values, and identifying community and chat content. The original recording stays local and is ignored by Git. The native player uses `preload="metadata"` and starts on request.

## E-Commerce API case study

The [E-Commerce case study](projects/ecommerce.html) uses the shared case study layout, hero spacing, and image viewer. [The reviewed source at `027cc79`](https://github.com/mark26504/ECommerce-ASP.NET-Core-Web-API/tree/027cc79ce74d59246910294b7868c3759038b15e) contains eight projects and 16 REST method and route pairs, excluding MVC actions. The Web API targets .NET 8 and the dashboard targets .NET 9. The two SQL Server schemas contain 14 application tables and two migration history tables. The page documents the direct references, generic repository and Unit of Work, specifications, service injection, DTO mapping, typed results, error middleware, and response caching.

The eight supplied screenshots and five original SVGs are in `assets/images/projects/ecommerce/`. The Postman images mask workspace and account labels. The product screenshot’s bearer token remains masked, and its desktop taskbar was cropped. SQL Server reference captures stayed out of public assets. The diagrams separate compile-time references, SQL Server and Redis storage, and Stripe PaymentIntent creation from order persistence.

Manual Postman evidence shows the authenticated product list and basket creation returning HTTP 200. Redis Insight shows the cached product response and saved basket with their remaining TTLs. The supplied local session ran Redis in Docker, recorded a successful PING, and loaded the dashboard login. Stripe was reviewed in source, and the session completed no payments. The product query code returns page index 1 regardless of the supplied index.

The maintenance commit upgraded AutoMapper to 15.1.4 and removed the legacy MVC Core package while retaining the ASP.NET Core framework reference. The supplied session recorded a successful Release build and a transitive vulnerability audit with no known findings across eight projects at that time. Nullable-reference warnings remained.

## Gym Management System case study

The [Gym case study](projects/gym.html) uses the shared case study layout, responsive hero, and image viewer. The [reviewed source at `dcd95e6`](https://github.com/mark26504/gym-management-system/tree/dcd95e6b8b68471dbdd5953428a115c4612ed019) contains three .NET 9 projects with direct references from Presentation to Business Logic to Data Access. It uses injected services, a generic repository and specialized repositories, a Unit of Work, and AutoMapper profiles for ViewModels.

One SQL Server database contains seven gym tables, seven Identity tables, and one EF migration history table. Health information shares the Members table. Memberships and MemberSessions have composite keys. Identity uses cookie authentication with the Admin and SuperAdmin roles. The five supplied UI screenshots and three source-based diagrams are in `assets/images/projects/gym/`. The SQL Server reference captures stay private.

The local maintenance session recorded database migration, MVC startup, and a Release build with zero errors and 38 warnings. The maintenance revision upgraded AutoMapper from 15.0.1 to 15.1.4 and removed the legacy scaffolding package. The supplied transitive dependency audit reported no known findings across the three projects at that time.

The case study embeds the unchanged Gym demo at `assets/videos/gym/gym-demo-public.mp4`. The native player preserves the full 2:44.80 recording at 1920 × 1080, including its original audio track. The recording and the original Admins and Sessions screenshots show fictional test data. Sign-in password values are masked in the recording.

## Production readiness

The intended GitHub Pages origin is `https://mark26504.github.io/`. The repository root contains the homepage, `.nojekyll`, `robots.txt`, and `sitemap.xml`. Canonical and social-sharing URLs use the intended origin. Page navigation, media, favicon references, and the CV use document-relative paths. Case study videos defer below-fold loading in browsers that support it and retain native controls and metadata preloading.

Phase 10 verified the six HTML pages in Chrome at widths from 320 to 1920 px, checked local links and assets, and confirmed that the approved PDF, portrait, screenshots, and videos were preserved. At 393 px, the Credits page can reflow when the web font loads. The two LinkedIn URLs returned a bot-block response. Third-party cover artwork clearance and public-host validation remain open. The videos have no caption tracks. Media privacy review sampled frames and inspected the public screenshots.

See [AGENTS.md](AGENTS.md) for development conventions and the remaining roadmap.

# Bricknet - Construction Company Website (HTML)

This is a flexible and modern HTML boilerplate for construction company websites. It uses **TailwindCSS v4**, **Vite** as the build tool, and **Handlebars** for templating. It's designed to power landing pages and is perfect for developers looking to build fast, customizable, static websites with dynamic structure.

## 📑 Table of Contents

- [Features](#-features)
- [Packages](#-packages)
  - [CSS & Styling](#-css--styling)
  - [UI & Interaction](#-ui--interaction)
  - [Media](#-media)
  - [Development](#-development)
- [Installation & Usage](#-installation--usage)
  - [Prerequisites](#prerequisites)
  - [Getting Started](#getting-started)
- [Dynamic Data via JSON](#-dynamic-data-via-json)
- [Mailchimp](#-mailchimp)
- [Contact Form (Formspree)](#-contact-form-formspree)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)
- [Deployment](#-deployment)
  - [Deploying to Vercel](#deploying-to-vercel)
  - [Deploying to Netlify](#deploying-to-netlify)
  - [Deploying to Shared Hosting via FTP](#deploying-to-shared-hosting-via-ftp)
- [Contact](#-contact)

---

## 🚀 Features

- 🎨 Latest Tailwind CSS v4
- 🧩 Zero Dependency – No jQuery
- 📝 SEO-ready commented HTML5 files
- ✅ Valid HTML5 & CSS3
- 📊 Well-written code
- 📱 Responsive layout
- 🖼️ Retina-ready
- 📜 Onepage layout option with smooth scroll
- 🎭 Color options
- 🔤 Font options
- 🎭 Duotone icon option with https://github.com/phosphor-icons/web
- 🔤 Font icon option with https://github.com/phosphor-icons/web
- 🖼️ Image background option
- 🎬 Video background option
- 📲 Offcanvas mobile menu and info panel
- 🔔 Notification bar
- 💬 Modal popup
- ✨ Animations on scroll with AOS.js
- 🔄 Slider with animated captions Swiper.js
- 🔍 Filterable gallery with Shuffle.js
- 📧 Mailchimp compatible
- 📝 Contact form without page refresh
- 🎥 Video player HTML5, YouTube and Vimeo video support with Plyr
- ⚡ Built with Vite for super-fast development
- 🎨 TailwindCSS v4 for styling
- 🯙 Handlebars for templating with support for partials
- 📂 Dynamic content sections driven by JSON data
- 📨 Contact form powered by Formspree
- 🔁 Live reload on changes (including partials)

## 📂 File Structure

### Important Locations

- **Custom CSS Files**: Located in `public/css/`
- **Main JavaScript File**: Located in `public/js/`

## 📦 Packages

This project utilizes the following high-quality packages:

### 🎨 CSS & Styling

- [**Tailwind CSS**](https://github.com/tailwindlabs/tailwindcss) - Utility-first CSS framework for rapidly building custom user interfaces with a highly configurable design system
  - **Integration**: The project uses Tailwind CSS v4 with the Vite plugin for seamless integration
  - **Configuration**: Custom theme settings are defined in `src/styles/tailwind-config.css` using the `@theme` directive
  - **Usage**: Import Tailwind in `src/styles/main.css` with `@import 'tailwindcss'`
  - **Dependencies**: Requires `tailwindcss` and `@tailwindcss/vite` packages (already included in package.json)
  - **Customization**: Modify colors, fonts, and spacing in the `@theme` section of the config file
  - **Implementation Example**:
    ```html
    <!-- Button with Tailwind classes -->
    <button
      class="bg-primary-orange hover:bg-primary-orange/90 text-base-white px-6 py-3 rounded-full transition-colors"
    >
      Get Started
    </button>
    ```
  - **Project Structure**:
    - `vite.config.js` - Contains Tailwind plugin configuration
    - `src/styles/tailwind-config.css` - Custom theme configuration
    - `src/styles/main.css` - Main CSS file with Tailwind imports
- [**@tailwindcss/typography**](https://github.com/tailwindcss/typography) - Plugin that provides a set of prose classes for beautiful typographic defaults
  - **Usage**: Imported in `main.css` with `@plugin "@tailwindcss/typography"`
  - **Implementation**: Use `prose` classes for rich text content formatting
  - **Example**:
    ```html
    <article
      class="prose prose-neutral prose-headings:text-secondary-navy prose-p:text-base-grey max-w-none"
    >
      <h2>Section Title</h2>
      <p>This content will be styled with beautiful typography defaults.</p>
    </article>
    ```
  - **Customization**: The project includes custom prose styles in `src/styles/style.css` with the `.prose-custom` class

### 🎮 UI & Interaction

- [**Phosphor Icons**](https://github.com/phosphor-icons/web) - Flexible icon family with 6 weights and improved performance for modern web applications
- [**Swiper**](https://github.com/nolimits4web/swiper) - Modern touch slider with hardware-accelerated transitions for mobile websites and web applications (now using CDN)
- [**AOS**](https://github.com/michalsnik/aos) - Animate On Scroll library for elegant scroll animations (now using CDN)
- [**Shuffle**](https://github.com/glen-cheney/Shuffle) - Categorize, sort, and filter a responsive grid of items (now using CDN)
- [**Toastify-js**](https://github.com/apvarun/toastify-js) - Notification library for displaying toast messages (now using CDN)

### 🎬 Media

- [**Plyr**](https://github.com/sampotts/plyr) - Simple, lightweight and customizable media player for HTML5, YouTube and Vimeo with accessibility features (now using CDN)

### 🛠️ Development

- [**Handlebars Helpers**](https://github.com/helpers/handlebars-helpers) - Collection of 130+ Handlebars helpers in 20+ categories for extending templates with powerful functionality

## 🌐 CDN Assets

The project loads a small set of third‑party assets from CDNs. These are referenced in `src/partials/head.html` (stylesheets) and `src/partials/layout-default.html` (scripts).

### CSS (in `src/partials/head.html`)

- **Google Fonts – Inter**: `https://fonts.googleapis.com/css2?family=Inter:...&display=swap`
  - Purpose: Primary font family
- **Phosphor Icons (Regular, v2.1.2)**: `https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css`
  - Purpose: Icon font styles
- **AOS (v2.3.4)**: `https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.min.css`
  - Purpose: Scroll animations styles
- **Swiper (v12)**: `https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css`
  - Purpose: Slider styles
- **Plyr (v3.8.3)**: `https://cdn.jsdelivr.net/npm/plyr@3.8.3/dist/plyr.min.css`
  - Purpose: Media player styles
- **Toastify (v1.12.0)**: `https://cdn.jsdelivr.net/npm/toastify-js@1.12.0/src/toastify.min.css`
  - Purpose: Toast notification styles

Also included after the CDN styles:

- `public/css/custom.css`
- `src/styles/main.css` (via `{{resolve-from-root "../styles/main.css"}}`)

### JavaScript (in `src/partials/layout-default.html`)

- **AOS (v2.3.4)**: `https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.min.js`
- **Swiper (v12)**: `https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js`
- **Plyr (v3.8.3)**: `https://cdn.jsdelivr.net/npm/plyr@3.8.3/dist/plyr.min.js`
- **Shuffle.js (v6.1.2)**: `https://cdn.jsdelivr.net/npm/shufflejs@6.1.2/dist/shuffle.min.js`
- **Toastify (v1.12.0)**: `https://cdn.jsdelivr.net/npm/toastify-js@1.12.0/src/toastify.min.js`
- **Main script**: `/js/main.js` (served from `public/js/main.js`)

Notes:

- Versions above reflect the exact references in the partials. Update the URLs in the partials to change versions.
- If you prefer self‑hosting, you can download these assets and reference them locally instead of via CDN.

## 📦 Installation & Usage

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v20 or higher)
- [npm](https://www.npmjs.com/)
- [yarn](https://v3.yarnpkg.com/) (v3 recommended)

### Getting Started

1. **Install Dependencies**

   ```bash
   yarn install
   # or
   npm install
   ```

2. **Run the Development Server**

   ```bash
   yarn dev
   # or
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

3. **Build for Production**

   ```bash
   yarn build
   # or
   npm run build
   ```

   Output files will be available in the `dist` directory.

4. **Preview the Production Build**

   ```bash
   yarn preview
   # or
   npm run preview
   ```

5. **Format Code**

   ```bash
   yarn format
   # or
   npm run format
   ```

6. **Optimize Images**

   Processes images from the `src/images` directory and saves optimized versions to the `public/images` folder. This script can modify files within the `scripts` folder and performs the following operations:
   - Converts raster images (jpg, jpeg, png, gif, tiff, bmp) to WebP format with 100% quality
   - Removes original files after conversion
   - Optimizes and copies SVG files to the destination directory
   - Preserves video files during directory cleaning

   ```bash
   yarn optim:image
   # or
   npm run optim:image
   ```

7. **Optimize Videos**

   Processes videos from the `src/images` directory and saves optimized versions to the `public/images` folder. This script can modify files within the `scripts` folder and performs the following operations:
   - Creates standard (1080p) and mobile-optimized (720p) versions of MP4 videos
   - Maintains aspect ratio during optimization
   - Extracts first frames as fallback poster images
   - Uses ffmpeg for video processing with specific encoding parameters

   ```bash
   yarn optim:video
   # or
   npm run optim:video
   ```

8. **Optimize All Media**

   Processes all media (images and videos) from the `src/images` directory and saves optimized versions to the `public/images` folder. This command runs both the image and video optimization scripts sequentially.

   ```bash
   yarn optim:media
   # or
   npm run optim:media
   ```

9. **Generate Favicon**

   Generate favicon assets from source files. The source favicon files are located in the `src/favicon` directory and the processed favicon files are output to the `public` directory. This script can modify files within the `scripts` folder and performs the following operations:
   - Converts SVG source files to various favicon formats
   - Generates HTML markup for favicon inclusion
   - Creates favicon.ico, apple-touch-icon.png, and site.webmanifest files
   - Updates the favicon-meta.html partial in the src/partials directory

   ```bash
   yarn generate:favicon
   # or
   npm run generate:favicon
   ```

   This command processes the source favicon files (PNG and SVG) and generates various sizes and formats required for different devices and browsers, including favicon.ico, apple-touch-icon.png, and site.webmanifest.

10. **Generate Placeholder**

Generate placeholder HTML files for development and testing. This script creates simplified versions of your pages with minimal styling for rapid prototyping and testing.

```bash
yarn generate:placeholder
# or
npm run generate:placeholder
```

This command processes your source files and creates placeholder versions in the placeholder directory, which can be useful for development and testing without the full styling and functionality.

---

## 📂 Dynamic Data via JSON

The website content is dynamically generated from a JSON file located at:

```
src/data/*.json
```

To add, remove, or reorder content, simply update the `*.json` file.

---

## 📧 Mailchimp

Replace:

YOUR_DC → your Mailchimp datacenter (e.g. us21).

YOUR_U_ID → your Mailchimp u= value.

YOUR_LIST_ID → your Mailchimp id= value.

YOUR_F_ID → the hidden f_id param (Mailchimp now includes this in new embed forms).

Keep the hidden honeypot field (b_YOUR_U_ID_YOUR_LIST_ID) for anti-spam.

---

## 📨 Contact Form (Formspree)

This project includes a ready-to-go contact form using [Formspree](https://formspree.io/).

You **must update** the form `action` attribute with your own Formspree endpoint URL for the form to work correctly.

**Example:**

```html
<form
  action="https://formspree.io/f/your-form-id"
  method="POST"
  id="contact-form"
>
  <!-- form fields here -->
</form>
```

**Setup:**

- Sign up at [Formspree](https://formspree.io/)
- Create a new form
- Replace the `action` URL with your new Formspree endpoint

Form submissions are handled using a standalone JavaScript file which displays a confirmation message without reloading the page.

---

## 🛠️ Troubleshooting

### Hot Module Reload (HMR) Not Working?

If changes stop appearing automatically in the browser:

1. Stop the development server.
2. Restart the server:

   ```bash
   yarn dev
   # or
   npm run dev
   ```

---

## 📄 License

This project is for commercial use only. A commercial license must be purchased at [PeterDraw Studio](https://peterdraw.studio/).

---

## 🚀 Deployment

This section provides step-by-step instructions for deploying your project on popular hosting platforms. Follow these guides to get your site live on either Vercel or Netlify.

### Deploying to Vercel

Vercel offers a seamless deployment experience for Vite projects with automatic detection and configuration.

#### Prerequisites

- A [Vercel account](https://vercel.com/signup)
- Git repository with your project (GitHub, GitLab, or Bitbucket)

#### Option 1: Deploy via Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Log in to your [Vercel dashboard](https://vercel.com/dashboard)
3. Click on "New Project"
4. Import your Git repository
5. Vercel will automatically detect your Vite project and suggest the following settings:
   - Build Command: `npm run build` or `yarn build`
   - Output Directory: `dist`
6. Click "Deploy" to start the deployment process

#### Option 2: Deploy via Vercel CLI

1. Install the Vercel CLI globally:

   ```bash
   npm install -g vercel
   ```

2. Navigate to your project directory and run:

   ```bash
   vercel
   ```

3. Follow the prompts to log in and configure your project
4. Vercel will automatically detect your Vite project and deploy it

#### Environment Variables

To use environment variables in your Vite project on Vercel:

1. Add environment variables in the Vercel dashboard under Project Settings > Environment Variables
2. Prefix your variables with `VITE_` to make them accessible in your client-side code
3. Access them in your code using `import.meta.env.VITE_YOUR_VARIABLE`

#### Custom Domain

1. Go to your project in the Vercel dashboard
2. Navigate to "Settings" > "Domains"
3. Add your custom domain and follow the verification steps

### Deploying to Netlify

Netlify provides an easy way to deploy Vite projects with continuous deployment from Git.

#### Prerequisites

- A [Netlify account](https://app.netlify.com/signup)
- Git repository with your project (GitHub, GitLab, or Bitbucket)

#### Option 1: Deploy via Netlify Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Log in to your [Netlify dashboard](https://app.netlify.com/)
3. Click on "New site from Git"
4. Select your Git provider and repository
5. Configure build settings:
   - Build Command: `npm run build` or `yarn build`
   - Publish Directory: `dist`
6. Click "Deploy site"

#### Option 2: Deploy via Netlify CLI

1. Install the Netlify CLI globally:

   ```bash
   npm install -g netlify-cli
   ```

2. Navigate to your project directory and run:

   ```bash
   netlify init
   ```

3. Follow the prompts to connect your repository and configure your build settings
4. Deploy your site with:
   ```bash
   netlify deploy --prod
   ```

#### Environment Variables

To use environment variables in your Vite project on Netlify:

1. Add environment variables in the Netlify dashboard under Site Settings > Build & Deploy > Environment
2. Prefix your variables with `VITE_` to make them accessible in your client-side code
3. Access them in your code using `import.meta.env.VITE_YOUR_VARIABLE`

#### Custom Domain

1. Go to your site in the Netlify dashboard
2. Navigate to "Site settings" > "Domain management"
3. Click on "Add custom domain" and follow the verification steps

### Troubleshooting Deployment Issues

#### Common Vercel Issues

- **Build Failures**: Check your build logs in the Vercel dashboard for specific errors
- **Environment Variables**: Ensure all required environment variables are properly set
- **Path Aliases**: If using path aliases, verify your `vite.config.js` is properly configured

#### Common Netlify Issues

- **Build Command**: Ensure your build command is correctly set to `npm run build` or `yarn build`
- **Publish Directory**: Verify the publish directory is set to `dist`
- **Redirects**: For single-page applications, you may need to add a `_redirects` file in your public directory with:
  ```
  /* /index.html 200
  ```

### Deploying to Shared Hosting via FTP

For traditional web hosting that supports FTP access, follow these steps to deploy your Bricknet project.

#### Prerequisites

- FTP client software (such as [FileZilla](https://filezilla-project.org/), [Cyberduck](https://cyberduck.io/), or [WinSCP](https://winscp.net/))
- FTP credentials from your hosting provider:
  - FTP server/host address
  - Username
  - Password
  - Port (usually 21 for standard FTP)

#### Step-by-Step File Upload Process

1. **Build your project for production**:

   ```bash
   yarn build
   # or
   npm run build
   ```

2. **Connect to your server via FTP**:
   - Open your FTP client
   - Enter your FTP credentials (host, username, password, port)
   - Click Connect/Login

3. **Navigate to the appropriate directory**:
   - Locate your website's root directory (often called `public_html`, `www`, `htdocs`, or `web`)
   - If you want to install in a subdirectory, navigate to or create that directory

4. **Upload the contents of the `dist` directory**:
   - Select all files and folders from your local `dist` directory
   - Upload them to the server directory
   - Ensure file transfer mode is set appropriately (ASCII for text files, Binary for images/media)

#### Recommended File Structure on Server

```
public_html/               # Root web directory on your server
├── index.html             # Main entry point
├── assets/                # Contains CSS, JS, and other assets
│   ├── css/
│   ├── js/
│   └── images/
└── other directories...   # Other directories from your build
```

#### Post-Deployment Configuration

1. **Verify file permissions**:
   - HTML, CSS, JS files: 644 (rw-r--r--)
   - Directories: 755 (rwxr-xr-x)
   - Adjust if needed using your FTP client's permission settings

2. **Configure server**:
   - If your hosting uses Apache, ensure the `.htaccess` file is uploaded with proper redirects
   - For Nginx servers, you may need to contact your hosting provider to configure redirects

3. **Test your website**:
   - Visit your domain in a web browser
   - Test all major functionality
   - Check for any missing assets or broken links

#### Common Troubleshooting Tips for FTP Deployment

- **404 Errors**: Ensure index.html is in the root directory and named correctly
- **Missing Assets**: Check file paths; they should be relative to the root
- **Permission Issues**: If pages don't load or show errors, verify file permissions
- **Blank Page**: Check browser console for JavaScript errors; ensure all required files were uploaded
- **Slow Loading**: Consider enabling GZIP compression on your server if available
- **FTP Connection Issues**:
  - Verify credentials are correct
  - Try passive mode if connection fails
  - Check if your hosting provider requires FTPS (FTP over SSL)

---

## 💬 Contact

For more information, visit [PeterDraw Studio](https://peterdraw.studio/).

Email: hello@peterdraw.studio

Location: Bintaran Wetan, Piyungan, Bantul, Yogyakarta, Indonesia

Phone: +62 81 395 880 885

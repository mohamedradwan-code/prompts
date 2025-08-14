# Prompt Recipes Hub

## Overview

Prompt Recipes Hub is a static web application that serves as a curated collection of AI prompts for various use cases. The platform focuses on providing high-quality, categorized prompts for AI tools like ChatGPT and Claude, with features for easy copying, searching, and filtering. The application is designed as a monetizable content platform with integrated advertising support and premium content offerings.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Static Web Application**: Built with vanilla HTML, CSS, and JavaScript for simplicity and fast loading
- **Single Page Application (SPA)**: All functionality contained within a single HTML file with dynamic content rendering
- **Component-Based Structure**: JavaScript handles dynamic rendering of prompt cards, modals, and interactive elements
- **Responsive Design**: CSS Grid and Flexbox layouts ensure compatibility across desktop and mobile devices

### Content Management
- **Hardcoded Data Structure**: Prompt recipes stored as JavaScript objects in an array for immediate availability
- **Category-Based Organization**: Prompts organized by categories (Development, Writing, etc.) for easy navigation
- **Search and Filter System**: Client-side search functionality for real-time prompt discovery
- **Copy-to-Clipboard Integration**: Built-in functionality for easy prompt copying

### Styling and Design
- **CSS Custom Properties**: Centralized theming system using CSS variables for consistent design
- **Modern Design System**: Gradient backgrounds, shadows, and smooth transitions for professional appearance
- **Typography**: Google Fonts (Inter) integration for clean, readable text
- **Icon System**: Feather Icons for consistent iconography throughout the interface

### Monetization Infrastructure
- **Google AdSense Integration**: Prepared ad slots for banner and display advertising
- **Premium Content Strategy**: CTA sections designed to promote premium prompt collections
- **Scalable Ad Placement**: Multiple ad zones strategically placed for optimal revenue generation

## External Dependencies

### Content Delivery Networks (CDNs)
- **Google Fonts**: Typography delivery for Inter font family
- **Feather Icons**: Icon library served via unpkg CDN for lightweight iconography
- **Google AdSense**: Advertising platform integration for monetization

### Third-Party Services
- **Google AdSense**: Primary advertising revenue platform with placeholder publisher IDs ready for configuration
- **Browser APIs**: Clipboard API for copy functionality, DOM manipulation for dynamic content

### Development Tools
- **No Build Process**: Designed to run directly in browsers without compilation or bundling
- **Static Hosting Ready**: Compatible with any static hosting service (Netlify, Vercel, GitHub Pages)
- **SEO Optimized**: Meta tags and semantic HTML structure for search engine visibility
# Sanavide - Software Development Company Website

A modern, animated software development agency website built with Next.js frontend and Django backend.

## 🚀 Features

### Frontend (Next.js)
- **Modern Design**: Clean, minimalistic layout with custom color scheme (#123dab primary, #e5a8a6 secondary)
- **Animations**: Smooth transitions and micro-animations using Framer Motion
- **Responsive**: Mobile-first design that works on all devices
- **Dark Mode**: Toggle between light and dark themes
- **SEO Optimized**: Next.js metadata and structured data
- **Performance**: Optimized images and fast loading times

### Backend (Django)
- **REST API**: Django REST Framework with comprehensive endpoints
- **Content Management**: Django admin panel for easy content management
- **Database**: SQLite for development (easily configurable for production)
- **CORS**: Configured for frontend-backend communication
- **Email**: Contact form with email notifications

### Pages
- **Home**: Hero section, services preview, featured portfolio, blog highlights, CTA
- **Services**: Custom Software Development, AI Software Development, Talent Hiring
- **Portfolio**: Project showcase with filtering and detailed views
- **Case Studies**: In-depth project analysis with metrics and results
- **Blog**: Article listing with search and category filtering
- **Resources**: Guides, templates, checklists, and tools
- **About**: Company story, team members, mission, vision, values
- **Contact**: Contact form with validation and submission

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Axios** - HTTP client for API calls

### Backend
- **Django 5.2** - Python web framework
- **Django REST Framework** - API framework
- **Django CORS Headers** - CORS handling
- **Pillow** - Image processing
- **SQLite** - Database (development)

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- Git

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment**
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install django djangorestframework django-cors-headers pillow python-decouple
   ```

4. **Run migrations**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

6. **Seed database with sample data**
   ```bash
   python manage.py seed_data
   ```

7. **Start Django server**
   ```bash
   python manage.py runserver
   ```

   The Django API will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   The Next.js app will be available at `http://localhost:3000`

## 🗄️ Database Models

### Core Models
- **Category** - Content categorization
- **Tag** - Content tagging system
- **TeamMember** - Team member profiles
- **Service** - Service offerings
- **PortfolioProject** - Project portfolio
- **CaseStudy** - Detailed project case studies
- **BlogPost** - Blog articles
- **Resource** - Downloadable resources
- **ContactSubmission** - Contact form submissions
- **NewsletterSubscription** - Newsletter signups
- **CompanyInfo** - Company information

## 🔌 API Endpoints

### Base URL: `http://localhost:8000/api/`

- `GET /categories/` - List all categories
- `GET /tags/` - List all tags
- `GET /team/` - List team members
- `GET /services/` - List services
- `GET /services/featured/` - Featured services
- `GET /portfolio/` - List portfolio projects
- `GET /portfolio/featured/` - Featured projects
- `GET /case-studies/` - List case studies
- `GET /blog/` - List blog posts
- `GET /blog/featured/` - Featured blog posts
- `GET /resources/` - List resources
- `POST /contact/` - Submit contact form
- `POST /newsletter/` - Subscribe to newsletter
- `GET /company/current/` - Get company info

## 🎨 Customization

### Colors
The color scheme can be customized in `frontend/tailwind.config.ts`:
- Primary: `#123dab`
- Secondary: `#e5a8a6`

### Content
- Use Django admin panel at `http://localhost:8000/admin/` to manage content
- Default admin credentials (if seeded): username: `admin`, password: `admin123`

### Styling
- Global styles: `frontend/src/app/globals.css`
- Component styles: Individual component files
- Tailwind configuration: `frontend/tailwind.config.ts`

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

### Backend (Django)
1. Set up production database (PostgreSQL recommended)
2. Configure environment variables
3. Set `DEBUG = False`
4. Collect static files: `python manage.py collectstatic`
5. Deploy to your preferred hosting service

### Frontend (Next.js)
1. Build the application: `npm run build`
2. Deploy to Vercel, Netlify, or your preferred hosting service
3. Update API URL in environment variables

## 📄 Sample Data

The application comes with sample data including:
- 3 team members
- 3 services (Custom Development, AI Development, Talent Hiring)
- 3 portfolio projects with case studies
- 3 blog posts
- 3 resources
- Company information

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions, please contact:
- Email: hello@sanavide.com
- Phone: +1 (555) 123-4567

## 📜 License

This project is licensed under the MIT License.

---

**Sanavide** - Building the Future with Code

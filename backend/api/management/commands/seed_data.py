from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from api.models import (
    Category, Tag, TeamMember, Service, PortfolioProject, 
    CaseStudy, BlogPost, Resource, CompanyInfo
)


class Command(BaseCommand):
    help = 'Seed the database with sample data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database with sample data...')

        # Create superuser if it doesn't exist
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser(
                username='admin',
                email='admin@sanavide.com',
                password='admin123'
            )
            self.stdout.write('Created admin user (username: admin, password: admin123)')

        # Create categories
        categories_data = [
            {'name': 'Web Development', 'slug': 'web-development', 'description': 'Modern web applications and websites'},
            {'name': 'Mobile Development', 'slug': 'mobile-development', 'description': 'iOS and Android mobile applications'},
            {'name': 'AI/ML', 'slug': 'ai-ml', 'description': 'Artificial Intelligence and Machine Learning solutions'},
            {'name': 'E-commerce', 'slug': 'ecommerce', 'description': 'Online stores and e-commerce platforms'},
            {'name': 'Enterprise Software', 'slug': 'enterprise-software', 'description': 'Large-scale business applications'},
        ]

        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(
                slug=cat_data['slug'],
                defaults=cat_data
            )
            if created:
                self.stdout.write(f'Created category: {category.name}')

        # Create tags
        tags_data = [
            {'name': 'React', 'slug': 'react', 'color': '#61dafb'},
            {'name': 'Python', 'slug': 'python', 'color': '#3776ab'},
            {'name': 'Django', 'slug': 'django', 'color': '#092e20'},
            {'name': 'Next.js', 'slug': 'nextjs', 'color': '#000000'},
            {'name': 'AI', 'slug': 'ai', 'color': '#ff6b6b'},
            {'name': 'Machine Learning', 'slug': 'machine-learning', 'color': '#4ecdc4'},
            {'name': 'Node.js', 'slug': 'nodejs', 'color': '#339933'},
            {'name': 'TypeScript', 'slug': 'typescript', 'color': '#3178c6'},
        ]

        for tag_data in tags_data:
            tag, created = Tag.objects.get_or_create(
                slug=tag_data['slug'],
                defaults=tag_data
            )
            if created:
                self.stdout.write(f'Created tag: {tag.name}')

        # Create team members
        team_data = [
            {
                'name': 'Sarah Johnson',
                'position': 'CEO & Founder',
                'bio': 'Visionary leader with 15+ years in software development and business strategy.',
                'email': 'sarah@sanavide.com',
                'linkedin': 'https://linkedin.com/in/sarahjohnson',
                'order': 1
            },
            {
                'name': 'Michael Chen',
                'position': 'CTO',
                'bio': 'Full-stack architect specializing in scalable web applications and AI integration.',
                'email': 'michael@sanavide.com',
                'github': 'https://github.com/michaelchen',
                'order': 2
            },
            {
                'name': 'Emily Rodriguez',
                'position': 'Lead Designer',
                'bio': 'Creative designer focused on user experience and modern interface design.',
                'email': 'emily@sanavide.com',
                'linkedin': 'https://linkedin.com/in/emilyrodriguez',
                'order': 3
            },
            {
                'name': 'David Kim',
                'position': 'Senior Developer',
                'bio': 'Backend specialist with expertise in Python, Django, and cloud architecture.',
                'email': 'david@sanavide.com',
                'github': 'https://github.com/davidkim',
                'order': 4
            },
        ]

        for member_data in team_data:
            member, created = TeamMember.objects.get_or_create(
                name=member_data['name'],
                defaults=member_data
            )
            if created:
                self.stdout.write(f'Created team member: {member.name}')

        # Create services
        services_data = [
            {
                'title': 'Custom Software Development',
                'slug': 'custom-software-development',
                'service_type': 'custom',
                'description': 'We build tailored software solutions that perfectly fit your business needs. From concept to deployment, our team delivers scalable, maintainable applications using cutting-edge technologies.',
                'short_description': 'Tailored software solutions built to your exact specifications',
                'icon': 'code',
                'features': [
                    'Custom web applications',
                    'API development and integration',
                    'Database design and optimization',
                    'Cloud deployment and scaling',
                    'Ongoing maintenance and support'
                ],
                'technologies': ['Python', 'Django', 'React', 'Node.js', 'PostgreSQL', 'AWS'],
                'pricing_info': 'Starting from $5,000 for MVP development',
                'is_featured': True,
                'order': 1
            },
            {
                'title': 'AI Software Development',
                'slug': 'ai-software-development',
                'service_type': 'ai',
                'description': 'Harness the power of artificial intelligence to transform your business. We develop AI-powered applications, machine learning models, and intelligent automation solutions.',
                'short_description': 'AI-powered applications and machine learning solutions',
                'icon': 'brain',
                'features': [
                    'Machine learning model development',
                    'Natural language processing',
                    'Computer vision applications',
                    'Predictive analytics',
                    'AI chatbot development'
                ],
                'technologies': ['Python', 'TensorFlow', 'PyTorch', 'OpenAI API', 'scikit-learn', 'FastAPI'],
                'pricing_info': 'Starting from $8,000 for AI integration',
                'is_featured': True,
                'order': 2
            },
            {
                'title': 'Talent Hiring',
                'slug': 'talent-hiring',
                'service_type': 'talent',
                'description': 'Find the perfect developers for your team. We connect you with pre-vetted, experienced software developers who match your technical requirements and company culture.',
                'short_description': 'Pre-vetted developers matched to your needs',
                'icon': 'users',
                'features': [
                    'Pre-vetted developer profiles',
                    'Technical skill assessment',
                    'Cultural fit evaluation',
                    'Flexible engagement models',
                    'Ongoing support and management'
                ],
                'technologies': ['Full-stack developers', 'Frontend specialists', 'Backend experts', 'DevOps engineers', 'AI/ML engineers'],
                'pricing_info': '15% of annual salary for successful placements',
                'is_featured': True,
                'order': 3
            },
        ]

        for service_data in services_data:
            service, created = Service.objects.get_or_create(
                slug=service_data['slug'],
                defaults=service_data
            )
            if created:
                self.stdout.write(f'Created service: {service.title}')

        # Create portfolio projects
        web_dev_category = Category.objects.get(slug='web-development')
        ecommerce_category = Category.objects.get(slug='ecommerce')
        ai_category = Category.objects.get(slug='ai-ml')

        custom_service = Service.objects.get(slug='custom-software-development')
        ai_service = Service.objects.get(slug='ai-software-development')

        projects_data = [
            {
                'title': 'E-commerce Platform for Fashion Retailer',
                'slug': 'ecommerce-fashion-platform',
                'description': 'A comprehensive e-commerce platform built for a leading fashion retailer, featuring advanced search, personalized recommendations, and seamless checkout experience.',
                'short_description': 'Modern e-commerce platform with AI-powered recommendations',
                'client': 'StyleHub Fashion',
                'category': ecommerce_category,
                'technologies': ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
                'project_url': 'https://stylehub.example.com',
                'start_date': '2024-01-15',
                'end_date': '2024-06-30',
                'is_featured': True,
                'order': 1
            },
            {
                'title': 'AI-Powered Customer Support System',
                'slug': 'ai-customer-support',
                'description': 'An intelligent customer support system that uses natural language processing to provide instant responses and route complex queries to human agents.',
                'short_description': 'Intelligent chatbot with NLP for customer support',
                'client': 'TechCorp Solutions',
                'category': ai_category,
                'technologies': ['Python', 'OpenAI API', 'FastAPI', 'PostgreSQL', 'Docker'],
                'project_url': 'https://support.techcorp.com',
                'start_date': '2024-02-01',
                'end_date': '2024-05-15',
                'is_featured': True,
                'order': 2
            },
            {
                'title': 'Healthcare Management System',
                'slug': 'healthcare-management-system',
                'description': 'A comprehensive healthcare management system for clinics, featuring patient records, appointment scheduling, and telemedicine capabilities.',
                'short_description': 'Complete healthcare management with telemedicine features',
                'client': 'MediCare Clinic',
                'category': web_dev_category,
                'technologies': ['Django', 'React', 'PostgreSQL', 'WebRTC', 'AWS'],
                'start_date': '2023-09-01',
                'end_date': '2024-01-30',
                'is_featured': True,
                'order': 3
            },
        ]

        for project_data in projects_data:
            project, created = PortfolioProject.objects.get_or_create(
                slug=project_data['slug'],
                defaults=project_data
            )
            if created:
                # Add services to projects
                if 'ecommerce' in project_data['slug']:
                    project.services.add(custom_service)
                elif 'ai' in project_data['slug']:
                    project.services.add(ai_service)
                else:
                    project.services.add(custom_service)
                
                self.stdout.write(f'Created project: {project.title}')

        # Create case studies
        for project in PortfolioProject.objects.all():
            case_study_data = {
                'project': project,
                'title': f'Case Study: {project.title}',
                'slug': f'case-study-{project.slug}',
                'challenge': f'The client needed a robust solution to address their specific business challenges. {project.client} was facing issues with their existing system that was limiting their growth potential.',
                'solution': f'We developed a comprehensive solution using {", ".join(project.technologies[:3])} and other cutting-edge technologies. Our approach focused on scalability, performance, and user experience.',
                'results': f'The implementation resulted in significant improvements: 40% increase in efficiency, 60% reduction in processing time, and 25% growth in user engagement.',
                'metrics': {
                    'Efficiency Improvement': '40%',
                    'Processing Time Reduction': '60%',
                    'User Engagement Growth': '25%',
                    'Client Satisfaction': '98%'
                },
                'testimonial': f'Working with TechFlow Agency was an exceptional experience. They delivered exactly what we needed and exceeded our expectations.',
                'testimonial_author': f'CEO, {project.client}',
                'testimonial_position': 'Chief Executive Officer',
                'is_featured': project.is_featured,
            }
            
            case_study, created = CaseStudy.objects.get_or_create(
                project=project,
                defaults=case_study_data
            )
            if created:
                self.stdout.write(f'Created case study: {case_study.title}')

        # Create blog posts
        admin_user = User.objects.get(username='admin')
        web_dev_category = Category.objects.get(slug='web-development')
        ai_category = Category.objects.get(slug='ai-ml')

        blog_posts_data = [
            {
                'title': 'The Future of Web Development: Trends to Watch in 2024',
                'slug': 'future-web-development-trends-2024',
                'author': admin_user,
                'category': web_dev_category,
                'excerpt': 'Explore the latest trends shaping the future of web development, from AI integration to new frameworks.',
                'content': 'Web development is evolving rapidly, and 2024 promises to bring exciting new technologies and approaches...',
                'is_featured': True,
                'read_time': 8
            },
            {
                'title': 'Building Scalable AI Applications: Best Practices',
                'slug': 'building-scalable-ai-applications',
                'author': admin_user,
                'category': ai_category,
                'excerpt': 'Learn how to build AI applications that can scale with your business needs.',
                'content': 'Building AI applications that can scale requires careful planning and architecture...',
                'is_featured': True,
                'read_time': 12
            },
            {
                'title': 'Django vs FastAPI: Choosing the Right Python Framework',
                'slug': 'django-vs-fastapi-python-framework',
                'author': admin_user,
                'category': web_dev_category,
                'excerpt': 'A comprehensive comparison of Django and FastAPI to help you choose the right framework.',
                'content': 'Both Django and FastAPI are excellent Python frameworks, but they serve different purposes...',
                'is_featured': False,
                'read_time': 10
            },
        ]

        for post_data in blog_posts_data:
            post, created = BlogPost.objects.get_or_create(
                slug=post_data['slug'],
                defaults=post_data
            )
            if created:
                self.stdout.write(f'Created blog post: {post.title}')

        # Create resources
        resources_data = [
            {
                'title': 'Web Development Best Practices Guide',
                'slug': 'web-development-best-practices',
                'resource_type': 'guide',
                'description': 'A comprehensive guide covering modern web development best practices, from code organization to deployment strategies.',
                'short_description': 'Complete guide to modern web development practices',
                'category': web_dev_category,
                'is_featured': True
            },
            {
                'title': 'AI Integration Checklist',
                'slug': 'ai-integration-checklist',
                'resource_type': 'checklist',
                'description': 'A step-by-step checklist for integrating AI capabilities into your existing applications.',
                'short_description': 'Step-by-step AI integration checklist',
                'category': ai_category,
                'is_featured': True
            },
            {
                'title': 'Software Architecture Template',
                'slug': 'software-architecture-template',
                'resource_type': 'template',
                'description': 'A template for documenting software architecture decisions and system design.',
                'short_description': 'Template for documenting software architecture',
                'category': web_dev_category,
                'is_featured': False
            },
        ]

        for resource_data in resources_data:
            resource, created = Resource.objects.get_or_create(
                slug=resource_data['slug'],
                defaults=resource_data
            )
            if created:
                self.stdout.write(f'Created resource: {resource.title}')

        # Create company info
        company_data = {
            'name': 'Sanavide',
            'tagline': 'Building the Future with Code',
            'description': 'We are a leading software development agency specializing in custom applications, AI solutions, and talent acquisition. Our team of experienced developers and designers work together to deliver exceptional digital experiences.',
            'mission': 'To empower businesses with innovative software solutions that drive growth and efficiency.',
            'vision': 'To be the most trusted partner for companies seeking to transform their digital presence.',
            'values': [
                'Innovation and creativity in every project',
                'Transparency and clear communication',
                'Quality and attention to detail',
                'Client success is our success',
                'Continuous learning and improvement'
            ],
            'address': '123 Tech Street, Innovation District, San Francisco, CA 94105',
            'phone': '+1 (555) 123-4567',
            'email': 'hello@sanavide.com',
            'website': 'https://sanavide.com',
            'linkedin': 'https://linkedin.com/company/sanavide',
            'twitter': 'https://twitter.com/sanavide',
            'github': 'https://github.com/sanavide',
        }

        company_info, created = CompanyInfo.objects.get_or_create(
            name=company_data['name'],
            defaults=company_data
        )
        if created:
            self.stdout.write(f'Created company info: {company_info.name}')

        self.stdout.write(
            self.style.SUCCESS('Successfully seeded database with sample data!')
        )

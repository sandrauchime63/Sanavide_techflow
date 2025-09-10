from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CategoryViewSet, TagViewSet, TeamMemberViewSet, ServiceViewSet,
    PortfolioProjectViewSet, CaseStudyViewSet, BlogPostViewSet,
    ResourceViewSet, ContactSubmissionViewSet, NewsletterSubscriptionViewSet,
    CompanyInfoViewSet
)
from .views import home, predict

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'tags', TagViewSet)
router.register(r'team', TeamMemberViewSet)
router.register(r'services', ServiceViewSet)
router.register(r'portfolio', PortfolioProjectViewSet)
router.register(r'case-studies', CaseStudyViewSet)
router.register(r'blog', BlogPostViewSet)
router.register(r'resources', ResourceViewSet)
router.register(r'contact', ContactSubmissionViewSet)
router.register(r'newsletter', NewsletterSubscriptionViewSet)
router.register(r'company', CompanyInfoViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
    path("", home, name="home"),
    path("predict/", predict, name="predict"),
]




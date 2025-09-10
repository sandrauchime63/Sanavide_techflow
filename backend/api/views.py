from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.core.mail import send_mail
from django.conf import settings
from django.db.models import Q
from .models import (
    Category, Tag, TeamMember, Service, PortfolioProject, 
    CaseStudy, BlogPost, Resource, ContactSubmission, 
    NewsletterSubscription, CompanyInfo
)
from .serializers import (
    CategorySerializer, TagSerializer, TeamMemberSerializer, 
    ServiceSerializer, PortfolioProjectSerializer, CaseStudySerializer,
    BlogPostSerializer, ResourceSerializer, ContactSubmissionSerializer,
    NewsletterSubscriptionSerializer, CompanyInfoSerializer
)

import os
import numpy as np
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from keras.models import load_model
from keras.preprocessing.image import load_img, img_to_array
from django.core.files.storage import default_storage

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]


class TagViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    permission_classes = [AllowAny]


class TeamMemberViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TeamMember.objects.filter(is_active=True)
    serializer_class = TeamMemberSerializer
    permission_classes = [AllowAny]


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured_services = Service.objects.filter(is_featured=True)
        serializer = self.get_serializer(featured_services, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def by_type(self, request):
        service_type = request.query_params.get('type', None)
        if service_type:
            services = Service.objects.filter(service_type=service_type)
            serializer = self.get_serializer(services, many=True)
            return Response(serializer.data)
        return Response([])


class PortfolioProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PortfolioProject.objects.filter(is_published=True)
    serializer_class = PortfolioProjectSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured_projects = PortfolioProject.objects.filter(
            is_published=True, is_featured=True
        )
        serializer = self.get_serializer(featured_projects, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def by_category(self, request):
        category_slug = request.query_params.get('category', None)
        if category_slug:
            projects = PortfolioProject.objects.filter(
                is_published=True,
                category__slug=category_slug
            )
            serializer = self.get_serializer(projects, many=True)
            return Response(serializer.data)
        return Response([])

    @action(detail=False, methods=['get'])
    def by_tag(self, request):
        tag_slug = request.query_params.get('tag', None)
        if tag_slug:
            projects = PortfolioProject.objects.filter(
                is_published=True,
                tags__slug=tag_slug
            )
            serializer = self.get_serializer(projects, many=True)
            return Response(serializer.data)
        return Response([])

    @action(detail=False, methods=['get'])
    def search(self, request):
        query = request.query_params.get('q', None)
        if query:
            projects = PortfolioProject.objects.filter(
                Q(title__icontains=query) | 
                Q(description__icontains=query) |
                Q(technologies__icontains=query),
                is_published=True
            )
            serializer = self.get_serializer(projects, many=True)
            return Response(serializer.data)
        return Response([])


class CaseStudyViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = CaseStudy.objects.filter(is_published=True)
    serializer_class = CaseStudySerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured_case_studies = CaseStudy.objects.filter(
            is_published=True, is_featured=True
        )
        serializer = self.get_serializer(featured_case_studies, many=True)
        return Response(serializer.data)


class BlogPostViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = BlogPost.objects.filter(is_published=True)
    serializer_class = BlogPostSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured_posts = BlogPost.objects.filter(
            is_published=True, is_featured=True
        )
        serializer = self.get_serializer(featured_posts, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def by_category(self, request):
        category_slug = request.query_params.get('category', None)
        if category_slug:
            posts = BlogPost.objects.filter(
                is_published=True,
                category__slug=category_slug
            )
            serializer = self.get_serializer(posts, many=True)
            return Response(serializer.data)
        return Response([])

    @action(detail=False, methods=['get'])
    def by_tag(self, request):
        tag_slug = request.query_params.get('tag', None)
        if tag_slug:
            posts = BlogPost.objects.filter(
                is_published=True,
                tags__slug=tag_slug
            )
            serializer = self.get_serializer(posts, many=True)
            return Response(serializer.data)
        return Response([])

    @action(detail=False, methods=['get'])
    def search(self, request):
        query = request.query_params.get('q', None)
        if query:
            posts = BlogPost.objects.filter(
                Q(title__icontains=query) | 
                Q(content__icontains=query) |
                Q(excerpt__icontains=query),
                is_published=True
            )
            serializer = self.get_serializer(posts, many=True)
            return Response(serializer.data)
        return Response([])

    @action(detail=False, methods=['get'])
    def recent(self, request):
        limit = int(request.query_params.get('limit', 5))
        recent_posts = BlogPost.objects.filter(
            is_published=True
        )[:limit]
        serializer = self.get_serializer(recent_posts, many=True)
        return Response(serializer.data)


class ResourceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Resource.objects.filter(is_published=True)
    serializer_class = ResourceSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def featured(self, request):
        featured_resources = Resource.objects.filter(
            is_published=True, is_featured=True
        )
        serializer = self.get_serializer(featured_resources, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def by_type(self, request):
        resource_type = request.query_params.get('type', None)
        if resource_type:
            resources = Resource.objects.filter(
                is_published=True,
                resource_type=resource_type
            )
            serializer = self.get_serializer(resources, many=True)
            return Response(serializer.data)
        return Response([])

    @action(detail=False, methods=['get'])
    def by_category(self, request):
        category_slug = request.query_params.get('category', None)
        if category_slug:
            resources = Resource.objects.filter(
                is_published=True,
                category__slug=category_slug
            )
            serializer = self.get_serializer(resources, many=True)
            return Response(serializer.data)
        return Response([])

    @action(detail=False, methods=['get'])
    def search(self, request):
        query = request.query_params.get('q', None)
        if query:
            resources = Resource.objects.filter(
                Q(title__icontains=query) | 
                Q(description__icontains=query),
                is_published=True
            )
            serializer = self.get_serializer(resources, many=True)
            return Response(serializer.data)
        return Response([])


class ContactSubmissionViewSet(viewsets.ModelViewSet):
    queryset = ContactSubmission.objects.all()
    serializer_class = ContactSubmissionSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            # Save the submission
            submission = serializer.save()
            
            # Send email notification
            try:
                send_mail(
                    subject=f'New Contact Form Submission from {submission.name}',
                    message=f'''
                    Name: {submission.name}
                    Email: {submission.email}
                    Company: {submission.company}
                    Phone: {submission.phone}
                    Service Interest: {submission.service_interest}
                    Message: {submission.message}
                    ''',
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[settings.DEFAULT_FROM_EMAIL],
                    fail_silently=False,
                )
            except Exception as e:
                print(f"Email sending failed: {e}")
            
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class NewsletterSubscriptionViewSet(viewsets.ModelViewSet):
    queryset = NewsletterSubscription.objects.all()
    serializer_class = NewsletterSubscriptionSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        email = request.data.get('email')
        if email:
            subscription, created = NewsletterSubscription.objects.get_or_create(
                email=email,
                defaults={'is_active': True}
            )
            if created:
                return Response(
                    {'message': 'Successfully subscribed to newsletter!'}, 
                    status=status.HTTP_201_CREATED
                )
            else:
                return Response(
                    {'message': 'Email already subscribed!'}, 
                    status=status.HTTP_200_OK
                )
        return Response(
            {'error': 'Email is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )


class CompanyInfoViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = CompanyInfo.objects.all()
    serializer_class = CompanyInfoSerializer
    permission_classes = [AllowAny]

    @action(detail=False, methods=['get'])
    def current(self, request):
        company_info = CompanyInfo.objects.first()
        if company_info:
            serializer = self.get_serializer(company_info)
            return Response(serializer.data)
        return Response({})
    

# Load ML model once

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "machine_learning", "download_data.h5")

# Load the trained ML model once when server starts
model = load_model(MODEL_PATH)

# Define your class names (same order as training labels)
CLASS_NAMES = ["button", "field", "heading", "iframe", "image", "label", "link", "text"]

# ----------------------------
# Prediction endpoint
# ----------------------------
@csrf_exempt
def predict(request):
    if request.method == "POST" and request.FILES.get("file"):
        try:
            # Load uploaded image
            image_file = request.FILES["file"]
            img_path = os.path.join(BASE_DIR, "tmp_upload.jpg")
            with open(img_path, "wb+") as f:
                for chunk in image_file.chunks():
                    f.write(chunk)

            # Preprocess image
            img = load_img(img_path, target_size=(160, 160))  # match training size
            img_array = img_to_array(img) / 255.0
            img_array = np.expand_dims(img_array, axis=0)

            # Predict
            predictions = model.predict(img_array)
            predicted_index = np.argmax(predictions[0])
            predicted_class = CLASS_NAMES[predicted_index]
            confidence = float(np.max(predictions[0]))

            # Return JSON response
            return JsonResponse({
                "predicted_class": predicted_class,
                "confidence": confidence
            })

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "No file uploaded"}, status=400)
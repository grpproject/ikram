from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.views.decorators.csrf import ensure_csrf_cookie
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.views.decorators.http import require_GET
from django.views.decorators.http import require_POST
from django.utils.decorators import method_decorator
from django.db import IntegrityError
import json

from .models import Course, Category


def home(request):
    return JsonResponse({
        "message": "Welcome to LearnSphere Backend!",
        "status": "success"
    })


# GET: Fetch courses
# POST: Create a new course
@csrf_exempt
@require_http_methods(["GET", "POST"])
def courses(request):

    # GET REQUEST
    if request.method == "GET":

        course_list = Course.objects.filter(is_published=True)

        data = []

        for course in course_list:
            data.append({
                "id": course.id,
                "title": course.title,
                "description": course.description,
                "instructor": course.instructor,
                "category": course.category.name,
                "category_id": course.category.id,
                "price": str(course.price),
                "thumbnail_url": course.thumbnail_url,
                "duration": course.duration,
                "level": course.level,
                "is_published": course.is_published,
            })

        return JsonResponse({
            "status": "success",
            "count": len(data),
            "courses": data
        })


    # POST REQUEST
    if request.method == "POST":

        try:
            body = json.loads(request.body)

            title = body.get("title", "").strip()
            description = body.get("description", "").strip()
            instructor = body.get("instructor", "").strip()
            category_id = body.get("category_id")
            price = body.get("price", 0)
            thumbnail_url = body.get("thumbnail_url", "").strip()
            duration = body.get("duration", "").strip()
            level = body.get("level", "Beginner")
            is_published = body.get("is_published", True)

            # Validation
            if not title or not description or not instructor:
                return JsonResponse({
                    "status": "error",
                    "message": "Title, description, and instructor are required."
                }, status=400)

            if not category_id:
                return JsonResponse({
                    "status": "error",
                    "message": "Please select a category."
                }, status=400)

            # Find category
            try:
                category = Category.objects.get(id=category_id)
            except Category.DoesNotExist:
                return JsonResponse({
                    "status": "error",
                    "message": "Selected category does not exist."
                }, status=400)

            # Create course
            new_course = Course.objects.create(
                title=title,
                description=description,
                instructor=instructor,
                category=category,
                price=price,
                thumbnail_url=thumbnail_url,
                duration=duration,
                level=level,
                is_published=is_published,
            )

            return JsonResponse({
                "status": "success",
                "message": "Course created successfully!",
                "course": {
                    "id": new_course.id,
                    "title": new_course.title,
                    "description": new_course.description,
                    "instructor": new_course.instructor,
                    "category": new_course.category.name,
                    "price": str(new_course.price),
                    "thumbnail_url": new_course.thumbnail_url,
                    "duration": new_course.duration,
                    "level": new_course.level,
                    "is_published": new_course.is_published,
                }
            }, status=201)

        except json.JSONDecodeError:
            return JsonResponse({
                "status": "error",
                "message": "Invalid JSON data."
            }, status=400)

        except Exception as error:
            return JsonResponse({
                "status": "error",
                "message": str(error)
            }, status=400)


# GET: Fetch categories
@require_GET
def categories(request):

    category_list = Category.objects.all()

    data = []

    for category in category_list:
        data.append({
            "id": category.id,
            "name": category.name,
            "description": category.description,
            "image_url": category.image_url,
        })

    return JsonResponse({
        "status": "success",
        "count": len(data),
        "categories": data
    })

@require_GET
def course_detail(request, course_id):
    try:
        course = Course.objects.get(
            id=course_id,
            is_published=True
        )

        course_data = {
            "id": course.id,
            "title": course.title,
            "description": course.description,
            "instructor": course.instructor,
            "category": course.category.name,
            "category_id": course.category.id,
            "price": str(course.price),
            "thumbnail_url": course.thumbnail_url,
            "duration": course.duration,
            "level": course.level,
            "is_published": course.is_published,
        }

        return JsonResponse({
            "success": True,
            "course": course_data
        })

    except Course.DoesNotExist:
        return JsonResponse({
            "success": False,
            "message": "Course not found"
        }, status=404)

    # Admin: Fetch ALL courses, including unpublished courses
@require_GET
def admin_courses(request):
    course_list = Course.objects.select_related("category").all()

    data = []

    for course in course_list:
        data.append({
            "id": course.id,
            "title": course.title,
            "description": course.description,
            "instructor": course.instructor,
            "category": course.category.name,
            "category_id": course.category.id,
            "price": str(course.price),
            "thumbnail_url": course.thumbnail_url,
            "duration": course.duration,
            "level": course.level,
            "is_published": course.is_published,
        })

    return JsonResponse({
        "status": "success",
        "count": len(data),
        "courses": data
    })


# Admin: Delete a course permanently
@csrf_exempt
@require_http_methods(["DELETE"])
def delete_course(request, course_id):
    try:
        course = Course.objects.get(id=course_id)
        course.delete()

        return JsonResponse({
            "status": "success",
            "message": "Course deleted successfully."
        })

    except Course.DoesNotExist:
        return JsonResponse({
            "status": "error",
            "message": "Course not found."
        }, status=404)

# Student Registration API
@csrf_exempt
@require_http_methods(["POST"])
def register_user(request):
    try:
        body = json.loads(request.body)

        full_name = body.get("fullName", "").strip()
        email = body.get("email", "").strip().lower()
        password = body.get("password", "")

        if not full_name or not email or not password:
            return JsonResponse({
                "status": "error",
                "message": "All fields are required."
            }, status=400)

        if len(password) < 6:
            return JsonResponse({
                "status": "error",
                "message": "Password must be at least 6 characters."
            }, status=400)

        if User.objects.filter(username=email).exists():
            return JsonResponse({
                "status": "error",
                "message": "An account with this email already exists."
            }, status=400)

        first_name = full_name.split()[0]
        last_name = " ".join(full_name.split()[1:])

        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name
        )

        return JsonResponse({
            "status": "success",
            "message": "Account created successfully!",
            "user": {
                "id": user.id,
                "name": full_name,
                "email": user.email
            }
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse({
            "status": "error",
            "message": "Invalid JSON data."
        }, status=400)

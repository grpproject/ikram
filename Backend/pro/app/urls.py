
from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("api/courses/", views.courses, name="courses"),
    path("api/courses/<int:course_id>/", views.course_detail, name="course_detail"),
    path("api/categories/", views.categories, name="categories"),
    path("api/admin/courses/", views.admin_courses, name="admin_courses"),
    path("api/courses/<int:course_id>/delete/", views.delete_course, name="delete_course"),
    path("api/register/", views.register_user, name="register_user"),
]

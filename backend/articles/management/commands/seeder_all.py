from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.db import connection
from articles.models import Article


class Command(BaseCommand):
    help = "Seed all data (admin + sample articles)"

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.SUCCESS("🚀 Seeding data..."))
        User = get_user_model()

        with connection.cursor() as cursor:
            cursor.execute("""
                TRUNCATE TABLE
                    articles_article,
                    users_user
                RESTART IDENTITY CASCADE;
            """)

        self.stdout.write(self.style.WARNING("🧹 All tables truncated (ID reset)"))
        # ======================
        # 1) Seed Admin User
        # ======================
        User = get_user_model()

        admin, created = User.objects.update_or_create(
            username="admin",
            defaults={
                "email": "admin@example.com",
                "is_staff": True,
                "is_superuser": True,
            },
        )

        admin.set_password("admin1234")
        admin.save()

        if created:
            self.stdout.write(self.style.SUCCESS("✅ Admin created"))
        else:
            self.stdout.write(self.style.WARNING("♻️ Admin updated"))

        # ======================
        # 2) Seed Articles
        # ======================
        sample_articles = [
            {
                "title": "How AI is Changing Small Businesses",
                "summary": "An overview of how AI tools help small businesses improve productivity.",
                "content": (
                    "Artificial intelligence is increasingly being adopted by small "
                    "businesses to automate repetitive tasks, improve customer support, "
                    "and analyze business performance."
                ),
                "status": "published",
                "view_count": 12,
                "like_count": 4,
            },
            {
                "title": "Getting Started with Next.js",
                "summary": "A beginner-friendly introduction to building web apps with Next.js.",
                "content": (
                    "Next.js is a React framework that helps developers build modern "
                    "web applications with routing, rendering, and API integration."
                ),
                "status": "published",
                "view_count": 30,
                "like_count": 10,
            },
            {
                "title": "Python for Backend Development",
                "summary": "Why Python remains a popular choice for backend systems.",
                "content": (
                    "Python is widely used for backend development because of its "
                    "readability, large ecosystem, and fast development speed."
                ),
                "status": "published",
                "view_count": 18,
                "like_count": 6,
            },
            {
                "title": "Draft: New Product Launch Plan",
                "summary": "Internal draft article for an upcoming product release.",
                "content": (
                    "This draft contains early planning details and is not ready "
                    "for public display yet."
                ),
                "status": "draft",
                "view_count": 0,
                "like_count": 0,
            },
            {
                "title": "Draft: Team Meeting Summary",
                "summary": "A draft summary of internal team discussions.",
                "content": (
                    "This article contains internal notes and pending action items "
                    "that still need review before publication."
                ),
                "status": "draft",
                "view_count": 0,
                "like_count": 0,
            },
        ]

        created_count = 0
        updated_count = 0

        for item in sample_articles:
            article, created = Article.objects.update_or_create(
                title=item["title"],
                defaults={
                    "summary": item["summary"],
                    "content": item["content"],
                    "status": item["status"],
                    "view_count": item["view_count"],
                    "like_count": item["like_count"],
                },
            )

            if created:
                created_count += 1
                self.stdout.write(self.style.SUCCESS(f'✅ Created: {article.title}'))
            else:
                updated_count += 1
                self.stdout.write(self.style.WARNING(f'♻️ Updated: {article.title}'))

        self.stdout.write(
            self.style.SUCCESS(
                f"\n🎉 Done! Created {created_count}, Updated {updated_count}"
            )
        )
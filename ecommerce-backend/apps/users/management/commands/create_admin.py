from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

User = get_user_model()


class Command(BaseCommand):
    help = 'Create a custom admin (superuser) using the custom User model'

    def add_arguments(self, parser):
        parser.add_argument('--username', type=str, help='Admin username')
        parser.add_argument('--email',    type=str, help='Admin email')
        parser.add_argument('--password', type=str, help='Admin password')
        parser.add_argument(
            '--phone', type=str, default='', help='Phone number (optional)'
        )

    def handle(self, *args, **options):
        username = options.get('username') or input('Username: ')
        email    = options.get('email')    or input('Email: ')
        password = options.get('password') or input('Password: ')
        phone    = options.get('phone', '')

        if User.objects.filter(username=username).exists():
            self.stdout.write(
                self.style.WARNING(f'User "{username}" already exists. Skipping.')
            )
            return

        user = User.objects.create_superuser(
            username=username,
            email=email,
            password=password,
            phone_number=phone,
            is_customer=False,   # admin, not a regular customer
        )

        self.stdout.write(
            self.style.SUCCESS(
                f'  Superuser "{user.username}" created successfully!\n'
                f'    Email   : {user.email}\n'
                f'    Staff   : {user.is_staff}\n'
                f'    Superuser: {user.is_superuser}'
            )
        )

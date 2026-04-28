from django.core.management.base import BaseCommand
from django.db import transaction
from accounts.models import User, LearningPreference
from courses.models import Course, Lesson, Enrollment
from learning_paths.models import SkillNode, SkillEdge, UserNodeProgress
from assignments.models import CodingProblem, TestCase, Assignment
from wallet.models import Wallet, Credential, SkillPassportEntry
from community.models import ForumPost, LeaderboardEntry
from dashboard.models import NextUpItem, DailyStreak, SkillRadarEntry


class Command(BaseCommand):
    help = 'Seed database with mock data matching the frontend'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database...')
        
        with transaction.atomic():
            self.create_users()
            self.create_courses()
            self.create_learning_path()
            self.create_assignments()
            self.create_wallet_data()
            self.create_community_data()
            self.create_dashboard_data()
        
        self.stdout.write(self.style.SUCCESS('Database seeded successfully!'))

    def create_users(self):
        self.stdout.write('Creating users...')
        
        self.demo_user, _ = User.objects.get_or_create(
            email='ankur@eduverse.io',
            defaults={
                'username': 'ankur',
                'name': 'Ankur Sati',
                'bio': 'Full-stack developer passionate about Web3 and AI.',
                'institution': 'EduVerse Academy',
                'location': 'San Francisco, CA',
                'role': 'student',
            }
        )
        self.demo_user.set_password('demo123')
        self.demo_user.save()
        
        users_data = [
            {'email': 'alex@eduverse.io', 'name': 'Alex Chen', 'username': 'alex'},
            {'email': 'maria@eduverse.io', 'name': 'Maria Garcia', 'username': 'maria'},
            {'email': 'james@eduverse.io', 'name': 'James Wilson', 'username': 'james'},
            {'email': 'priya@eduverse.io', 'name': 'Priya Patel', 'username': 'priya'},
            {'email': 'david@eduverse.io', 'name': 'David Kim', 'username': 'david'},
            {'email': 'emma@eduverse.io', 'name': 'Emma Thompson', 'username': 'emma'},
            {'email': 'carlos@eduverse.io', 'name': 'Carlos Rivera', 'username': 'carlos'},
            {'email': 'sarah@eduverse.io', 'name': 'Sarah Lee', 'username': 'sarah'},
            {'email': 'mike@eduverse.io', 'name': 'Mike Johnson', 'username': 'mike'},
            {'email': 'lisa@eduverse.io', 'name': 'Lisa Wang', 'username': 'lisa'},
            {'email': 'tom@eduverse.io', 'name': 'Tom Brown', 'username': 'tom'},
        ]
        
        self.other_users = []
        for ud in users_data:
            u, _ = User.objects.get_or_create(
                email=ud['email'],
                defaults={'username': ud['username'], 'name': ud['name'], 'role': 'student'}
            )
            u.set_password('demo123')
            u.save()
            self.other_users.append(u)
        
        LearningPreference.objects.get_or_create(
            user=self.demo_user,
            defaults={
                'content_format': 'mixed',
                'session_length': 'medium',
                'difficulty': 'adaptive',
                'theme': 'dark',
            }
        )

    def create_courses(self):
        self.stdout.write('Creating courses...')
        
        courses_data = [
            {
                'title': 'Full-Stack Web Development',
                'instructor': 'Dr. Sarah Chen',
                'category': 'development',
                'thumbnail': '💻',
                'total_lessons': 48,
                'progress': 65,
            },
            {
                'title': 'Data Structures & Algorithms',
                'instructor': 'Prof. Michael Ross',
                'category': 'computer_science',
                'thumbnail': '📊',
                'total_lessons': 36,
                'progress': 40,
            },
            {
                'title': 'Machine Learning Fundamentals',
                'instructor': 'Dr. Priya Patel',
                'category': 'ai_ml',
                'thumbnail': '🤖',
                'total_lessons': 52,
                'progress': 20,
            },
            {
                'title': 'Blockchain Development',
                'instructor': 'Alex Nakamoto',
                'category': 'web3',
                'thumbnail': '⛓️',
                'total_lessons': 30,
                'progress': 10,
            },
        ]
        
        self.courses = []
        for cd in courses_data:
            course, _ = Course.objects.get_or_create(
                title=cd['title'],
                defaults={
                    'instructor': cd['instructor'],
                    'category': cd['category'],
                    'thumbnail': cd['thumbnail'],
                    'total_lessons': cd['total_lessons'],
                    'description': f"Learn {cd['title']} from industry experts.",
                }
            )
            self.courses.append(course)
            
            Enrollment.objects.get_or_create(
                user=self.demo_user,
                course=course,
                defaults={
                    'progress': cd['progress'],
                    'completed_lessons': int(cd['total_lessons'] * cd['progress'] / 100),
                }
            )
            
            for i in range(1, min(4, cd['total_lessons'] + 1)):
                Lesson.objects.get_or_create(
                    course=course,
                    order=i,
                    defaults={
                        'title': f'Lesson {i}: Introduction to {cd["title"].split()[0]}',
                        'duration': '45:20',
                        'video_url': '',
                    }
                )

    def create_learning_path(self):
        self.stdout.write('Creating learning path...')
        
        nodes_data = [
            {'id': '1', 'label': 'HTML Basics', 'status': 'mastered', 'mastery': 95, 'x': 250, 'y': 0},
            {'id': '2', 'label': 'CSS Fundamentals', 'status': 'mastered', 'mastery': 88, 'x': 100, 'y': 100},
            {'id': '3', 'label': 'JavaScript Basics', 'status': 'mastered', 'mastery': 92, 'x': 400, 'y': 100},
            {'id': '4', 'label': 'Flexbox & Grid', 'status': 'mastered', 'mastery': 85, 'x': 100, 'y': 200},
            {'id': '5', 'label': 'DOM Manipulation', 'status': 'unlocked', 'mastery': 0, 'x': 400, 'y': 200},
            {'id': '6', 'label': 'React Basics', 'status': 'unlocked', 'mastery': 0, 'x': 250, 'y': 300},
            {'id': '7', 'label': 'State Management', 'status': 'locked', 'mastery': 0, 'x': 100, 'y': 400},
            {'id': '8', 'label': 'React Hooks', 'status': 'locked', 'mastery': 0, 'x': 400, 'y': 400},
            {'id': '9', 'label': 'Advanced React', 'status': 'locked', 'mastery': 0, 'x': 250, 'y': 500},
            {'id': '10', 'label': 'Node.js', 'status': 'locked', 'mastery': 0, 'x': 550, 'y': 300},
            {'id': '11', 'label': 'Express', 'status': 'locked', 'mastery': 0, 'x': 550, 'y': 400},
        ]
        
        edges_data = [
            {'source': '1', 'target': '2'},
            {'source': '1', 'target': '3'},
            {'source': '2', 'target': '4'},
            {'source': '3', 'target': '5'},
            {'source': '4', 'target': '6'},
            {'source': '5', 'target': '6'},
            {'source': '6', 'target': '7'},
            {'source': '6', 'target': '8'},
            {'source': '7', 'target': '9'},
            {'source': '8', 'target': '9'},
            {'source': '3', 'target': '10'},
            {'source': '10', 'target': '11'},
        ]
        
        node_map = {}
        for nd in nodes_data:
            node, _ = SkillNode.objects.get_or_create(
                node_id=nd['id'],
                defaults={
                    'label': nd['label'],
                    'status': nd['status'],
                    'mastery': nd['mastery'],
                    'position_x': nd['x'],
                    'position_y': nd['y'],
                }
            )
            node_map[nd['id']] = node
        
        for ed in edges_data:
            SkillEdge.objects.get_or_create(
                source=node_map[ed['source']],
                target=node_map[ed['target']],
            )
        
        for nd in nodes_data:
            if nd['status'] in ['mastered', 'unlocked']:
                UserNodeProgress.objects.get_or_create(
                    user=self.demo_user,
                    node=node_map[nd['id']],
                    defaults={'status': nd['status'], 'mastery': nd['mastery']}
                )

    def create_assignments(self):
        self.stdout.write('Creating assignments...')
        
        problem, _ = CodingProblem.objects.get_or_create(
            title='Two Sum',
            defaults={
                'description': 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
                'difficulty': 'Medium',
                'language': 'javascript',
                'starter_code': '''// Write your solution here\nfunction twoSum(nums, target) {\n  const map = new Map();\n  \n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    \n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    \n    map.set(nums[i], i);\n  }\n  \n  return [];\n}\n\n// Test\nconsole.log(twoSum([2, 7, 11, 15], 9));''',
            }
        )
        
        TestCase.objects.get_or_create(
            problem=problem,
            input_data='[2, 7, 11, 15], 9',
            defaults={'expected_output': '[0, 1]', 'order': 1}
        )
        TestCase.objects.get_or_create(
            problem=problem,
            input_data='[3, 2, 4], 6',
            defaults={'expected_output': '[1, 2]', 'order': 2}
        )
        TestCase.objects.get_or_create(
            problem=problem,
            input_data='[3, 3], 6',
            defaults={'expected_output': '[0, 1]', 'order': 3}
        )
        
        assignments_data = [
            {
                'title': 'Research Paper: AI Ethics',
                'course': 'AI Fundamentals',
                'due_date': '2024-03-15',
                'status': 'pending',
                'assignment_type': 'essay',
            },
            {
                'title': 'Blockchain Analysis Report',
                'course': 'Web3 Development',
                'due_date': '2024-03-20',
                'status': 'submitted',
                'assignment_type': 'pdf',
            },
        ]
        
        for ad in assignments_data:
            Assignment.objects.get_or_create(
                title=ad['title'],
                defaults={
                    'course': ad['course'],
                    'due_date': ad['due_date'],
                    'status': ad['status'],
                    'assignment_type': ad['assignment_type'],
                }
            )

    def create_wallet_data(self):
        self.stdout.write('Creating wallet data...')
        
        wallet, _ = Wallet.objects.get_or_create(
            user=self.demo_user,
            defaults={
                'address': '0x71C7A8B2E9D3F5A6B1C4E8D0F2A9B3C7D1E5F8A4',
                'network': 'Polygon Mainnet',
                'connected': True,
                'edu_balance': 1250,
            }
        )
        
        credentials_data = [
            {'title': 'Full-Stack Web Development', 'issuer': 'EduVerse Academy', 'date': '2024-02-15', 'type': 'SBT', 'image': '🏆', 'color_from': 'from-purple-500', 'color_to': 'to-indigo-600'},
            {'title': 'JavaScript Mastery', 'issuer': 'EduVerse Academy', 'date': '2024-01-20', 'type': 'NFT', 'image': '⚡', 'color_from': 'from-yellow-500', 'color_to': 'to-orange-600'},
            {'title': 'React Advanced Patterns', 'issuer': 'EduVerse Academy', 'date': '2024-03-01', 'type': 'SBT', 'image': '⚛️', 'color_from': 'from-blue-500', 'color_to': 'to-cyan-600'},
            {'title': 'Blockchain Fundamentals', 'issuer': 'Web3 Institute', 'date': '2023-12-10', 'type': 'NFT', 'image': '⛓️', 'color_from': 'from-emerald-500', 'color_to': 'to-teal-600'},
            {'title': 'AI Ethics Certification', 'issuer': 'AI Institute', 'date': '2024-02-28', 'type': 'SBT', 'image': '🤖', 'color_from': 'from-pink-500', 'color_to': 'to-rose-600', 'verified': False},
        ]
        
        for cd in credentials_data:
            Credential.objects.get_or_create(
                user=self.demo_user,
                title=cd['title'],
                defaults={
                    'issuer': cd['issuer'],
                    'date': cd['date'],
                    'credential_type': cd['type'],
                    'image': cd['image'],
                    'verified': cd.get('verified', True),
                    'color_from': cd['color_from'],
                    'color_to': cd['color_to'],
                }
            )
        
        skills_data = [
            {'name': 'Python', 'level': 'Mastered', 'progress': 92, 'category': 'Programming'},
            {'name': 'JavaScript', 'level': 'Mastered', 'progress': 88, 'category': 'Programming'},
            {'name': 'React', 'level': 'Advanced', 'progress': 75, 'category': 'Frontend'},
            {'name': 'Node.js', 'level': 'Intermediate', 'progress': 60, 'category': 'Backend'},
            {'name': 'SQL', 'level': 'Intermediate', 'progress': 55, 'category': 'Database'},
            {'name': 'Docker', 'level': 'Beginner', 'progress': 30, 'category': 'DevOps'},
            {'name': 'Machine Learning', 'level': 'Beginner', 'progress': 25, 'category': 'AI/ML'},
            {'name': 'Solidity', 'level': 'Beginner', 'progress': 20, 'category': 'Web3'},
        ]
        
        for sd in skills_data:
            SkillPassportEntry.objects.get_or_create(
                user=self.demo_user,
                name=sd['name'],
                defaults={
                    'level': sd['level'],
                    'progress': sd['progress'],
                    'category': sd['category'],
                }
            )

    def create_community_data(self):
        self.stdout.write('Creating community data...')
        
        posts_data = [
            {
                'title': 'How to handle useEffect cleanup in React?',
                'author': self.other_users[4],
                'preview': 'I\'m having trouble understanding when and how to use cleanup functions in useEffect...',
                'tags': 'React, Hooks',
                'upvotes': 24,
                'replies_count': 8,
                'is_answered': True,
            },
            {
                'title': 'Best practices for REST API design with Node.js',
                'author': self.other_users[3],
                'preview': 'What are the industry standards for designing scalable REST APIs using Express...',
                'tags': 'Node.js, API',
                'upvotes': 18,
                'replies_count': 12,
                'is_answered': False,
            },
            {
                'title': 'Understanding blockchain consensus mechanisms',
                'author': self.other_users[0],
                'preview': 'Can someone explain the difference between Proof of Work and Proof of Stake in simple terms...',
                'tags': 'Web3, Blockchain',
                'upvotes': 31,
                'replies_count': 5,
                'is_answered': True,
            },
            {
                'title': 'Python list comprehension vs map() performance',
                'author': self.other_users[4],
                'preview': 'I\'ve been wondering which approach is more efficient for large datasets...',
                'tags': 'Python, Performance',
                'upvotes': 42,
                'replies_count': 15,
                'is_answered': True,
            },
        ]
        
        for pd in posts_data:
            ForumPost.objects.get_or_create(
                title=pd['title'],
                defaults={
                    'author': pd['author'],
                    'preview': pd['preview'],
                    'tags': pd['tags'],
                    'upvotes': pd['upvotes'],
                    'replies_count': pd['replies_count'],
                    'is_answered': pd['is_answered'],
                }
            )
        
        global_data = [
            (self.other_users[0], 1, 15420, 45, 'crown'),
            (self.other_users[1], 2, 14250, 38, 'medal'),
            (self.other_users[2], 3, 13890, 32, 'medal'),
            (self.demo_user, 4, 12450, 12, ''),
            (self.other_users[4], 5, 12100, 28, ''),
            (self.other_users[5], 6, 11560, 15, ''),
            (self.other_users[6], 7, 11200, 22, ''),
            (self.other_users[7], 8, 10890, 19, ''),
        ]
        
        for user, rank, xp, streak, badge in global_data:
            LeaderboardEntry.objects.get_or_create(
                user=user,
                scope='global',
                defaults={'rank': rank, 'xp': xp, 'streak': streak, 'badge': badge}
            )
        
        org_data = [
            (self.demo_user, 1, 12450, 12, 'crown'),
            (self.other_users[6], 2, 11200, 20, 'medal'),
            (self.other_users[7], 3, 10500, 8, 'medal'),
            (self.other_users[8], 4, 9800, 15, ''),
            (self.other_users[9], 5, 9200, 10, ''),
        ]
        
        for user, rank, xp, streak, badge in org_data:
            LeaderboardEntry.objects.get_or_create(
                user=user,
                scope='org',
                defaults={'rank': rank, 'xp': xp, 'streak': streak, 'badge': badge}
            )

    def create_dashboard_data(self):
        self.stdout.write('Creating dashboard data...')
        
        next_up_data = [
            {
                'item_type': 'challenge',
                'title': 'Advanced React Hooks',
                'subtitle': 'Next unlocked concept in Full-Stack Course',
                'icon_name': 'Target',
                'icon_color': 'text-eduverse-primary',
                'icon_bg': 'bg-eduverse-primary/10',
                'badge': 'The Challenge',
                'badge_variant': 'primary',
                'action_text': 'Start Learning',
                'progress': 0,
                'estimated_time': '45 min',
                'order': 0,
            },
            {
                'item_type': 'review',
                'title': 'JavaScript Closures',
                'subtitle': 'Mastered 3 weeks ago - Needs refreshing',
                'icon_name': 'RotateCcw',
                'icon_color': 'text-yellow-400',
                'icon_bg': 'bg-yellow-400/10',
                'badge': 'The Review',
                'badge_variant': 'warning',
                'action_text': 'Review Now',
                'progress': 85,
                'estimated_time': '15 min',
                'order': 1,
            },
            {
                'item_type': 'lab',
                'title': 'Build a REST API',
                'subtitle': 'Pending coding challenge - Node.js Lab 4',
                'icon_name': 'Code',
                'icon_color': 'text-eduverse-accent',
                'icon_bg': 'bg-eduverse-accent/10',
                'badge': 'The Lab',
                'badge_variant': 'accent',
                'action_text': 'Open Lab',
                'progress': 30,
                'estimated_time': '90 min',
                'order': 2,
            },
        ]
        
        for nd in next_up_data:
            NextUpItem.objects.get_or_create(
                user=self.demo_user,
                title=nd['title'],
                defaults={
                    'item_type': nd['item_type'],
                    'subtitle': nd['subtitle'],
                    'icon_name': nd['icon_name'],
                    'icon_color': nd['icon_color'],
                    'icon_bg': nd['icon_bg'],
                    'badge': nd['badge'],
                    'badge_variant': nd['badge_variant'],
                    'action_text': nd['action_text'],
                    'progress': nd['progress'],
                    'estimated_time': nd['estimated_time'],
                    'order': nd['order'],
                }
            )
        
        DailyStreak.objects.get_or_create(
            user=self.demo_user,
            defaults={
                'current_streak': 12,
                'best_streak': 15,
                'week_data': [True, True, True, True, True, False, False],
            }
        )
        
        radar_data = [
            {'subject': 'Logic', 'score': 85},
            {'subject': 'Syntax', 'score': 70},
            {'subject': 'Architecture', 'score': 60},
            {'subject': 'Algorithms', 'score': 75},
            {'subject': 'Debugging', 'score': 90},
            {'subject': 'Design', 'score': 55},
        ]
        
        for rd in radar_data:
            SkillRadarEntry.objects.get_or_create(
                user=self.demo_user,
                subject=rd['subject'],
                defaults={'score': rd['score']}
            )

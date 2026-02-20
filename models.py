from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()


class User(db.Model):
    """管理员用户模型"""
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    email = db.Column(db.String(120), unique=True)
    is_admin = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    last_login = db.Column(db.DateTime)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'is_admin': self.is_admin,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }


class Product(db.Model):
    """产品模型"""
    __tablename__ = 'products'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    slug = db.Column(db.String(100), unique=True, nullable=False)
    category = db.Column(db.String(50), nullable=False)  # 'scrubber' or 'sweeper'
    type = db.Column(db.String(50), nullable=False)  # 'ride-on', 'walk-behind', 'mini'
    description = db.Column(db.Text)
    long_description = db.Column(db.Text)
    image = db.Column(db.String(255))
    badge = db.Column(db.String(50))
    specs = db.Column(db.Text)  # JSON string
    features = db.Column(db.Text)  # JSON string
    applications = db.Column(db.Text)  # JSON string
    is_featured = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # SEO字段
    meta_title = db.Column(db.String(255))
    meta_description = db.Column(db.String(500))
    meta_keywords = db.Column(db.String(255))
    
    def to_dict(self):
        import json
        return {
            'id': self.id,
            'name': self.name,
            'slug': self.slug,
            'category': self.category,
            'type': self.type,
            'description': self.description,
            'long_description': self.long_description,
            'image': self.image,
            'badge': self.badge,
            'specs': json.loads(self.specs) if self.specs else {},
            'features': json.loads(self.features) if self.features else [],
            'applications': json.loads(self.applications) if self.applications else [],
            'is_featured': self.is_featured,
            'meta_title': self.meta_title,
            'meta_description': self.meta_description,
            'meta_keywords': self.meta_keywords,
        }


class Blog(db.Model):
    """博客文章模型"""
    __tablename__ = 'blogs'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    slug = db.Column(db.String(100), unique=True, nullable=False)
    content = db.Column(db.Text, nullable=False)
    excerpt = db.Column(db.Text)
    image = db.Column(db.String(255))
    category = db.Column(db.String(50))
    tags = db.Column(db.Text)  # JSON string
    author_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    is_published = db.Column(db.Boolean, default=False)
    published_at = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # SEO字段
    meta_title = db.Column(db.String(255))
    meta_description = db.Column(db.String(500))
    meta_keywords = db.Column(db.String(255))
    
    author = db.relationship('User', backref='blogs')
    
    def to_dict(self):
        import json
        return {
            'id': self.id,
            'title': self.title,
            'slug': self.slug,
            'content': self.content,
            'excerpt': self.excerpt,
            'image': self.image,
            'category': self.category,
            'tags': json.loads(self.tags) if self.tags else [],
            'is_published': self.is_published,
            'published_at': self.published_at.isoformat() if self.published_at else None,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'meta_title': self.meta_title,
            'meta_description': self.meta_description,
            'meta_keywords': self.meta_keywords,
        }


class SEOSettings(db.Model):
    """网站全局SEO设置"""
    __tablename__ = 'seo_settings'
    
    id = db.Column(db.Integer, primary_key=True)
    site_name = db.Column(db.String(100), default='RONLON Machinery')
    site_url = db.Column(db.String(255), default='https://ronlon-machinery.com')
    default_title = db.Column(db.String(255))
    default_description = db.Column(db.String(500))
    default_keywords = db.Column(db.String(255))
    og_image = db.Column(db.String(255))
    google_analytics_id = db.Column(db.String(50))
    google_site_verification = db.Column(db.String(100))
    bing_site_verification = db.Column(db.String(100))
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'site_name': self.site_name,
            'site_url': self.site_url,
            'default_title': self.default_title,
            'default_description': self.default_description,
            'default_keywords': self.default_keywords,
            'og_image': self.og_image,
            'google_analytics_id': self.google_analytics_id,
            'google_site_verification': self.google_site_verification,
            'bing_site_verification': self.bing_site_verification,
        }


class PageSEO(db.Model):
    """页面级SEO设置"""
    __tablename__ = 'page_seo'
    
    id = db.Column(db.Integer, primary_key=True)
    page_name = db.Column(db.String(50), unique=True, nullable=False)  # 'home', 'products', 'about', 'contact'
    title = db.Column(db.String(255))
    description = db.Column(db.String(500))
    keywords = db.Column(db.String(255))
    og_image = db.Column(db.String(255))
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'page_name': self.page_name,
            'title': self.title,
            'description': self.description,
            'keywords': self.keywords,
            'og_image': self.og_image,
        }


class ContactInquiry(db.Model):
    """联系询盘模型"""
    __tablename__ = 'contact_inquiries'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(50))
    company = db.Column(db.String(100))
    country = db.Column(db.String(100))
    product_interest = db.Column(db.String(50))
    message = db.Column(db.Text, nullable=False)
    is_read = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'company': self.company,
            'country': self.country,
            'product_interest': self.product_interest,
            'message': self.message,
            'is_read': self.is_read,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }

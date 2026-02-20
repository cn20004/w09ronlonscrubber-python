"""
RONLON 后台管理应用
"""

from flask import Flask, render_template, request, redirect, url_for, flash, jsonify, session, make_response
from models import db, User, Product, Blog, SEOSettings, PageSEO, ContactInquiry
from config import Config, SITE_CONFIG
from functools import wraps
import json
import os
from datetime import datetime
import hashlib

# 加载 .env 文件
from dotenv import load_dotenv
load_dotenv()

# 创建Flask应用
app = Flask(__name__, static_folder='static', static_url_path='/static')
app.config.from_object(Config)

# 确保instance目录存在
os.makedirs(os.path.join(os.path.dirname(__file__), 'instance'), exist_ok=True)

# 初始化数据库
db.init_app(app)


# ==================== 登录认证装饰器 ====================

def admin_required(f):
    """管理员权限装饰器"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash('Please login first.', 'error')
            return redirect(url_for('admin_login'))
        return f(*args, **kwargs)
    return decorated_function


# ==================== 创建数据库和初始化数据 ====================

with app.app_context():
    db.create_all()
    
    # 创建默认管理员账号
    if User.query.count() == 0:
        admin = User(username='admin', email='admin@ronlon.com')
        admin.set_password('SeGa800x')
        db.session.add(admin)
        print("✓ 管理员账号已创建 (admin / SeGa800x)")
    
    # 创建默认SEO设置
    if SEOSettings.query.count() == 0:
        seo = SEOSettings(
            site_name='RONLON Machinery',
            site_url='https://ronlon-machinery.com',
            default_title='RONLON | Industrial Floor Scrubbers & Sweepers',
            default_description='Leading manufacturer of industrial floor scrubbers and sweepers.',
            default_keywords='floor scrubber, floor sweeper, industrial cleaning equipment, RONLON'
        )
        db.session.add(seo)
        print("✓ SEO设置已初始化")
    
    # 创建默认页面SEO
    pages = ['home', 'products', 'about', 'contact']
    for page_name in pages:
        if not PageSEO.query.filter_by(page_name=page_name).first():
            page_seo = PageSEO(
                page_name=page_name,
                title=f'{page_name.title()} - RONLON Machinery',
                description=f'{page_name.title()} page description'
            )
            db.session.add(page_seo)
    print("✓ 页面SEO已初始化")
    
    # 如果没有产品数据，导入初始数据
    if Product.query.count() == 0:
        from init_data import init_products
        init_products()
        print("✓ 产品数据初始化完成")
    
    db.session.commit()


# ==================== 前台路由 ====================

@app.route('/')
def index():
    """首页"""
    featured_products = Product.query.filter_by(is_featured=True).limit(8).all()
    total_products = Product.query.count()
    page_seo = PageSEO.query.filter_by(page_name='home').first()
    seo_settings = SEOSettings.query.first()
    return render_template('index.html', 
                         config=SITE_CONFIG,
                         featured_products=featured_products,
                         total_products=total_products,
                         page_seo=page_seo,
                         seo_settings=seo_settings)


@app.route('/products')
def products():
    """产品列表页"""
    category = request.args.get('category', 'all')
    product_type = request.args.get('type', 'all')
    
    query = Product.query
    if category and category != 'all':
        query = query.filter_by(category=category)
    if product_type and product_type != 'all':
        query = query.filter_by(type=product_type)
    
    all_products = query.order_by(Product.id).all()
    page_seo = PageSEO.query.filter_by(page_name='products').first()
    seo_settings = SEOSettings.query.first()
    
    return render_template('products.html',
                         config=SITE_CONFIG,
                         products=all_products,
                         current_category=category,
                         current_type=product_type,
                         page_seo=page_seo,
                         seo_settings=seo_settings)


@app.route('/products/<slug>')
def product_detail(slug):
    """产品详情页"""
    product = Product.query.filter_by(slug=slug).first_or_404()
    related = Product.query.filter(
        Product.category == product.category,
        Product.id != product.id
    ).limit(4).all()
    seo_settings = SEOSettings.query.first()
    
    return render_template('product_detail.html',
                         config=SITE_CONFIG,
                         product=product,
                         related_products=related,
                         seo_settings=seo_settings)


@app.route('/about')
def about():
    """关于我们页面"""
    page_seo = PageSEO.query.filter_by(page_name='about').first()
    seo_settings = SEOSettings.query.first()
    return render_template('about.html', config=SITE_CONFIG, page_seo=page_seo, seo_settings=seo_settings)


@app.route('/contact', methods=['GET', 'POST'])
def contact():
    """联系我们页面"""
    if request.method == 'POST':
        inquiry = ContactInquiry(
            name=request.form.get('name'),
            email=request.form.get('email'),
            phone=request.form.get('phone'),
            company=request.form.get('company'),
            country=request.form.get('country'),
            product_interest=request.form.get('interest'),
            message=request.form.get('message')
        )
        db.session.add(inquiry)
        db.session.commit()
        flash('Thank you! Your message has been sent successfully.', 'success')
        return redirect(url_for('contact'))
    
    page_seo = PageSEO.query.filter_by(page_name='contact').first()
    seo_settings = SEOSettings.query.first()
    return render_template('contact.html', config=SITE_CONFIG, page_seo=page_seo, seo_settings=seo_settings)


# ==================== 博客路由 ====================

@app.route('/blog')
def blog_list():
    """博客列表页"""
    blogs = Blog.query.filter_by(is_published=True).order_by(Blog.published_at.desc()).all()
    return render_template('blog.html', config=SITE_CONFIG, blogs=blogs)


@app.route('/blog/<slug>')
def blog_detail(slug):
    """博客详情页"""
    blog = Blog.query.filter_by(slug=slug, is_published=True).first_or_404()
    return render_template('blog_detail.html', config=SITE_CONFIG, blog=blog)


# ==================== API路由 ====================

@app.route('/api/products')
def api_products():
    """获取产品列表API"""
    products = Product.query.all()
    return jsonify([p.to_dict() for p in products])


@app.route('/api/products/<slug>')
def api_product_detail(slug):
    """获取产品详情API"""
    product = Product.query.filter_by(slug=slug).first_or_404()
    return jsonify(product.to_dict())


@app.route('/api/contact', methods=['POST'])
def api_contact():
    """联系表单API"""
    data = request.get_json()
    inquiry = ContactInquiry(
        name=data.get('name'),
        email=data.get('email'),
        phone=data.get('phone'),
        company=data.get('company'),
        country=data.get('country'),
        product_interest=data.get('product_interest'),
        message=data.get('message')
    )
    db.session.add(inquiry)
    db.session.commit()
    return jsonify({'success': True, 'message': 'Inquiry submitted successfully'})


# ==================== Sitemap ====================

@app.route('/sitemap.xml')
def sitemap():
    """生成sitemap.xml"""
    seo_settings = SEOSettings.query.first()
    site_url = seo_settings.site_url if seo_settings else 'https://ronlon-machinery.com'
    
    pages = []
    
    # 首页
    pages.append({
        'url': site_url,
        'lastmod': datetime.now().strftime('%Y-%m-%d'),
        'changefreq': 'daily',
        'priority': '1.0'
    })
    
    # 产品列表页
    pages.append({
        'url': f'{site_url}/products',
        'lastmod': datetime.now().strftime('%Y-%m-%d'),
        'changefreq': 'weekly',
        'priority': '0.9'
    })
    
    # 产品详情页
    products = Product.query.all()
    for p in products:
        pages.append({
            'url': f'{site_url}/products/{p.slug}',
            'lastmod': p.updated_at.strftime('%Y-%m-%d') if p.updated_at else datetime.now().strftime('%Y-%m-%d'),
            'changefreq': 'weekly',
            'priority': '0.8'
        })
    
    # 博客列表页
    pages.append({
        'url': f'{site_url}/blog',
        'lastmod': datetime.now().strftime('%Y-%m-%d'),
        'changefreq': 'weekly',
        'priority': '0.8'
    })
    
    # 博客详情页
    blogs = Blog.query.filter_by(is_published=True).all()
    for b in blogs:
        pages.append({
            'url': f'{site_url}/blog/{b.slug}',
            'lastmod': b.updated_at.strftime('%Y-%m-%d') if b.updated_at else datetime.now().strftime('%Y-%m-%d'),
            'changefreq': 'monthly',
            'priority': '0.7'
        })
    
    # 其他页面
    for page in ['about', 'contact']:
        pages.append({
            'url': f'{site_url}/{page}',
            'lastmod': datetime.now().strftime('%Y-%m-%d'),
            'changefreq': 'monthly',
            'priority': '0.6'
        })
    
    sitemap_xml = render_template('sitemap.xml', pages=pages, site_url=site_url)
    response = make_response(sitemap_xml)
    response.headers['Content-Type'] = 'application/xml'
    return response


@app.route('/robots.txt')
def robots():
    """robots.txt"""
    seo_settings = SEOSettings.query.first()
    site_url = seo_settings.site_url if seo_settings else 'https://ronlon-machinery.com'
    
    robots_txt = f"""User-agent: *
Allow: /
Sitemap: {site_url}/sitemap.xml
"""
    response = make_response(robots_txt)
    response.headers['Content-Type'] = 'text/plain'
    return response


# ==================== 后台登录/登出 ====================

@app.route('/admin/login', methods=['GET', 'POST'])
def admin_login():
    """后台登录"""
    if request.method == 'POST':
        username = request.form.get('username')
        password = request.form.get('password')
        
        user = User.query.filter_by(username=username).first()
        if user and user.check_password(password):
            session['user_id'] = user.id
            session['username'] = user.username
            user.last_login = datetime.utcnow()
            db.session.commit()
            return redirect(url_for('admin_dashboard'))
        else:
            flash('Invalid username or password', 'error')
    
    return render_template('admin/login.html')


@app.route('/admin/logout')
def admin_logout():
    """后台登出"""
    session.clear()
    return redirect(url_for('admin_login'))


# ==================== 后台首页 ====================

@app.route('/admin')
@admin_required
def admin_dashboard():
    """后台首页"""
    stats = {
        'products': Product.query.count(),
        'blogs': Blog.query.filter_by(is_published=True).count(),
        'inquiries': ContactInquiry.query.filter_by(is_read=False).count(),
        'total_inquiries': ContactInquiry.query.count(),
    }
    recent_inquiries = ContactInquiry.query.order_by(ContactInquiry.created_at.desc()).limit(5).all()
    return render_template('admin/dashboard.html', stats=stats, recent_inquiries=recent_inquiries)


# ==================== 产品管理 ====================

@app.route('/admin/products')
@admin_required
def admin_products():
    """产品列表"""
    products = Product.query.order_by(Product.id.desc()).all()
    return render_template('admin/products.html', products=products)


@app.route('/admin/products/add', methods=['GET', 'POST'])
@admin_required
def admin_product_add():
    """添加产品"""
    if request.method == 'POST':
        product = Product(
            name=request.form.get('name'),
            slug=request.form.get('slug'),
            category=request.form.get('category'),
            type=request.form.get('type'),
            description=request.form.get('description'),
            long_description=request.form.get('long_description'),
            image=request.form.get('image'),
            badge=request.form.get('badge'),
            specs=request.form.get('specs', '{}'),
            features=request.form.get('features', '[]'),
            applications=request.form.get('applications', '[]'),
            is_featured=request.form.get('is_featured') == 'on',
            meta_title=request.form.get('meta_title'),
            meta_description=request.form.get('meta_description'),
            meta_keywords=request.form.get('meta_keywords'),
        )
        db.session.add(product)
        db.session.commit()
        flash('Product added successfully!', 'success')
        return redirect(url_for('admin_products'))
    
    return render_template('admin/product_form.html', product=None)


@app.route('/admin/products/edit/<int:id>', methods=['GET', 'POST'])
@admin_required
def admin_product_edit(id):
    """编辑产品"""
    product = Product.query.get_or_404(id)
    
    if request.method == 'POST':
        product.name = request.form.get('name')
        product.slug = request.form.get('slug')
        product.category = request.form.get('category')
        product.type = request.form.get('type')
        product.description = request.form.get('description')
        product.long_description = request.form.get('long_description')
        product.image = request.form.get('image')
        product.badge = request.form.get('badge')
        product.specs = request.form.get('specs', '{}')
        product.features = request.form.get('features', '[]')
        product.applications = request.form.get('applications', '[]')
        product.is_featured = request.form.get('is_featured') == 'on'
        product.meta_title = request.form.get('meta_title')
        product.meta_description = request.form.get('meta_description')
        product.meta_keywords = request.form.get('meta_keywords')
        db.session.commit()
        flash('Product updated successfully!', 'success')
        return redirect(url_for('admin_products'))
    
    return render_template('admin/product_form.html', product=product)


@app.route('/admin/products/delete/<int:id>', methods=['POST'])
@admin_required
def admin_product_delete(id):
    """删除产品"""
    product = Product.query.get_or_404(id)
    db.session.delete(product)
    db.session.commit()
    flash('Product deleted successfully!', 'success')
    return redirect(url_for('admin_products'))


# ==================== 博客管理 ====================

@app.route('/admin/blogs')
@admin_required
def admin_blogs():
    """博客列表"""
    blogs = Blog.query.order_by(Blog.id.desc()).all()
    return render_template('admin/blogs.html', blogs=blogs)


@app.route('/admin/blogs/add', methods=['GET', 'POST'])
@admin_required
def admin_blog_add():
    """添加博客"""
    if request.method == 'POST':
        blog = Blog(
            title=request.form.get('title'),
            slug=request.form.get('slug'),
            content=request.form.get('content'),
            excerpt=request.form.get('excerpt'),
            image=request.form.get('image'),
            category=request.form.get('category'),
            tags=request.form.get('tags', '[]'),
            is_published=request.form.get('is_published') == 'on',
            published_at=datetime.utcnow() if request.form.get('is_published') == 'on' else None,
            author_id=session.get('user_id'),
            meta_title=request.form.get('meta_title'),
            meta_description=request.form.get('meta_description'),
            meta_keywords=request.form.get('meta_keywords'),
        )
        db.session.add(blog)
        db.session.commit()
        flash('Blog post added successfully!', 'success')
        return redirect(url_for('admin_blogs'))
    
    return render_template('admin/blog_form.html', blog=None)


@app.route('/admin/blogs/edit/<int:id>', methods=['GET', 'POST'])
@admin_required
def admin_blog_edit(id):
    """编辑博客"""
    blog = Blog.query.get_or_404(id)
    
    if request.method == 'POST':
        blog.title = request.form.get('title')
        blog.slug = request.form.get('slug')
        blog.content = request.form.get('content')
        blog.excerpt = request.form.get('excerpt')
        blog.image = request.form.get('image')
        blog.category = request.form.get('category')
        blog.tags = request.form.get('tags', '[]')
        
        # 处理发布状态变化
        was_published = blog.is_published
        blog.is_published = request.form.get('is_published') == 'on'
        if blog.is_published and not was_published:
            blog.published_at = datetime.utcnow()
        
        blog.meta_title = request.form.get('meta_title')
        blog.meta_description = request.form.get('meta_description')
        blog.meta_keywords = request.form.get('meta_keywords')
        db.session.commit()
        flash('Blog post updated successfully!', 'success')
        return redirect(url_for('admin_blogs'))
    
    return render_template('admin/blog_form.html', blog=blog)


@app.route('/admin/blogs/delete/<int:id>', methods=['POST'])
@admin_required
def admin_blog_delete(id):
    """删除博客"""
    blog = Blog.query.get_or_404(id)
    db.session.delete(blog)
    db.session.commit()
    flash('Blog post deleted successfully!', 'success')
    return redirect(url_for('admin_blogs'))


# ==================== 询盘管理 ====================

@app.route('/admin/inquiries')
@admin_required
def admin_inquiries():
    """询盘列表"""
    inquiries = ContactInquiry.query.order_by(ContactInquiry.created_at.desc()).all()
    return render_template('admin/inquiries.html', inquiries=inquiries)


@app.route('/admin/inquiries/<int:id>')
@admin_required
def admin_inquiry_detail(id):
    """询盘详情"""
    inquiry = ContactInquiry.query.get_or_404(id)
    inquiry.is_read = True
    db.session.commit()
    return render_template('admin/inquiry_detail.html', inquiry=inquiry)


@app.route('/admin/inquiries/delete/<int:id>', methods=['POST'])
@admin_required
def admin_inquiry_delete(id):
    """删除询盘"""
    inquiry = ContactInquiry.query.get_or_404(id)
    db.session.delete(inquiry)
    db.session.commit()
    flash('Inquiry deleted successfully!', 'success')
    return redirect(url_for('admin_inquiries'))


# ==================== SEO设置 ====================

@app.route('/admin/seo', methods=['GET', 'POST'])
@admin_required
def admin_seo():
    """SEO设置"""
    seo_settings = SEOSettings.query.first()
    
    if request.method == 'POST':
        seo_settings.site_name = request.form.get('site_name')
        seo_settings.site_url = request.form.get('site_url')
        seo_settings.default_title = request.form.get('default_title')
        seo_settings.default_description = request.form.get('default_description')
        seo_settings.default_keywords = request.form.get('default_keywords')
        seo_settings.og_image = request.form.get('og_image')
        seo_settings.google_analytics_id = request.form.get('google_analytics_id')
        seo_settings.google_site_verification = request.form.get('google_site_verification')
        seo_settings.bing_site_verification = request.form.get('bing_site_verification')
        db.session.commit()
        flash('SEO settings updated successfully!', 'success')
        return redirect(url_for('admin_seo'))
    
    return render_template('admin/seo.html', seo=seo_settings)


@app.route('/admin/seo/pages', methods=['GET', 'POST'])
@admin_required
def admin_page_seo():
    """页面SEO设置"""
    if request.method == 'POST':
        page_name = request.form.get('page_name')
        page_seo = PageSEO.query.filter_by(page_name=page_name).first()
        if page_seo:
            page_seo.title = request.form.get('title')
            page_seo.description = request.form.get('description')
            page_seo.keywords = request.form.get('keywords')
            page_seo.og_image = request.form.get('og_image')
            db.session.commit()
            flash('Page SEO updated successfully!', 'success')
        return redirect(url_for('admin_page_seo'))
    
    pages = PageSEO.query.all()
    return render_template('admin/page_seo.html', pages=pages)


# ==================== 模板过滤器 ====================

@app.template_filter('from_json')
def from_json(value):
    """JSON字符串转Python对象"""
    if value:
        return json.loads(value)
    return {}


@app.template_filter('to_json')
def to_json(value):
    """Python对象转JSON字符串"""
    return json.dumps(value)


# ==================== 错误处理 ====================

@app.errorhandler(404)
def page_not_found(e):
    return render_template('404.html', config=SITE_CONFIG), 404


@app.errorhandler(500)
def internal_server_error(e):
    return render_template('500.html', config=SITE_CONFIG), 500


# ==================== 启动应用 ====================
# 开发环境端口: 5000 (默认)
# 生产环境端口: 8009 (部署时通过 PORT 环境变量设置)
# 注意: 忽略系统的 _FAAS_RUNTIME_PORT 环境变量

if __name__ == '__main__':
    # 优先使用 PORT 环境变量，否则默认 5000
    port = int(os.environ.get('PORT', 5000))
    # 强制使用 5000 端口，忽略 FAAS 相关端口
    if port == 9000:
        port = 5000
    print(f"Starting Flask server on port {port}...")
    # 禁用 reloader 避免热重载时数据库路径问题
    app.run(host='0.0.0.0', port=port, debug=True, use_reloader=False)

import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom'
import { ShoppingCart, Search, Menu, X, User, Star, StarHalf } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Card } from '@/components/ui/card.jsx'
import './App.css'

// تعريف الفئات
const categories = [
  { id: 'camping', name: 'التخييم', icon: '⛺' },
  { id: 'kitchen_tools', name: 'أدوات المطبخ', icon: '🍳' },
  { id: 'sewing_tools', name: 'أدوات الخياطة', icon: '🧵' },
  { id: 'fabrics', name: 'الأقمشة', icon: '🧶' },
  { id: 'clothing_men', name: 'ملابس رجالية', icon: '👔' },
  { id: 'clothing_women', name: 'ملابس نسائية', icon: '👗' },
  { id: 'clothing_kids', name: 'ملابس أطفال', icon: '👶' },
  { id: 'smartphones', name: 'هواتف ذكية', icon: '📱' },
  { id: 'laptops', name: 'حواسيب محمولة', icon: '💻' },
]

// بيانات المنتجات مع التقييمات
const productsData = [
  { 
    id: 1, 
    name: 'Coleman Sundome Tent', 
    price_omr: 34.27, 
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500', 
    category: 'camping', 
    featured: true,
    rating: 4.6,
    reviewCount: 128,
    description: 'خيمة قبة لأربعة أشخاص بتصميم مقاوم للطقس',
    reviews: [
      { id: 1, author: 'أحمد محمد', rating: 5, comment: 'خيمة ممتازة وسهلة التركيب', date: '2025-01-15' },
      { id: 2, author: 'سارة علي', rating: 4, comment: 'جودة جيدة ولكن السعر مرتفع قليلاً', date: '2025-01-10' },
      { id: 3, author: 'خالد حسن', rating: 5, comment: 'مثالية للتخييم العائلي', date: '2025-01-05' },
    ]
  },
  { 
    id: 2, 
    name: 'Instant Pot Duo Plus', 
    price_omr: 45.82, 
    image: 'https://images.unsplash.com/photo-1585515320310-259814833f80?w=500', 
    category: 'kitchen_tools', 
    featured: false,
    rating: 4.7,
    reviewCount: 256,
    description: 'قدر ضغط كهربائي قابل للبرمجة 9 في 1',
    reviews: [
      { id: 1, author: 'فاطمة أحمد', rating: 5, comment: 'يوفر الكثير من الوقت في الطبخ', date: '2025-01-20' },
      { id: 2, author: 'محمد سعيد', rating: 4, comment: 'منتج رائع ولكن يحتاج وقت للتعلم', date: '2025-01-18' },
    ]
  },
  { 
    id: 3, 
    name: 'Singer Heavy Duty 4423', 
    price_omr: 95.86, 
    image: 'https://images.unsplash.com/photo-1588997350495-527a5d5b4e8b?w=500', 
    category: 'sewing_tools', 
    featured: true,
    rating: 4.8,
    reviewCount: 89,
    description: 'ماكينة خياطة قوية مع 23 غرزة مدمجة',
    reviews: [
      { id: 1, author: 'نورة خالد', rating: 5, comment: 'ماكينة خياطة احترافية وقوية', date: '2025-01-12' },
      { id: 2, author: 'ليلى محمود', rating: 5, comment: 'الأفضل للمشاريع الكبيرة', date: '2025-01-08' },
    ]
  },
  { 
    id: 4, 
    name: 'Egyptian Cotton Sheets', 
    price_omr: 72.77, 
    image: 'https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=500', 
    category: 'fabrics', 
    featured: true,
    rating: 4.9,
    reviewCount: 342,
    description: 'ملاءات قطن مصري فاخرة بعدد خيوط 1000',
    reviews: [
      { id: 1, author: 'عائشة سالم', rating: 5, comment: 'ناعمة جداً ومريحة', date: '2025-01-22' },
      { id: 2, author: 'يوسف عبدالله', rating: 5, comment: 'جودة ممتازة تستحق السعر', date: '2025-01-19' },
    ]
  },
  { 
    id: 5, 
    name: "Men's Denim Jeans", 
    price_omr: 23.08, 
    image: 'https://images.unsplash.com/photo-1565084888279-bc0f826a3533?w=500', 
    category: 'clothing_men', 
    featured: true,
    rating: 4.7,
    reviewCount: 156,
    description: 'بنطال جينز كلاسيكي ومتين',
    reviews: [
      { id: 1, author: 'عمر حسين', rating: 5, comment: 'مقاس مثالي وجودة ممتازة', date: '2025-01-17' },
      { id: 2, author: 'طارق علي', rating: 4, comment: 'جيد ولكن اللون أغمق قليلاً من الصورة', date: '2025-01-14' },
    ]
  },
  { 
    id: 6, 
    name: "Women's Yoga Leggings", 
    price_omr: 37.69, 
    image: 'https://images.unsplash.com/photo-1591291620922-44144321703f?w=500', 
    category: 'clothing_women', 
    featured: true,
    rating: 4.8,
    reviewCount: 203,
    description: 'ليقنز عالي الخصر مريح لليوغا والتمارين',
    reviews: [
      { id: 1, author: 'مريم أحمد', rating: 5, comment: 'مريح جداً ومناسب للتمارين', date: '2025-01-21' },
      { id: 2, author: 'هند سعيد', rating: 5, comment: 'جودة عالية ولا يتمدد', date: '2025-01-16' },
    ]
  },
]

// مكون عرض النجوم
function StarRating({ rating, size = 16, showNumber = false }) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

  return (
    <div className="flex items-center gap-1">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} size={size} className="fill-yellow-400 text-yellow-400" />
      ))}
      {hasHalfStar && <StarHalf size={size} className="fill-yellow-400 text-yellow-400" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} size={size} className="text-gray-300" />
      ))}
      {showNumber && <span className="text-sm text-muted-foreground mr-1">({rating.toFixed(1)})</span>}
    </div>
  )
}

// الصفحة الرئيسية
function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // محاكاة جلب البيانات من API
    setTimeout(() => {
      setProducts(productsData)
      setLoading(false)
    }, 500)
  }, [])

  const featuredProducts = products.filter(p => p.featured)

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-[500px] rounded-2xl overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold">مرحبًا بك في منصتنا</h1>
            <p className="text-xl max-w-2xl mx-auto">اكتشف مجموعة واسعة من المنتجات عالية الجودة</p>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              تسوق الآن
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="text-3xl font-bold mb-6">الفئات</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="p-6 bg-card rounded-xl border hover:shadow-lg transition-shadow text-center"
            >
              <div className="text-4xl mb-2">{category.icon}</div>
              <h3 className="font-semibold">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <h2 className="text-3xl font-bold mb-6">المنتجات المميزة</h2>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`}>
                <div className="bg-card rounded-xl border overflow-hidden hover:shadow-lg transition-shadow h-full">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <StarRating rating={product.rating} />
                      <span className="text-sm text-muted-foreground">({product.reviewCount} تقييم)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">{product.price_omr} ر.ع</span>
                      <Button size="sm" onClick={(e) => { e.preventDefault(); }}>أضف للسلة</Button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

// صفحة تفاصيل المنتج
function ProductPage() {
  const { id } = useParams()
  const product = productsData.find(p => p.id === parseInt(id))
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' })
  const [reviews, setReviews] = useState(product?.reviews || [])

  if (!product) {
    return <div className="text-center py-16">المنتج غير موجود</div>
  }

  const handleSubmitReview = (e) => {
    e.preventDefault()
    const review = {
      id: reviews.length + 1,
      author: 'مستخدم جديد',
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0]
    }
    setReviews([review, ...reviews])
    setNewReview({ rating: 5, comment: '' })
  }

  return (
    <div className="space-y-8">
      {/* Product Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img src={product.image} alt={product.name} className="w-full rounded-xl" />
        </div>
        <div className="space-y-6">
          <h1 className="text-4xl font-bold">{product.name}</h1>
          <div className="flex items-center gap-3">
            <StarRating rating={product.rating} size={20} showNumber />
            <span className="text-muted-foreground">({product.reviewCount} تقييم)</span>
          </div>
          <p className="text-lg text-muted-foreground">{product.description}</p>
          <div className="text-4xl font-bold text-primary">{product.price_omr} ر.ع</div>
          <Button size="lg" className="w-full md:w-auto">أضف إلى السلة</Button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">التقييمات والمراجعات</h2>
        
        {/* Add Review Form */}
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-4">أضف تقييمك</h3>
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div>
              <label className="block mb-2 font-medium">التقييم</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                  >
                    <Star
                      size={32}
                      className={star <= newReview.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block mb-2 font-medium">التعليق</label>
              <Textarea
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                placeholder="شارك تجربتك مع هذا المنتج..."
                rows={4}
                required
              />
            </div>
            <Button type="submit">إرسال التقييم</Button>
          </form>
        </Card>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id} className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold">{review.author}</p>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
                <StarRating rating={review.rating} />
              </div>
              <p className="text-muted-foreground">{review.comment}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

// صفحة الفئة
function CategoryPage() {
  const { id } = useParams()
  const category = categories.find(c => c.id === id)
  const categoryProducts = productsData.filter(p => p.category === id)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span className="text-5xl">{category?.icon}</span>
        <h1 className="text-3xl font-bold">{category?.name}</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryProducts.map((product) => (
          <Link key={product.id} to={`/product/${product.id}`}>
            <div className="bg-card rounded-xl border overflow-hidden hover:shadow-lg transition-shadow h-full">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <StarRating rating={product.rating} />
                  <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">{product.price_omr} ر.ع</span>
                  <Button size="sm" onClick={(e) => { e.preventDefault(); }}>أضف للسلة</Button>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

// المكون الرئيسي
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  return (
    <Router>
      <div className="min-h-screen bg-background" dir="rtl">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-card border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link to="/" className="text-2xl font-bold text-primary">
                متجرنا
              </Link>

              {/* Search Bar - Desktop */}
              <div className="hidden md:flex flex-1 max-w-2xl mx-8">
                <div className="relative w-full">
                  <input
                    type="text"
                    placeholder="ابحث عن المنتجات..."
                    className="w-full px-4 py-2 pr-10 rounded-lg border bg-background"
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="hidden md:flex">
                  <User size={20} />
                </Button>
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingCart size={20} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </Button>
              </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
              <div className="md:hidden mt-4 pb-4 space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="ابحث عن المنتجات..."
                    className="w-full px-4 py-2 pr-10 rounded-lg border bg-background"
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                </div>
                <Button variant="ghost" className="w-full justify-start">
                  <User size={20} className="ml-2" />
                  حسابي
                </Button>
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:id" element={<CategoryPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-card border-t mt-16">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-4">عن المتجر</h3>
                <p className="text-muted-foreground">منصة تجارة إلكترونية شاملة توفر مجموعة واسعة من المنتجات</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link to="/" className="hover:text-primary">الرئيسية</Link></li>
                  <li><Link to="/about" className="hover:text-primary">من نحن</Link></li>
                  <li><Link to="/contact" className="hover:text-primary">اتصل بنا</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">خدمة العملاء</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li><Link to="/faq" className="hover:text-primary">الأسئلة الشائعة</Link></li>
                  <li><Link to="/shipping" className="hover:text-primary">الشحن والتوصيل</Link></li>
                  <li><Link to="/returns" className="hover:text-primary">الإرجاع والاستبدال</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">تواصل معنا</h3>
                <p className="text-muted-foreground">البريد الإلكتروني: info@store.com</p>
                <p className="text-muted-foreground">الهاتف: +968 1234 5678</p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
              <p>&copy; 2025 متجرنا. جميع الحقوق محفوظة.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App


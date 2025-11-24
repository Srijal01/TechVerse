'use client'

import Link from 'next/link'
import { useState, useMemo } from 'react'
import posts from './posts.json'


export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTag, setSelectedTag] = useState('All')
  // Subscribe modal is hosted in layout; open via window event

  // Extract unique categories and tags
    const categories = useMemo(() => {
      const set = new Set(['All']);
      posts.forEach((p) => set.add(p.category));
      return Array.from(set);
    }, []);

    const categoryCounts = useMemo(() => {
      const map = {};
      posts.forEach((p) => {
        map[p.category] = (map[p.category] || 0) + 1;
      });
      return map;
    }, []);
  const allTags = ['All', ...new Set(posts.flatMap(post => post.tags))]

  // Filter posts based on search, category, and tag
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
      const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag)
      
      return matchesSearch && matchesCategory && matchesTag
    })
  }, [searchQuery, selectedCategory, selectedTag])

  const featuredPosts = posts.filter(post => post.featured)
  const recentPosts = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-600 via-cyan-600 to-emerald-500 text-white py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80" 
            alt="Tech background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-teal-600/90 via-cyan-600/90 to-emerald-500/90"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Welcome to <span className="bg-white text-transparent bg-clip-text">TechVerse</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-teal-100 max-w-3xl mx-auto">
              Discover insights, tutorials, and best practices in web development, programming, and modern technology
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#articles" className="px-8 py-4 bg-white text-teal-600 rounded-xl font-bold hover:shadow-2xl transform hover:-translate-y-1 transition-all text-center">
                Explore Articles
              </a>
              <button 
                onClick={() => window.dispatchEvent(new Event('open-subscribe'))}
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold hover:bg-white hover:text-teal-600 transition-all">
                Subscribe Newsletter
              </button>
            </div>
          </div>
        </div>
      </section>

        {/* Categories Section */}
        <section id="categories" className="relative py-16 sm:py-20">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald-50/60 via-white to-white" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Explore by Category</h2>
                <p className="mt-2 text-slate-600">Jump into topics you care about most.</p>
              </div>
            </div>

            <div className="grid gap-4 sm:gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
              {categories
                .filter((c) => c !== 'All')
                .map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(c);
                      const el = document.getElementById('articles');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="group relative overflow-hidden rounded-xl border border-emerald-100 bg-white/70 backdrop-blur transition shadow-sm hover:shadow-md hover:border-emerald-200"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 via-transparent to-cyan-50/60 opacity-0 group-hover:opacity-100 transition" />
                    <div className="p-4 sm:p-5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 ring-1 ring-inset ring-emerald-200">
                          {c[0]}
                        </span>
                        <div className="text-left">
                          <p className="font-medium text-slate-900 group-hover:text-emerald-700">{c}</p>
                          <p className="text-xs text-slate-500">{categoryCounts[c] || 0} articles</p>
                        </div>
                      </div>
                      <svg className="h-5 w-5 text-emerald-500 group-hover:translate-x-0.5 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        </section>

      {/* Search and Filter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-2xl p-6 glass-effect">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 border-2 border-teal-100 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all text-lg"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors cursor-pointer"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            {/* Tag Filter */}
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors cursor-pointer"
            >
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {searchQuery === '' && selectedCategory === 'All' && selectedTag === 'All' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="flex items-center mb-8">
            <div className="h-1 w-12 bg-gradient-to-r from-teal-600 to-cyan-600 rounded"></div>
            <h2 className="text-3xl font-bold ml-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Featured Articles
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post, index) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <div 
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer h-full"
                  style={{animationDelay: `${index * 100}ms`}}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-teal-600">
                      Featured
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 bg-teal-100 text-teal-600 rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                      <span className="text-gray-400 text-sm">{post.readTime} min read</span>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 group-hover:text-teal-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {post.author[0]}
                        </div>
                        <span className="text-sm text-gray-600">{post.author}</span>
                      </div>
                      <span className="text-teal-600 font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center">
                        Read more →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* All Articles */}
      <section id="articles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="h-1 w-12 bg-gradient-to-r from-teal-600 to-cyan-600 rounded"></div>
            <h2 className="text-3xl font-bold ml-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              {searchQuery || selectedCategory !== 'All' || selectedTag !== 'All' ? 'Search Results' : 'Latest Articles'}
            </h2>
          </div>
          <span className="text-gray-500 font-medium">{filteredPosts.length} articles</span>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No articles found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPosts.map((post, index) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article 
                  className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer animate-slide-up flex flex-col h-full"
                  style={{animationDelay: `${index * 50}ms`}}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    {post.featured && (
                      <div className="absolute top-4 right-4 px-3 py-1 bg-cyan-400 text-cyan-900 backdrop-blur rounded-full text-xs font-bold shadow-lg">
                        ⭐ Featured
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <span className="px-3 py-1 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-full text-xs font-bold">
                        {post.category}
                      </span>
                      <span className="text-gray-400 text-sm flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {post.readTime} min
                      </span>
                      <span className="text-gray-400 text-sm">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                          {post.author[0]}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-800">{post.author}</p>
                          <p className="text-xs text-gray-500">Author</p>
                        </div>
                      </div>
                      <span className="text-teal-600 font-bold group-hover:translate-x-2 transition-transform inline-flex items-center gap-1">
                        Read
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 mb-16">
        <div className="bg-gradient-to-br from-teal-600 via-cyan-600 to-emerald-500 rounded-3xl p-12 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1557853197-aefb550b6fdc?w=1200&q=80" 
              alt="Newsletter background"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-teal-600/90 via-cyan-600/90 to-emerald-500/90"></div>
          </div>
          
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              Get the latest articles, tutorials, and insights delivered straight to your inbox every week.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/50"
              />
              <button 
                onClick={() => window.dispatchEvent(new Event('open-subscribe'))}
                className="px-8 py-4 bg-white text-teal-600 rounded-xl font-bold hover:shadow-2xl transform hover:-translate-y-1 transition-all">
                Subscribe
              </button>
            </div>
            
            <p className="text-sm text-teal-100 mt-4">
              Join 10,000+ developers already subscribed. No spam, unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              {posts.length}+
            </div>
            <div className="text-gray-600 font-medium">Articles</div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-emerald-600 bg-clip-text text-transparent mb-2">
              10K+
            </div>
            <div className="text-gray-600 font-medium">Readers</div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
              {categories.length - 1}
            </div>
            <div className="text-gray-600 font-medium">Categories</div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2">
              4
            </div>
            <div className="text-gray-600 font-medium">Authors</div>
          </div>
        </div>
      </section>
    </div>
  )
}

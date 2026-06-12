import React, { useState, useMemo } from 'react';
import { BookOpen, SlidersHorizontal, ArrowDown, ArrowUpDown, Search, Smile } from 'lucide-react';
import { BOOKS_DATA } from '../data';
import { Book } from '../types';

export default function Reading() {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'HUMANITIES' | 'TECH' | 'DESIGN'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'recent' | 'oldest'>('recent');
  const [visibleCount, setVisibleCount] = useState(4); // initially show 4 books to match screenshot

  // Filter and sort computation
  const processedBooks = useMemo(() => {
    let result = [...BOOKS_DATA];

    // 1. Category filter
    if (selectedCategory !== 'ALL') {
      result = result.filter(b => b.category === selectedCategory);
    }

    // 2. Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(b => 
        b.title.toLowerCase().includes(query) || 
        b.author.toLowerCase().includes(query) ||
        b.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    // 3. Sort
    result.sort((a, b) => {
      // e.g. "2024.01" -> sort comparing numbers
      const dateA = a.dateStart.replace('.', '');
      const dateB = b.dateStart.replace('.', '');
      return sortOrder === 'recent' 
        ? dateB.localeCompare(dateA) 
        : dateA.localeCompare(dateB);
    });

    return result;
  }, [selectedCategory, searchQuery, sortOrder]);

  const visibleBooks = processedBooks.slice(0, visibleCount);
  const hasMore = processedBooks.length > visibleCount;

  const getCategoryColor = (cat: Book['category']) => {
    switch (cat) {
      case 'TECH': return 'bg-primary text-white border-primary/20';
      case 'HUMANITIES': return 'bg-amber-600 text-white border-amber-600/20';
      case 'DESIGN': return 'bg-indigo-600 text-white border-indigo-600/20';
      case 'PHILOSOPHY': return 'bg-emerald-600 text-white border-emerald-600/20';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div id="reading-view" className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-24 pb-20 animate-fade-in text-left">
      
      {/* Intellectual Pill */}
      <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold tracking-widest uppercase mb-4">
        INTELLECTUAL CURIOSITY
      </span>

      {/* Hero Header text (matches screenshot perfectly) */}
      <h1 className="text-3xl sm:text-5xl font-black text-primary tracking-tight leading-tight mb-4 text-glow">
        세상을 넓히는 깊이 있는 독서
      </h1>
      <p className="text-on-surface-variant text-sm sm:text-base max-w-3xl leading-relaxed mb-12">
        인문학적 통찰과 공학적 지식을 넘나드는 독서 활동을 통해 사고의 틀을 확장하고 있습니다. 
        읽은 것에서 멈추지 않고 삶의 양분으로 삼는 기록들입니다.
      </p>

      {/* Live Categories + Filter Section */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8 pb-4 border-b border-outline-variant/20">
        
        {/* Category Filters layout */}
        <div className="flex flex-wrap gap-2">
          {['ALL', 'HUMANITIES', 'TECH', 'DESIGN'].map((cat) => (
            <button
              id={`filter-cat-${cat.toLowerCase()}`}
              key={cat}
              onClick={() => {
                setSelectedCategory(cat as any);
                setVisibleCount(4); // reset limit
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider cursor-pointer border transform transition-all active:scale-95 duration-150 ${
                (cat === 'ALL' && selectedCategory === 'ALL') || (selectedCategory === cat)
                  ? 'bg-primary text-white border-primary shadow-md shadow-primary/25 scale-[1.03]'
                  : 'bg-white text-on-surface-variant border-outline-variant/30 hover:border-primary/50'
              }`}
            >
              {cat === 'ALL' ? 'All Books' : cat.charAt(0) + cat.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {/* Dynamic Search & Sort Control bar */}
        <div className="flex items-center gap-3">
          
          {/* Internal search filter */}
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="도서명, 저자, 태그 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-surface-container border border-outline-variant/50 rounded-full text-xs focus:outline-none focus:border-primary transition-all text-on-surface"
            />
          </div>

          {/* Simple Sorting button matches screenshot metadata */}
          <button
            id="toggle-sort-order"
            onClick={() => setSortOrder(prev => prev === 'recent' ? 'oldest' : 'recent')}
            className="px-4 py-2 bg-white hover:bg-surface-container-low border border-outline-variant/30 rounded-full text-xs font-semibold text-on-surface-variant flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-primary" />
            <span>{sortOrder === 'recent' ? 'Sorted by Recent' : 'Sorted by Oldest'}</span>
          </button>
        </div>

      </div>

      {/* Book Grid */}
      {visibleBooks.length === 0 ? (
        <div id="no-books-found" className="text-center py-20 flex flex-col items-center justify-center">
          <BookOpen className="w-16 h-16 text-outline-variant mb-4 animate-bounce-slow" />
          <h3 className="text-xl font-bold text-on-surface-variant">검색된 성격의 도서 기록이 없습니다.</h3>
          <p className="text-xs text-on-surface-variant mt-1">다른 키워드나 필터를 적용해보세요.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {visibleBooks.map((book) => (
            <div 
              key={book.id} 
              className="bg-white rounded-2xl overflow-hidden border border-outline-variant/20 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group flex flex-col sm:flex-row h-full min-h-[280px]"
            >
              
              {/* Left Side: Styled Book Cover Representation */}
              <div className="w-full sm:w-1/3 min-h-[220px] sm:min-h-full bg-surface-container relative overflow-hidden flex items-center justify-center">
                <img 
                  alt={book.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={book.coverUrl}
                  loading="lazy"
                  onError={(e) => {
                    // fall back elegantly to beautifully structured HTML cover if blocked
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                
                {/* Fallback Beautiful spine design inside cover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary-container/20 to-secondary/30 flex flex-col justify-between p-4 sm:p-5 select-none text-left">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20">
                    <BookOpen className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-white/50 tracking-widest uppercase block mb-1">HIGH SCHOOL ARCHIVE</span>
                    <h4 className="text-white text-xs font-extrabold max-h-16 overflow-hidden line-clamp-2 text-glow">{book.title}</h4>
                    <p className="text-white/80 text-[10px] mt-1">{book.author}</p>
                  </div>
                </div>

                {/* Overlaid Pill tag (category match) */}
                <span className={`absolute top-4 left-4 z-20 px-3 py-1 text-[10px] font-black tracking-widest rounded uppercase ${getCategoryColor(book.category)}`}>
                  {book.category}
                </span>
                
              </div>

              {/* Right Side: Quote, Dates, Bio details */}
              <div className="w-full sm:w-2/3 p-6 sm:p-8 flex flex-col justify-between text-left">
                
                <div>
                  {/* Period */}
                  <div className="text-[11px] font-medium text-primary mb-2 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">calendar_month</span>
                    <span>{book.dateStart} - {book.dateEnd}</span>
                  </div>

                  {/* Title & Author */}
                  <h3 className="text-lg font-black text-on-surface leading-snug group-hover:text-primary transition-colors duration-200">
                    {book.title}
                  </h3>
                  <p className="text-on-surface-variant text-xs mt-1 font-medium">{book.author}</p>

                  {/* Vertical bar highlight Quote */}
                  <div className="my-5 pl-4 border-l-4 border-primary bg-primary/5 py-2.5 rounded-r-lg">
                    <p className="text-on-surface-variant font-medium italic text-xs leading-relaxed">
                      {book.quote}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {book.tags.map(tag => (
                    <span 
                      key={tag}
                      className="px-2.5 py-1 bg-surface-container-low hover:bg-primary-fixed-dim/20 text-on-surface-variant hover:text-primary rounded text-[11px] font-medium transition-colors border border-outline-variant/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

      {/* Load More Trigger Button with arrow down icon */}
      {hasMore && (
        <div className="flex justify-center mt-12">
          <button
            id="load-more-btn"
            onClick={() => setVisibleCount(prev => prev + 3)}
            className="px-8 py-4 bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold text-xs tracking-wider rounded-full flex items-center gap-2 border border-outline-variant/30 hover:border-primary/40 active:scale-95 cursor-pointer transform hover:scale-[1.01] transition-all"
          >
            <span>Load More Records</span>
            <ArrowDown className="w-4 h-4 text-primary animate-bounce" />
          </button>
        </div>
      )}

    </div>
  );
}

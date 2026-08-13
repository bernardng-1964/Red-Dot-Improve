import React, { useState } from 'react';
import { UserMode } from '../types';
import { Star, Building2, UserCheck, Quote, Award, CheckCircle2, ThumbsUp } from 'lucide-react';

interface CustomerReviewsProps {
  mode: UserMode;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  companyOrLocation: string;
  category: 'B2B' | 'B2C';
  rating: number;
  quote: string;
  favoriteBean: string;
  verifiedBuyer: boolean;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Marcus Tan',
    role: 'Founder & Head Barista',
    companyOrLocation: 'Symmetry Artisanal Cafe, Tanjong Pagar',
    category: 'B2B',
    rating: 5,
    quote: 'Switching to Red Dot Roastworks House Blend was a game-changer for our cafe. The consistency across every 20kg batch is unmatched, and our customers frequently ask where we source our coffee beans!',
    favoriteBean: 'Red Dot House Blend (Colombia & Ethiopia)',
    verifiedBuyer: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'rev-2',
    name: 'Cheryl Goh',
    role: 'Home Brewing Enthusiast',
    companyOrLocation: 'East Coast Park, Singapore',
    category: 'B2C',
    rating: 5,
    quote: 'The Ethiopia Aricha natural process bean is mind-blowing! You get wild floral jasmine aromatics right after grinding. Delivered to my doorstep within 24 hours of roasting in Kallang.',
    favoriteBean: 'Ethiopia Yirgacheffe Aricha',
    verifiedBuyer: true,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'rev-3',
    name: 'Kenneth Lim',
    role: 'Operations Director',
    companyOrLocation: 'Nanyang Heritage Bistro Group',
    category: 'B2B',
    rating: 5,
    quote: 'We lease two La Marzocco Linea PB machines from Red Dot Roastworks with their free monthly bean credits. Their SFA water filtration maintenance and 30-day PayNow credit terms keep our operation running smoothly.',
    favoriteBean: 'Modern Nanyang Heritage Roast',
    verifiedBuyer: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'rev-4',
    name: 'Sarah & David Wong',
    role: 'Custom Gift Set Buyers',
    companyOrLocation: 'Katong, Singapore',
    category: 'B2C',
    rating: 5,
    quote: 'Built a custom gift box with the Katong shophouse canvas tote for my father’s 60th birthday. The custom handwritten card and freshly roasted beans made it the most thoughtful present!',
    favoriteBean: 'Colombia Pink Bourbon',
    verifiedBuyer: true,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
  },
];

export const CustomerReviews: React.FC<CustomerReviewsProps> = ({ mode }) => {
  const [filterCategory, setFilterCategory] = useState<'ALL' | 'B2B' | 'B2C'>('ALL');

  const filteredReviews = TESTIMONIALS.filter((t) => {
    if (filterCategory === 'ALL') return true;
    return t.category === filterCategory;
  });

  return (
    <section id="customer-stories" className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2] border-t border-[#E8DFC8]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#F2EBDC] border border-[#E2D5C3] text-[#A64B29] text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-[#C85A32]" />
            <span>Verified Customer Stories & Cafe Partner Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A1E1B]">
            Trusted Across Singapore.{' '}
            <span className="italic text-[#C85A32]">Loved by Baristas.</span>
          </h2>
          <p className="text-base text-[#5C4D49] leading-relaxed">
            Powering 120+ specialty cafes, corporate offices, and thousands of Singapore home brewing lovers every single morning.
          </p>
        </div>

        {/* Cafe Partner Logos & Impact Numbers */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E8DFC8] shadow-md grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <div className="font-serif text-3xl font-bold text-[#C85A32]">120+</div>
            <div className="text-xs font-bold text-[#2A1E1B]">SG Cafe Partners</div>
            <div className="text-[11px] text-[#8C7A75]">B2B Wholesale</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-3xl font-bold text-[#C85A32]">15,000+ kg</div>
            <div className="text-xs font-bold text-[#2A1E1B]">Freshly Roasted / Month</div>
            <div className="text-[11px] text-[#8C7A75]">Loring S35 Kestrel</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-3xl font-bold text-[#C85A32]">4.9 / 5.0</div>
            <div className="text-xs font-bold text-[#2A1E1B]">Average Rating</div>
            <div className="text-[11px] text-[#8C7A75]">500+ Verified Reviews</div>
          </div>
          <div className="space-y-1">
            <div className="font-serif text-3xl font-bold text-[#C85A32]">99.4%</div>
            <div className="text-xs font-bold text-[#2A1E1B]">On-Time Cold Chain</div>
            <div className="text-[11px] text-[#8C7A75]">Islandwide Dispatch</div>
          </div>
        </div>

        {/* Review Category Filter Selector */}
        <div className="flex justify-center">
          <div className="inline-flex p-1 rounded-xl bg-[#F2EBDC] border border-[#E2D5C3] text-xs font-bold">
            <button
              onClick={() => setFilterCategory('ALL')}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                filterCategory === 'ALL'
                  ? 'bg-[#C85A32] text-white shadow'
                  : 'text-[#5C4D49] hover:text-[#2A1E1B]'
              }`}
            >
              All Testimonials
            </button>
            <button
              onClick={() => setFilterCategory('B2B')}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 ${
                filterCategory === 'B2B'
                  ? 'bg-[#C85A32] text-white shadow'
                  : 'text-[#5C4D49] hover:text-[#2A1E1B]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Cafe & Wholesale (B2B)</span>
            </button>
            <button
              onClick={() => setFilterCategory('B2C')}
              className={`px-4 py-2 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 ${
                filterCategory === 'B2C'
                  ? 'bg-[#C85A32] text-white shadow'
                  : 'text-[#5C4D49] hover:text-[#2A1E1B]'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Home Enthusiasts (B2C)</span>
            </button>
          </div>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-6 border border-[#E8DFC8] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {/* Star Rating */}
                  <div className="flex items-center space-x-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="inline-flex items-center space-x-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified {rev.category} Buyer</span>
                  </span>
                </div>

                <Quote className="w-8 h-8 text-[#E2D5C3]" />
                <p className="text-xs sm:text-sm text-[#3B2A26] italic leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#FAF2E6] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-[#E8DFC8]"
                  />
                  <div>
                    <div className="font-serif text-sm font-bold text-[#2A1E1B]">{rev.name}</div>
                    <div className="text-[11px] text-[#6E5C57]">{rev.role}</div>
                    <div className="text-[10px] text-[#8C7A75] font-semibold">{rev.companyOrLocation}</div>
                  </div>
                </div>

                <div className="text-right text-[10px] text-[#8C7A75]">
                  <span className="font-bold text-[#C85A32]">Favorite Roast:</span>
                  <div className="font-semibold text-[#2A1E1B] max-w-[140px] truncate">{rev.favoriteBean}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

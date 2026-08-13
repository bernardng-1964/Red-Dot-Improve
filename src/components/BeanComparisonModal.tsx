import React from 'react';
import { CoffeeBean, CartItem, UserMode } from '../types';
import { X, Award, Check, ShoppingBag, Plus, Sparkles } from 'lucide-react';

interface BeanComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedBeans: CoffeeBean[];
  onRemoveBean: (id: string) => void;
  addToCart: (item: CartItem) => void;
  mode: UserMode;
}

export const BeanComparisonModal: React.FC<BeanComparisonModalProps> = ({
  isOpen,
  onClose,
  comparedBeans,
  onRemoveBean,
  addToCart,
  mode,
}) => {
  if (!isOpen || comparedBeans.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] rounded-2xl max-w-5xl w-full border border-[#E8DFC8] shadow-2xl overflow-hidden relative my-8 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#2A1E1B] text-white p-5 flex items-center justify-between border-b border-[#3D2C28] shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#C85A32] flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold">Side-by-Side Specialty Bean Comparison</h3>
              <p className="text-xs text-[#F5C28B]">Comparing {comparedBeans.length} selected coffee roasts</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#CBB9A3] hover:text-white rounded-lg hover:bg-[#3D2C28] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr>
                  <th className="p-3 w-1/4 bg-[#F2EBDC] text-[#2A1E1B] font-serif font-bold text-sm rounded-tl-xl border-b border-[#E2D5C3]">
                    Feature / Spec
                  </th>
                  {comparedBeans.map((bean) => (
                    <th key={bean.id} className="p-3 w-1/4 bg-white border-b border-[#E8DFC8] align-top">
                      <div className="relative space-y-2">
                        <button
                          onClick={() => onRemoveBean(bean.id)}
                          className="absolute -top-1 -right-1 p-1 bg-[#2A1E1B] text-white rounded-full hover:bg-[#C85A32] transition-colors"
                          title="Remove from comparison"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                        <img
                          src={bean.image}
                          alt={bean.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-28 object-cover rounded-lg border border-[#E8DFC8]"
                        />
                        <div className="text-[10px] text-[#C85A32] font-bold uppercase">{bean.origin}</div>
                        <h4 className="font-serif text-sm font-bold text-[#2A1E1B] leading-snug">{bean.name}</h4>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF2E6] text-xs">
                {/* Cupping Score */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Q Cupping Score</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white font-bold text-[#C85A32]">
                      <div className="inline-flex items-center space-x-1 bg-[#FAF2E6] px-2 py-1 rounded border border-[#EADCC8]">
                        <Award className="w-3.5 h-3.5" />
                        <span>{bean.cuppingScore} / 100</span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Roast Level */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Roast Profile</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white text-[#2A1E1B] font-semibold">
                      {bean.roastLevel}
                    </td>
                  ))}
                </tr>

                {/* Processing Method */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Processing Method</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white text-[#5C4D49]">
                      {bean.processingMethod}
                    </td>
                  ))}
                </tr>

                {/* Region & Elevation */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Region & Altitude</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white text-[#5C4D49]">
                      <div className="font-semibold text-[#2A1E1B]">{bean.region}</div>
                      <div className="text-[11px] text-[#8C7A75]">{bean.altitude}</div>
                    </td>
                  ))}
                </tr>

                {/* Flavor Profile Ratings */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Flavor Profile Matrix</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white">
                      <div className="space-y-1 text-[11px]">
                        <div className="flex justify-between">
                          <span className="text-[#6E5C57]">Acidity:</span>
                          <span className="font-bold text-[#C85A32]">{bean.flavorProfile.acidity}/5</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6E5C57]">Body:</span>
                          <span className="font-bold text-[#C85A32]">{bean.flavorProfile.body}/5</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6E5C57]">Sweetness:</span>
                          <span className="font-bold text-[#C85A32]">{bean.flavorProfile.sweetness}/5</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6E5C57]">Bitterness:</span>
                          <span className="font-bold text-[#C85A32]">{bean.flavorProfile.bitterness}/5</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#6E5C57]">Aroma:</span>
                          <span className="font-bold text-[#C85A32]">{bean.flavorProfile.aroma}/5</span>
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Flavor Notes */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Tasting Notes</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white">
                      <div className="flex flex-wrap gap-1">
                        {bean.flavorNotes.map((note) => (
                          <span
                            key={note}
                            className="text-[10px] font-semibold bg-[#FAF2E6] text-[#60382B] px-2 py-0.5 rounded border border-[#EADCC8]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Recommended Brew */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Recommended Brewing</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white text-[#5C4D49]">
                      {bean.recommendedBrew.join(', ')}
                    </td>
                  ))}
                </tr>

                {/* Retail Price */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Retail 250g Bag Price</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white font-serif font-bold text-base text-[#2A1E1B]">
                      ${bean.price250g.toFixed(2)}
                    </td>
                  ))}
                </tr>

                {/* Wholesale Price */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Wholesale 1kg / 20kg+ Rate</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white">
                      <div className="font-serif font-bold text-sm text-[#C85A32]">
                        ${bean.price1kg.toFixed(2)} / kg
                      </div>
                      <div className="text-[10px] text-[#8C7A75]">Bulk 20kg+: ${bean.price20kg.toFixed(2)}/kg</div>
                    </td>
                  ))}
                </tr>

                {/* Purchase Action Row */}
                <tr>
                  <td className="p-3 font-bold text-[#2A1E1B] bg-[#FAF7F2]">Order Direct</td>
                  {comparedBeans.map((bean) => (
                    <td key={bean.id} className="p-3 bg-white">
                      <button
                        onClick={() => {
                          addToCart({
                            id: `comparison-${bean.id}`,
                            title: `${bean.name} (${mode === 'B2B' ? '1kg Bag' : '250g Bag'})`,
                            subtitle: `${bean.roastLevel} - ${bean.processingMethod}`,
                            unitPrice: mode === 'B2B' ? bean.price1kg : bean.price250g,
                            quantity: 1,
                            unitLabel: mode === 'B2B' ? '1kg Bag' : '250g Bag',
                            type: 'BEAN',
                            mode: mode,
                            image: bean.image,
                          });
                        }}
                        className="w-full py-2 bg-[#C85A32] hover:bg-[#B04B26] text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1 shadow"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>
                          + Add {mode === 'B2B' ? `$${bean.price1kg}` : `$${bean.price250g}`}
                        </span>
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

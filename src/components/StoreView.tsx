import React, { useState } from 'react';
import { UserProfile, StoreItem } from '../types';
import { MOCK_STORE_ITEMS } from '../data/mockData';
import { ShoppingBag, Coins, Crown, Sparkles, Check } from 'lucide-react';

interface StoreViewProps {
  user: UserProfile;
}

export const StoreView: React.FC<StoreViewProps> = ({ user }) => {
  const [items, setItems] = useState<StoreItem[]>(MOCK_STORE_ITEMS);
  const [purchasedIds, setPurchasedIds] = useState<string[]>([]);

  const handleBuy = (item: StoreItem) => {
    setPurchasedIds([...purchasedIds, item.id]);
  };

  return (
    <div className="space-y-6 font-mono">
      
      {/* Banner */}
      <div className="rounded-xl bg-[#0F1116] border border-white/10 p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded bg-[#FFD700]/10 text-[#FFD700] text-[10px] font-bold border border-[#FFD700]/20">
            FACEIT STORE & PREMIUM PASS
          </span>
          <h2 className="text-2xl font-black text-white tracking-tight mt-1">
            PREMIUM SUBSCRIPTIONS & COSMETICS
          </h2>
          <p className="text-xs text-white/50 mt-0.5">Priority matchmaking queue, custom nickname colors, and unlimited demo storage.</p>
        </div>

        <div className="px-5 py-2.5 rounded bg-black/50 border border-[#FFD700]/30 text-[#FFD700] font-bold text-xs flex items-center gap-2">
          <Coins className="w-4 h-4 text-[#FFD700]" />
          <span>YOUR BALANCE: {user.coins.toLocaleString()} COINS</span>
        </div>
      </div>

      {/* Store Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => {
          const isPurchased = purchasedIds.includes(item.id);

          return (
            <div
              key={item.id}
              className={`p-6 rounded-xl border flex flex-col justify-between space-y-4 transition-all ${
                item.popular ? 'bg-[#0F1116] border-[#FFD700]/50 shadow-2xl' : 'bg-[#0F1116]/60 border-white/10'
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-4xl">{item.imageUrl}</span>
                  {item.popular && (
                    <span className="px-2 py-0.5 rounded bg-[#FFD700] text-black font-black text-[9px]">
                      MOST POPULAR
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-sm text-white">{item.name}</h3>
                <p className="text-xs text-white/50 mt-1 leading-relaxed">{item.description}</p>
              </div>

              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="text-lg font-black text-[#FFD700]">
                  {item.priceUSD ? `$${item.priceUSD}` : `${item.priceCoins?.toLocaleString()} Coins`}
                </div>

                <button
                  onClick={() => handleBuy(item)}
                  disabled={isPurchased}
                  className={`w-full py-2.5 rounded font-black text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    isPurchased ? 'bg-white/10 text-white/40' : 'bg-[#FF6321] hover:bg-[#ff7b44] text-black shadow-lg'
                  }`}
                >
                  {isPurchased ? 'PURCHASED' : 'BUY NOW'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

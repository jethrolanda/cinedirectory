import React from 'react';
import { Play, ExternalLink } from 'lucide-react';
interface StreamingLinksProps {
  title: string;
}
export function StreamingLinks({
  title
}: StreamingLinksProps) {
  // Mock affiliate data
  const providers = [{
    name: 'Netflix',
    price: 'Subscription',
    url: '#'
  }, {
    name: 'Amazon Prime',
    price: 'Rent from $3.99',
    url: '#'
  }, {
    name: 'Apple TV',
    price: 'Rent from $4.99',
    url: '#'
  }];
  return <div className="bg-[#1a1a1a] rounded-xl p-6 border border-[#333]">
      <h3 className="text-lg font-serif font-bold text-white mb-4 flex items-center gap-2">
        <Play className="w-5 h-5 text-[#d4af37] fill-current" />
        Watch Now
      </h3>
      <div className="space-y-3">
        {providers.map(provider => <a key={provider.name} href={provider.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 rounded-lg bg-[#222] hover:bg-[#2a2a2a] transition-colors group" data-affiliate-link="true">
            <span className="font-medium text-gray-200">{provider.name}</span>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">{provider.price}</span>
              <ExternalLink className="w-4 h-4 text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>)}
      </div>
      <p className="text-xs text-gray-600 mt-4 text-center">
        * We may earn a commission from these links.
      </p>
    </div>;
}
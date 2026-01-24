
import React, { useState, useEffect } from 'react';
import { BrainCircuit, Play, ThumbsUp, Sparkles, RefreshCw, User, Film } from 'lucide-react';
import { CONTENT_LIBRARY, MOCK_USER_PROFILES } from '../constants';
import { ContentItem, UserProfile } from '../types';

const RecommendationView: React.FC = () => {
  const [selectedUserId, setSelectedUserId] = useState<string>(MOCK_USER_PROFILES[0].id);
  const [recommendations, setRecommendations] = useState<ContentItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const currentUser = MOCK_USER_PROFILES.find(u => u.id === selectedUserId) || MOCK_USER_PROFILES[0];

  // Helper to calculate score
  const calculateRecommendations = (user: UserProfile) => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const watchedIds = new Set(user.history);
      
      const scoredContent = CONTENT_LIBRARY
        .filter(item => !watchedIds.has(item.id)) // Filter out already watched
        .map(item => {
          let score = 0;
          let reasons: string[] = [];

          // 1. Genre Match (+30)
          if (user.preferredGenres.includes(item.genre)) {
            score += 30;
            reasons.push(`선호 장르: ${item.genre}`);
          }

          // 2. Tag Similarity with History (+10 per tag overlap)
          const historyItems = CONTENT_LIBRARY.filter(libItem => user.history.includes(libItem.id));
          const allWatchedTags = historyItems.flatMap(h => h.tags);
          
          const matchingTags = item.tags.filter(tag => allWatchedTags.includes(tag));
          if (matchingTags.length > 0) {
            const tagScore = matchingTags.length * 15;
            score += tagScore;
            reasons.push(`태그 일치: ${matchingTags.slice(0, 2).join(', ')}`);
          }

          // 3. Random Noise for Discovery (+/- 5)
          score += Math.floor(Math.random() * 10) - 5;

          return { ...item, matchScore: Math.min(score, 99), reason: reasons[0] || '지금 뜨는 콘텐츠' };
        })
        .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

      setRecommendations(scoredContent.slice(0, 4)); // Top 4
      setIsProcessing(false);
    }, 600); // Fake processing delay
  };

  useEffect(() => {
    calculateRecommendations(currentUser);
  }, [selectedUserId]);

  const handleWatch = (itemId: string) => {
    // Mock updating history locally for the demo
    const userIndex = MOCK_USER_PROFILES.findIndex(u => u.id === selectedUserId);
    if (userIndex !== -1) {
        MOCK_USER_PROFILES[userIndex].history.push(itemId);
        // Trigger re-calc
        calculateRecommendations(MOCK_USER_PROFILES[userIndex]);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <div>
        <div className="flex items-center gap-3 mb-2">
            <BrainCircuit className="text-pink-500" size={32} />
            <h2 className="text-3xl font-bold text-white">콘텐츠 시뮬레이션</h2>
        </div>
        <p className="text-gray-400 max-w-3xl">
          넷플릭스의 핵심 자산인 <strong>"Cinematch" 알고리즘</strong>이 어떻게 사용자 행동(History)과 취향(Genre)을 기반으로 추천을 생성하는지 시뮬레이션합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: User Control Profile */}
        <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <User size={18} /> 사용자 프로필 선택
                </h3>
                <div className="space-y-3">
                    {MOCK_USER_PROFILES.map(user => (
                        <button 
                            key={user.id}
                            onClick={() => setSelectedUserId(user.id)}
                            className={`w-full flex items-center p-3 rounded-lg border transition-all ${
                                selectedUserId === user.id 
                                ? 'bg-gray-800 border-pink-500 ring-1 ring-pink-500/50' 
                                : 'bg-black/30 border-gray-700 hover:bg-gray-800'
                            }`}
                        >
                            <span className="text-2xl mr-3">{user.avatar}</span>
                            <div className="text-left">
                                <div className={`font-bold text-sm ${selectedUserId === user.id ? 'text-white' : 'text-gray-400'}`}>{user.name}</div>
                                <div className="text-xs text-gray-500">{user.preferredGenres.join(' • ')}</div>
                            </div>
                            {selectedUserId === user.id && <div className="ml-auto w-2 h-2 bg-pink-500 rounded-full animate-pulse"></div>}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800">
                 <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <Film size={18} /> 시청 기록 (최근)
                </h3>
                <div className="space-y-2">
                    {currentUser.history.slice().reverse().map((historyId, idx) => {
                        const item = CONTENT_LIBRARY.find(c => c.id === historyId);
                        if (!item) return null;
                        return (
                            <div key={`${historyId}-${idx}`} className="flex items-center gap-3 p-2 bg-black/20 rounded border border-gray-800/50">
                                <div className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center text-xs">{item.imageUrl}</div>
                                <div className="flex-1">
                                    <div className="text-sm text-gray-300">{item.title}</div>
                                    <div className="text-[10px] text-gray-600">{item.genre}</div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>

        {/* Right: Algorithm Output */}
        <div className="lg:col-span-8">
            <div className="bg-[#1f1f1f] border border-gray-800 rounded-xl p-6 min-h-[600px] flex flex-col">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Sparkles className="text-yellow-400" size={20} />
                        {currentUser.name.split(' ')[0]}님을 위한 추천
                    </h3>
                    {isProcessing && (
                        <div className="flex items-center gap-2 text-xs text-pink-400">
                            <RefreshCw size={12} className="animate-spin" /> 계산 중...
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recommendations.map((item) => (
                        <div key={item.id} className="bg-black/40 border border-gray-700 rounded-lg p-4 group hover:border-pink-600 transition-colors relative overflow-hidden">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    <div className="text-3xl">{item.imageUrl}</div>
                                    <div>
                                        <h4 className="font-bold text-white text-lg">{item.title}</h4>
                                        <span className="text-xs text-gray-400 border border-gray-700 px-1.5 py-0.5 rounded">{item.genre}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`text-xl font-black ${
                                        (item.matchScore || 0) > 80 ? 'text-green-500' : 'text-yellow-500'
                                    }`}>{item.matchScore}%</span>
                                    <span className="block text-[10px] text-gray-500 uppercase">일치율</span>
                                </div>
                            </div>
                            
                            <div className="mb-4">
                                <div className="flex flex-wrap gap-1 mb-2">
                                    {item.tags.map(tag => (
                                        <span key={tag} className="text-[10px] text-gray-500 bg-gray-900 px-2 py-1 rounded-full">#{tag}</span>
                                    ))}
                                </div>
                                <p className="text-xs text-pink-300 flex items-center gap-1.5 bg-pink-900/10 p-2 rounded">
                                    <ThumbsUp size={10} /> 
                                    추천 사유: {item.reason}
                                </p>
                            </div>

                            <button 
                                onClick={() => handleWatch(item.id)}
                                className="w-full bg-white text-black font-bold py-2 rounded flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
                            >
                                <Play size={16} fill="black" /> 지금 시청하기
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-auto pt-6 border-t border-gray-800">
                    <h4 className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-widest">알고리즘 로직 분석</h4>
                    <div className="grid grid-cols-3 gap-4 text-xs text-gray-500">
                        <div className="bg-black/30 p-3 rounded">
                            <span className="block text-white font-bold mb-1">+30 점</span>
                            사용자 선호 장르와 일치하는 경우.
                        </div>
                        <div className="bg-black/30 p-3 rounded">
                            <span className="block text-white font-bold mb-1">+15 점 (개당)</span>
                            최근 시청한 기록의 태그와 일치하는 경우.
                        </div>
                        <div className="bg-black/30 p-3 rounded">
                            <span className="block text-white font-bold mb-1">필터링</span>
                            이미 시청한 콘텐츠는 자동으로 제외됨.
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationView;

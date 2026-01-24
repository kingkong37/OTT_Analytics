
import React, { useState } from 'react';
import { Copy, Check, FileCode, FileJson, Coffee, Terminal, Folder, ChevronRight, ChevronDown, FileText, Database, Sparkles } from 'lucide-react';

// --- MOCK FILE CONTENTS ---

const ANALYSIS_SCRIPT_CODE = `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

# Configuration
plt.style.use('dark_background')
pd.set_option('display.max_columns', None)

class NetflixStrategyAnalyzer:
    def __init__(self, data_path):
        self.df = pd.read_csv(data_path)
        print(">>> Data Loaded. Shape:", self.df.shape)

    def preprocess(self):
        """ Data Cleaning & Feature Engineering """
        # Convert duration to minutes
        self.df['duration_min'] = self.df['duration'].apply(self._parse_duration)
        # Calculate Recency (Days since last watch)
        self.df['last_active'] = pd.to_datetime(self.df['last_active_date'])
        self.df['recency'] = (pd.Timestamp.now() - self.df['last_active']).dt.days
        print(">>> Preprocessing Complete.")
        
    def _parse_duration(self, val):
        if 'min' in str(val):
            return int(val.split(' ')[0])
        return 0

    def analyze_rfm(self):
        """ RFM Segmentation Logic """
        print(">>> Running RFM Analysis...")
        # R: Recency, F: Frequency, M: Monetary (LTV proxy)
        rfm = self.df.groupby('user_id').agg({
            'recency': 'min',
            'session_id': 'count',
            'subscription_value': 'sum'
        }).rename(columns={'session_id': 'frequency', 'subscription_value': 'monetary'})
        
        # Scoring Quantiles
        rfm['R_Score'] = pd.qcut(rfm['recency'], 4, labels=[4, 3, 2, 1]) # Lower recency is better
        rfm['F_Score'] = pd.qcut(rfm['frequency'], 4, labels=[1, 2, 3, 4])
        
        # Segment Logic
        def segment(row):
            if row['R_Score'] >= 4 and row['F_Score'] >= 4:
                return 'Champions'
            elif row['R_Score'] <= 2 and row['F_Score'] <= 2:
                return 'Hibernating'
            elif row['R_Score'] <= 2 and row['F_Score'] >= 3:
                return 'At Risk'
            else:
                return 'Potential Loyalist'
                
        rfm['Segment'] = rfm.apply(segment, axis=1)
        return rfm

    def train_churn_model(self):
        """ Train Random Forest for Churn Prediction """
        print(">>> Training Churn Prediction Model...")
        features = ['recency', 'frequency', 'avg_watch_time', 'genre_diversity_score']
        X = self.df[features]
        y = self.df['is_churned']
        
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        model = RandomForestClassifier(n_estimators=100)
        model.fit(X_train, y_train)
        
        print(f"Model Accuracy: {model.score(X_test, y_test):.2f}")
        print("Feature Importance:", dict(zip(features, model.feature_importances_)))
        
        return model

if __name__ == "__main__":
    # Initialize Analyzer
    analyzer = NetflixStrategyAnalyzer('data/netflix_user_behavior_2025.csv')
    analyzer.preprocess()
    
    # 1. Run RFM Analysis
    rfm_segments = analyzer.analyze_rfm()
    print("\\n[Segment Distribution]")
    print(rfm_segments['Segment'].value_counts())
    
    # 2. Run Churn Prediction
    churn_model = analyzer.train_churn_model()
    
    # 3. Visualize
    sns.scatterplot(data=rfm_segments, x='recency', y='frequency', hue='Segment')
    plt.title('RFM User Segments')
    plt.show()
`;

const APP_TSX_CODE = `import React, { useState } from 'react';
import { TrendingUp, DollarSign, Timer, AlertOctagon } from 'lucide-react';
import Sidebar from './components/Sidebar';
import { AnalysisPhase } from './types';
import ExecutiveView from './views/ExecutiveView';
import StrategyView from './views/StrategyView';
import CompetitorView from './views/CompetitorView';
import PythonCodeView from './views/PythonCodeView';
import DataSourcesView from './views/DataSourcesView';
// ... other imports ...

const App: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState<AnalysisPhase>(AnalysisPhase.EXECUTIVE);

  const renderContent = () => {
    switch (currentPhase) {
      case AnalysisPhase.EXECUTIVE:
        return <ExecutiveView />;
      case AnalysisPhase.MARKET:
        // Market Analysis Layout
        return (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-3xl font-bold text-white">시장 분석: 성장 효율성</h2>
             <MarketChart />
             {/* ... */}
          </div>
        );
      case AnalysisPhase.STRATEGY:
        return <StrategyView />;
      case AnalysisPhase.COMPETITOR:
        return <CompetitorView />;
      case AnalysisPhase.PYTHON_EXPORT:
        return <PythonCodeView />;
      case AnalysisPhase.DATA_SOURCES:
        return <DataSourcesView />;
      default:
        return <div className="text-white">Select a menu item</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#141414] text-white font-sans">
      <Sidebar currentPhase={currentPhase} onPhaseChange={setCurrentPhase} />
      <main className="ml-64 flex-1 p-8 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;`;

const SIDEBAR_TSX_CODE = `import React from 'react';
import { LayoutDashboard, BarChart3, Film, Users, Zap, Activity, Terminal, Database, Swords, Sparkles } from 'lucide-react';
import { AnalysisPhase } from '../types';

interface SidebarProps {
  currentPhase: AnalysisPhase;
  onPhaseChange: (phase: AnalysisPhase) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPhase, onPhaseChange }) => {
  const menuItems = [
    { id: AnalysisPhase.EXECUTIVE, label: '핵심 인사이트', icon: LayoutDashboard },
    { id: AnalysisPhase.MARKET, label: '시장 분석', icon: BarChart3 },
    // ... other menu items
    { id: AnalysisPhase.PYTHON_EXPORT, label: '개발자 센터 (Code)', icon: Terminal },
  ];

  return (
    <div className="w-64 bg-black border-r border-gray-800 flex flex-col h-screen fixed left-0 top-0 z-10">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-red-600 text-3xl font-bold tracking-tighter leading-none">NETFLIX</h1>
          <div className="flex items-center gap-1.5 px-2 py-1 bg-blue-900/20 rounded border border-blue-500/30">
             <Sparkles size={12} className="text-blue-400" />
             <span className="text-[9px] font-bold text-blue-400 tracking-widest">AI STUDIO</span>
          </div>
        </div>
        <p className="text-gray-500 text-xs uppercase tracking-widest">전략 분석 보고서</p>
      </div>
      {/* Navigation */}
    </div>
  );
};

export default Sidebar;`;

const COMPETITOR_VIEW_CODE = `import React, { useState } from 'react';
import { Swords, Trophy, DollarSign } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { COMPETITOR_SHARE_DATA, OPERATING_MARGIN_DATA, COMPETITOR_TRENDS } from '../constants';

const CompetitorView: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState('subscribers');
  
  // ... state and logic ...

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <div>
        <div className="flex items-center gap-3 mb-2">
            <Swords className="text-red-500" size={32} />
            <h2 className="text-3xl font-bold text-white">경쟁사 심층 분석</h2>
        </div>
      </div>
      
      {/* Interactive Charts */}
      <div className="bg-[#1f1f1f] p-6 rounded-xl border border-gray-800">
         <div className="h-[350px]">
             <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={COMPETITOR_TRENDS[activeMetric]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="Netflix" stroke="#E50914" strokeWidth={3} />
                    <Line type="monotone" dataKey="DisneyPlus" stroke="#3b82f6" />
                 </LineChart>
             </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
};

export default CompetitorView;`;

const TYPES_CODE = `export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
  label?: string;
}

export interface ScatterDataPoint {
  id: string;
  recency: number;   // Days since last active
  frequency: number; // Avg visits per week
  monetary: number;  // CLV/LTV
  segment: 'Champions' | 'Potential Loyalist' | 'At Risk' | 'Hibernating';
}

export enum AnalysisPhase {
  EXECUTIVE = 'executive',
  MARKET = 'market',
  CONTENT = 'content',
  BEHAVIOR = 'behavior',
  CHURN = 'churn',
  STRATEGY = 'strategy',
  COMPETITOR = 'competitor',
  PYTHON_EXPORT = 'python_export',
  DATA_SOURCES = 'data_sources'
}`;

const CONSTANTS_CODE = `import { ChartDataPoint } from './types';

// Market Growth Data
export const MARKET_GROWTH_DATA: ChartDataPoint[] = [
  { name: '2015', value: 100, value2: 100 },
  { name: '2017', value: 130, value2: 110 },
  // ...
];

export const COMPETITOR_TRENDS = {
  subscribers: [
    { year: '2019', Netflix: 167, DisneyPlus: 26.5, PrimeVideo: 150, Hulu: 30 },
    { year: '2020', Netflix: 203, DisneyPlus: 73.7, PrimeVideo: 175, Hulu: 39 },
    // ...
    { year: '2024', Netflix: 282, DisneyPlus: 153.0, PrimeVideo: 215, Hulu: 51 },
  ],
  revenue: [
    { year: '2019', Netflix: 20.1, DisneyPlus: 1.5, PrimeVideo: 12.0 },
    // ...
  ]
};

// RFM Scatter Plot Data
export const RFM_SCATTER_DATA: ScatterDataPoint[] = [
  { id: 'User-A1', recency: 1, frequency: 9.5, monetary: 450, segment: 'Champions' },
  { id: 'User-B1', recency: 4, frequency: 4.5, monetary: 220, segment: 'Potential Loyalist' },
  { id: 'User-D1', recency: 35, frequency: 1.2, monetary: 80, segment: 'Hibernating' },
];`;

const FILES: Record<string, string> = {
    'analysis/script.py': ANALYSIS_SCRIPT_CODE,
    'src/App.tsx': APP_TSX_CODE,
    'src/types.ts': TYPES_CODE,
    'src/constants.ts': CONSTANTS_CODE,
    'src/components/Sidebar.tsx': SIDEBAR_TSX_CODE,
    'src/views/CompetitorView.tsx': COMPETITOR_VIEW_CODE,
};

const FileTreeItem: React.FC<{ 
    name: string; 
    icon: React.ElementType; 
    depth: number; 
    isActive?: boolean;
    onClick?: () => void;
    color?: string;
}> = ({ name, icon: Icon, depth, isActive, onClick, color }) => (
    <div 
        onClick={onClick}
        className={`flex items-center gap-2 py-1.5 px-2 rounded-md cursor-pointer transition-colors ${
            isActive ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
        }`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
    >
        <Icon size={14} className={color || "text-gray-500"} />
        <span className="text-xs font-medium">{name}</span>
    </div>
);

const CodeCenterView: React.FC = () => {
  const [activeFile, setActiveFile] = useState<string>('analysis/script.py');
  const [copied, setCopied] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['src', 'src/components', 'src/views', 'analysis']));

  const handleCopy = () => {
    navigator.clipboard.writeText(FILES[activeFile]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleFolder = (folder: string) => {
    const newSet = new Set(expandedFolders);
    if (newSet.has(folder)) newSet.delete(folder);
    else newSet.add(folder);
    setExpandedFolders(newSet);
  };

  const isExpanded = (folder: string) => expandedFolders.has(folder);

  const getLanguage = (fileName: string) => {
      if (fileName.endsWith('.py')) return 'Python';
      if (fileName.endsWith('.tsx') || fileName.endsWith('.ts')) return 'TypeScript';
      return 'Text';
  };

  return (
    <div className="h-full flex flex-col animate-fade-in">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
             <Terminal className="text-blue-500" />
             Google AI 스튜디오 코드
          </h2>
          <p className="text-gray-400 text-sm">
            전체 프로젝트 소스 코드 및 데이터 분석 파이썬 스크립트를 통합 관리하는 <strong>Google AI 스튜디오</strong> 환경입니다.
          </p>
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-all text-xs ${
            copied 
              ? 'bg-green-600 text-white' 
              : 'bg-white text-black hover:bg-gray-200'
          }`}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? '복사됨' : '파일 복사'}</span>
        </button>
      </div>

      <div className="flex-1 bg-[#0d0d0d] rounded-xl border border-gray-800 overflow-hidden flex shadow-2xl">
        {/* Sidebar (Project Explorer) */}
        <div className="w-64 bg-[#1f1f1f] border-r border-gray-800 flex flex-col select-none">
            <div className="p-3 border-b border-gray-800 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">탐색기</span>
                <span className="text-[10px] text-gray-600">프로젝트: google-ai-netflix</span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2">
                {/* Analysis Folder */}
                <div onClick={() => toggleFolder('analysis')} className="flex items-center gap-1 py-1 px-2 text-gray-400 hover:text-white cursor-pointer text-xs font-bold">
                     {isExpanded('analysis') ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                     <Folder size={14} className="text-yellow-600" />
                     analysis
                </div>
                {isExpanded('analysis') && (
                    <FileTreeItem 
                        name="script.py" 
                        icon={Coffee} 
                        depth={1} 
                        isActive={activeFile === 'analysis/script.py'}
                        onClick={() => setActiveFile('analysis/script.py')}
                        color="text-yellow-400"
                    />
                )}

                {/* Src Folder */}
                <div onClick={() => toggleFolder('src')} className="flex items-center gap-1 py-1 px-2 text-gray-400 hover:text-white cursor-pointer text-xs font-bold mt-1">
                     {isExpanded('src') ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                     <Folder size={14} className="text-blue-600" />
                     src
                </div>
                {isExpanded('src') && (
                    <>
                        <FileTreeItem 
                            name="App.tsx" 
                            icon={FileCode} 
                            depth={1} 
                            isActive={activeFile === 'src/App.tsx'} 
                            onClick={() => setActiveFile('src/App.tsx')}
                            color="text-blue-400"
                        />
                         <FileTreeItem 
                            name="types.ts" 
                            icon={FileText} 
                            depth={1} 
                            isActive={activeFile === 'src/types.ts'} 
                            onClick={() => setActiveFile('src/types.ts')}
                            color="text-blue-400"
                        />
                         <FileTreeItem 
                            name="constants.ts" 
                            icon={FileJson} 
                            depth={1} 
                            isActive={activeFile === 'src/constants.ts'} 
                            onClick={() => setActiveFile('src/constants.ts')}
                            color="text-yellow-500"
                        />

                        {/* Components Subfolder */}
                         <div onClick={() => toggleFolder('src/components')} className="flex items-center gap-1 py-1 px-2 text-gray-500 hover:text-white cursor-pointer text-xs font-medium ml-3">
                            {isExpanded('src/components') ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                            <Folder size={12} className="text-purple-500" />
                            components
                        </div>
                        {isExpanded('src/components') && (
                            <>
                                <FileTreeItem name="Sidebar.tsx" icon={FileCode} depth={2} isActive={activeFile === 'src/components/Sidebar.tsx'} onClick={() => setActiveFile('src/components/Sidebar.tsx')} color="text-blue-400" />
                            </>
                        )}

                        {/* Views Subfolder */}
                        <div onClick={() => toggleFolder('src/views')} className="flex items-center gap-1 py-1 px-2 text-gray-500 hover:text-white cursor-pointer text-xs font-medium ml-3">
                            {isExpanded('src/views') ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                            <Folder size={12} className="text-purple-500" />
                            views
                        </div>
                        {isExpanded('src/views') && (
                            <>
                                <FileTreeItem name="CompetitorView.tsx" icon={FileCode} depth={2} isActive={activeFile === 'src/views/CompetitorView.tsx'} onClick={() => setActiveFile('src/views/CompetitorView.tsx')} color="text-blue-400" />
                                <FileTreeItem name="ExecutiveView.tsx" icon={FileCode} depth={2} isActive={false} color="text-gray-600" />
                                <FileTreeItem name="StrategyView.tsx" icon={FileCode} depth={2} isActive={false} color="text-gray-600" />
                            </>
                        )}
                    </>
                )}
            </div>
            
            <div className="p-4 border-t border-gray-800">
                <div className="flex items-center gap-2 text-xs text-blue-500">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    Google AI 스튜디오와 동기화됨
                </div>
            </div>
        </div>

        {/* Code Editor Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#0d0d0d]">
             {/* Tab Header */}
             <div className="h-9 bg-[#1f1f1f] flex items-center px-4 border-b border-gray-800 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0d0d0d] border-t-2 border-blue-500 text-gray-200 text-xs font-mono rounded-t min-w-[120px] justify-between">
                    <div className="flex items-center gap-2">
                         {activeFile.endsWith('py') ? <Coffee size={12} className="text-yellow-500"/> : <FileCode size={12} className="text-blue-500"/>}
                         {activeFile.split('/').pop()}
                    </div>
                    <button className="hover:text-red-400 text-gray-600 text-[10px]">✕</button>
                </div>
             </div>
             
             {/* Editor Content */}
             <div className="flex-1 overflow-auto p-0 relative custom-scrollbar group">
                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs text-gray-600 bg-[#1f1f1f] px-2 py-1 rounded border border-gray-800">{getLanguage(activeFile)}</span>
                </div>
                <div className="flex min-h-full">
                    {/* Line Numbers */}
                    <div className="bg-[#0d0d0d] border-r border-gray-800 text-right pr-3 pl-2 py-4 select-none text-gray-700 font-mono text-sm leading-6 min-w-[3rem]">
                        {FILES[activeFile].split('\n').map((_, i) => (
                            <div key={i}>{i + 1}</div>
                        ))}
                    </div>
                    {/* Code */}
                    <pre className="p-4 font-mono text-sm text-gray-300 leading-6 tab-size-4 flex-1">
                        <code>{FILES[activeFile]}</code>
                    </pre>
                </div>
             </div>
             
             {/* Footer Status Bar */}
             <div className="h-6 bg-[#1f1f1f] border-t border-gray-800 flex items-center px-3 justify-between text-[10px] text-gray-500">
                <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> TypeScript 4.9</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-yellow-500"></div> Python 3.9</span>
                </div>
                <div className="flex items-center gap-3">
                    <span>UTF-8</span>
                    <span>Ln {FILES[activeFile].split('\n').length}, Col 1</span>
                    <span className="hover:text-white cursor-pointer">Bell icon</span>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default CodeCenterView;

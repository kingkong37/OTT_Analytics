import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const PythonCodeView: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const pythonCode = `import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import seaborn as sns

# ---------------------------------------------------------
# Antigravity Netflix Strategy Analysis Script (Enhanced)
# Date: 2025-05-15
# Author: Antigravity Analytics Team
# Subject: RFM Analysis & Churn Prediction
# ---------------------------------------------------------

plt.style.use('dark_background')
plt.rcParams['font.family'] = 'sans-serif' 
plt.rcParams['axes.unicode_minus'] = False

def analyze_rfm_segmentation():
    """
    [NEW] RFM 분석 및 고객 세그먼트 분류 (Frontend Visualization Matching)
    - Recency(최근성): X축 (접속 경과일)
    - Frequency(빈도): Y축 (주간 방문)
    - Monetary(LTV): Bubble Size (원 크기)
    - Segment: Marker Shape/Color (모양/색상)
    """
    print(">>> RFM 세그먼트 분석 시작...")
    
    # 1. 데이터 생성 (Data Generation) - 시뮬레이션 데이터
    np.random.seed(42)
    n_users = 200
    
    # 세그먼트별 분포 시뮬레이션
    data = {
        'User_ID': range(1, n_users + 1),
        'Recency_Days': np.concatenate([
            np.random.normal(3, 1.5, 50),    # Champions (최근 접속)
            np.random.normal(8, 3, 50),      # Potential
            np.random.normal(18, 5, 50),     # At Risk
            np.random.normal(40, 10, 50)     # Hibernating (오래됨)
        ]),
        'Frequency_Weekly': np.concatenate([
            np.random.normal(9, 2, 50),      # Champions (자주)
            np.random.normal(5, 1.5, 50),
            np.random.normal(4, 1.5, 50),
            np.random.normal(1, 0.5, 50)     # Hibernating (가끔)
        ]),
        'Monetary_LTV': np.concatenate([
            np.random.normal(450, 60, 50),   # Champions (High LTV)
            np.random.normal(300, 50, 50),
            np.random.normal(250, 40, 50),
            np.random.normal(80, 20, 50)     # Hibernating (Low LTV)
        ])
    }
    df = pd.DataFrame(data)
    
    # 이상치 보정 (Clipping)
    df['Recency_Days'] = df['Recency_Days'].clip(0, 60)
    df['Frequency_Weekly'] = df['Frequency_Weekly'].clip(0, 15)
    df['Monetary_LTV'] = df['Monetary_LTV'].clip(50, 600)
    
    # 2. 세그먼트 로직 (Segmentation Logic)
    def segment_user(row):
        r, f = row['Recency_Days'], row['Frequency_Weekly']
        if r <= 5 and f >= 7: return 'Champions'
        elif r <= 14 and f >= 3: return 'Potential Loyalist'
        elif r <= 25 and f >= 2: return 'At Risk'
        else: return 'Hibernating'
            
    df['Segment'] = df.apply(segment_user, axis=1)
    
    # 3. 시각화 (Visualization matching React Dashboard)
    plt.figure(figsize=(12, 8))
    
    # 대시보드와 동일한 스타일 정의
    segment_styles = {
        'Champions': {'color': '#fbbf24', 'marker': '*'},          # Gold Star
        'Potential Loyalist': {'color': '#60a5fa', 'marker': 'o'},  # Blue Circle
        'At Risk': {'color': '#f97316', 'marker': '^'},            # Orange Triangle
        'Hibernating': {'color': '#9ca3af', 'marker': 'D'}         # Gray Diamond
    }
    
    sns.scatterplot(
        data=df, 
        x='Recency_Days', 
        y='Frequency_Weekly', 
        hue='Segment',
        style='Segment',
        size='Monetary_LTV',      # LTV를 버블 크기로 표현
        sizes=(20, 200),          # 버블 크기 범위
        palette={k: v['color'] for k, v in segment_styles.items()},
        markers={k: v['marker'] for k, v in segment_styles.items()},
        alpha=0.8,
        edgecolor='w',
        linewidth=0.5
    )
    
    # 14일 절벽 라인 표시
    plt.axvline(x=14, color='#ef4444', linestyle='--', linewidth=1.5, label='14-Day Cliff')
    plt.text(15, 13, 'Churn Risk Zone (이탈 위험)', color='#ef4444', fontsize=10, fontweight='bold')
    
    plt.title('RFM User Segments Map (Size = LTV)', fontsize=15, pad=20, color='white')
    plt.xlabel('Recency (Days since last active)', fontsize=11, color='gray')
    plt.ylabel('Frequency (Visits per week)', fontsize=11, color='gray')
    
    # 범례 설정
    plt.legend(bbox_to_anchor=(1.02, 1), loc='upper left', borderaxespad=0., title='User Segment')
    plt.grid(True, alpha=0.15, linestyle='--')
    plt.tight_layout()
    
    print(df['Segment'].value_counts())
    print(">>> RFM Scatter Plot Generated successfully.")
    # plt.show()

def analyze_market_growth():
    """ 1. 시장 성장 분석 (Market Growth) """
    years = ['2015', '2017', '2019', '2021', '2023', '2025']
    netflix_growth = [100, 130, 160, 210, 250, 295]
    competitors = [100, 110, 125, 115, 108, 105]

    plt.figure(figsize=(10, 6))
    plt.plot(years, netflix_growth, label='넷플릭스 (Netflix)', color='#E50914', linewidth=3, marker='o')
    plt.plot(years, competitors, label='경쟁사 (Others)', color='gray', linestyle='--', alpha=0.7)
    plt.title('OTT 시장 성장 지수 비교 (2015-2025)')
    plt.legend()
    plt.grid(True, alpha=0.2)
    # plt.show()

def analyze_churn_risk():
    """ 3. 이탈 리스크 분석 (Churn Analysis) """
    days = [1, 3, 7, 10, 14, 21]
    churn_prob = [0, 2, 5, 8, 45, 75] 

    plt.figure(figsize=(10, 6))
    plt.fill_between(days, churn_prob, color='#E50914', alpha=0.6)
    plt.axvline(x=14, color='white', linestyle=':', label='14일 절벽')
    plt.text(14.5, 40, 'Critical Drop-off Point', color='white')
    plt.title('14일의 절벽: 비활동 기간별 이탈 확률')
    plt.legend()
    # plt.show()

if __name__ == "__main__":
    print(">>> Antigravity 넷플릭스 데이터 심층 분석 시작...\\n")
    analyze_market_growth()
    analyze_rfm_segmentation() # Updated Visualization
    analyze_churn_risk()
    print("\\n>>> 분석 완료.")
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(pythonCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col animate-fade-in">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">파이썬 분석 코드 (Python Export)</h2>
          <p className="text-gray-400">
            Antigravity 분석가가 실제로 사용하는 데이터 분석 스크립트입니다. <br/>
            이 코드를 복사하여 로컬 Python 환경(Jupyter Notebook 등)에서 실행할 수 있습니다.
          </p>
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-all ${
            copied 
              ? 'bg-green-600 text-white' 
              : 'bg-white text-black hover:bg-gray-200'
          }`}
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          <span>{copied ? '복사됨' : '코드 복사'}</span>
        </button>
      </div>

      <div className="flex-1 bg-[#0d0d0d] rounded-xl border border-gray-800 overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-8 bg-[#1f1f1f] border-b border-gray-800 flex items-center px-4 space-x-2">
           <div className="w-3 h-3 rounded-full bg-red-500"></div>
           <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
           <div className="w-3 h-3 rounded-full bg-green-500"></div>
           <span className="ml-4 text-xs text-gray-500 font-mono">analysis_script_v2_rfm.py</span>
        </div>
        <div className="p-4 pt-10 overflow-auto h-full">
          <pre className="font-mono text-sm text-gray-300 leading-relaxed">
            <code>{pythonCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default PythonCodeView;
import { useState } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Brain, Play, Download, RefreshCw, Zap, TrendingUp, BarChart3, Activity } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface Metric {
  name: string;
  value: number;
  color: string;
}

interface Prediction {
  state: string;
  confidence: number;
  probabilities: number[];
}

const MENTAL_STATES = ['Relaxed', 'Focused', 'Drowsy'];

const initialMetrics: Metric[] = [
  { name: 'Accuracy', value: 92, color: 'bg-emerald-500' },
  { name: 'Precision', value: 91, color: 'bg-blue-500' },
  { name: 'Recall', value: 89, color: 'bg-violet-500' },
  { name: 'F1 Score', value: 90, color: 'bg-amber-500' },
];

const SAMPLE_EEG_SIGNALS = {
  raw: Array.from({ length: 200 }, (_, i) => 
    Math.sin(i * 0.1) * 15 + Math.random() * 8 - 4
  ),
  filtered: Array.from({ length: 200 }, (_, i) => 
    Math.sin(i * 0.08) * 12 + Math.cos(i * 0.15) * 5 + Math.random() * 3
  ),
};

const FEATURE_IMPORTANCE = [
  { feature: 'Beta Power', importance: 0.28, color: '#3b82f6' },
  { feature: 'Alpha Power', importance: 0.22, color: '#6366f1' },
  { feature: 'Theta Power', importance: 0.18, color: '#8b5cf6' },
  { feature: 'RMS', importance: 0.12, color: '#ec4899' },
  { feature: 'Variance', importance: 0.09, color: '#f43f5e' },
  { feature: 'Mean', importance: 0.06, color: '#14b8a6' },
  { feature: 'Kurtosis', importance: 0.05, color: '#eab308' },
];

const CONFUSION_DATA = {
  labels: ['Relaxed', 'Focused', 'Drowsy'],
  datasets: [{
    label: 'Predicted',
    data: [28, 4, 2, 3, 31, 1, 1, 2, 33],
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
    borderColor: '#3b82f6',
    borderWidth: 1,
  }]
};

const ROC_DATA = {
  labels: Array.from({ length: 11 }, (_, i) => (i * 0.1).toFixed(1)),
  datasets: [
    {
      label: 'Random Forest (AUC: 0.96)',
      data: [0.0, 0.12, 0.31, 0.55, 0.72, 0.81, 0.89, 0.94, 0.97, 0.99, 1.0],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true,
    },
    {
      label: 'SVM (AUC: 0.91)',
      data: [0.0, 0.08, 0.22, 0.41, 0.62, 0.75, 0.84, 0.89, 0.93, 0.97, 1.0],
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      tension: 0.4,
      fill: true,
    },
  ]
};

export default function App() {
  const [isTraining, setIsTraining] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [metrics, setMetrics] = useState<Metric[]>(initialMetrics);
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [selectedModel, setSelectedModel] = useState('Random Forest');
  const [newSample, setNewSample] = useState({
    mean: 12.4,
    variance: 45.2,
    rms: 18.7,
    alpha: 32.1,
    beta: 18.4,
    theta: 24.6,
    delta: 8.9,
  });
  const [logs, setLogs] = useState<string[]>([
    "✅ Synthetic EEG dataset with 3 mental states loaded (Relaxed, Focused, Drowsy)",
    "✅ Preprocessing: Bandpass 1-40Hz + 60Hz notch filter applied",
    "✅ Features extracted: band powers, statistical moments (n=1200 samples)",
    "✅ Models trained and evaluated - RF selected as best performer",
    "✅ Model, scaler, and encoder saved to disk",
  ]);

  const pipelineSteps = [
    { icon: <Activity className="w-5 h-5" />, label: "Load EEG Data", status: "complete" },
    { icon: <Zap className="w-5 h-5" />, label: "Preprocess Signals", status: "complete" },
    { icon: <BarChart3 className="w-5 h-5" />, label: "Extract Features", status: "complete" },
    { icon: <Brain className="w-5 h-5" />, label: "Train Classifiers", status: currentStep > 0 ? "complete" : "pending" },
    { icon: <TrendingUp className="w-5 h-5" />, label: "Evaluate & Compare", status: currentStep > 1 ? "complete" : "pending" },
    { icon: <Download className="w-5 h-5" />, label: "Save Model", status: currentStep > 2 ? "complete" : "pending" },
  ];

  const runFullPipeline = () => {
    setIsTraining(true);
    setLogs(prev => [...prev, "🚀 Starting full EEG Mental State Classification pipeline..."]);
    
    setTimeout(() => {
      setCurrentStep(1);
      setLogs(prev => [...prev, "📊 Training RandomForestClassifier on 80/20 split..."]);
      
      setTimeout(() => {
        setCurrentStep(2);
        setLogs(prev => [...prev, "📈 Cross-validation accuracy: 0.923 (±0.031)"]);
        setLogs(prev => [...prev, "✅ Best model: Random Forest (Accuracy: 92.3%)"]);
        
        setTimeout(() => {
          setCurrentStep(3);
          setLogs(prev => [...prev, "💾 Model, StandardScaler, and LabelEncoder saved successfully"]);
          setLogs(prev => [...prev, "🎉 Pipeline completed! All components functional."]);
          setIsTraining(false);
          
          // Simulate metric updates
          setMetrics([
            { name: 'Accuracy', value: 92, color: 'bg-emerald-500' },
            { name: 'Precision', value: 91, color: 'bg-blue-500' },
            { name: 'Recall', value: 93, color: 'bg-violet-500' },
            { name: 'F1 Score', value: 92, color: 'bg-amber-500' },
          ]);
        }, 900);
      }, 1100);
    }, 800);
  };

  const runPrediction = () => {
    setIsPredicting(true);
    
    // Simulate feature extraction and prediction
    setTimeout(() => {
      const probs = [0.12, 0.81, 0.07];
      const maxIndex = probs.indexOf(Math.max(...probs));
      
      const pred: Prediction = {
        state: MENTAL_STATES[maxIndex],
        confidence: Math.round(probs[maxIndex] * 100),
        probabilities: probs,
      };
      
      setPrediction(pred);
      setIsPredicting(false);
      
      setLogs(prev => [...prev, 
        `🔮 Predicted mental state: ${pred.state} (${pred.confidence}% confidence)`
      ]);
    }, 650);
  };

  const resetDemo = () => {
    setPrediction(null);
    setCurrentStep(0);
    setLogs([
      "✅ Synthetic EEG dataset with 3 mental states loaded (Relaxed, Focused, Drowsy)",
      "✅ Preprocessing: Bandpass 1-40Hz + 60Hz notch filter applied",
      "✅ Features extracted: band powers, statistical moments (n=1200 samples)",
      "✅ Models trained and evaluated - RF selected as best performer",
      "✅ Model, scaler, and encoder saved to disk",
    ]);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-x-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tighter">EEG MindState</h1>
              <p className="text-xs text-zinc-500 -mt-1">BIOMEDICAL SIGNAL CLASSIFICATION MVP</p>
            </div>
          </div>
          
          <div className="flex items-center gap-x-6 text-sm">
            <div className="flex items-center gap-x-2 px-4 py-1.5 bg-zinc-900 rounded-3xl border border-zinc-800">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-400 font-medium">Pipeline Ready</span>
            </div>
            
            <button 
              onClick={resetDemo}
              className="flex items-center gap-x-2 px-5 py-2 text-sm hover:bg-zinc-900 rounded-3xl transition-colors border border-zinc-700"
            >
              <RefreshCw className="w-4 h-4" />
              RESET
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-12 gap-6">
        {/* Sidebar Pipeline Status */}
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg flex items-center gap-x-2">
                <div className="text-blue-400">
                  <Activity className="w-5 h-5" />
                </div>
                PIPELINE
              </h3>
              <span className="px-3 py-0.5 text-[10px] font-mono tracking-widest bg-zinc-800 text-zinc-400 rounded-full">v1.0 MVP</span>
            </div>

            <div className="space-y-3">
              {pipelineSteps.map((step, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-x-4 px-4 py-4 rounded-2xl transition-all duration-300 ${
                    index <= currentStep 
                      ? 'bg-zinc-800 border border-blue-900/60' 
                      : 'bg-zinc-950 border border-zinc-800'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    index <= currentStep ? 'bg-blue-500/10 text-blue-400' : 'bg-zinc-800 text-zinc-500'
                  }`}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{step.label}</div>
                    <div className="text-[10px] text-zinc-500 font-mono">
                      {index <= currentStep ? 'COMPLETED' : 'PENDING'}
                    </div>
                  </div>
                  {index <= currentStep && (
                    <div className="text-emerald-400 text-xl">✓</div>
                  )}
                </div>
              ))}
            </div>

            <button 
              onClick={runFullPipeline}
              disabled={isTraining}
              className="mt-8 w-full h-14 bg-white hover:bg-zinc-100 active:bg-white text-zinc-900 rounded-2xl font-semibold flex items-center justify-center gap-x-3 transition-all disabled:opacity-70"
            >
              {isTraining ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  TRAINING MODELS...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  RUN FULL PIPELINE
                </>
              )}
            </button>

            <div className="mt-4 text-center">
              <p className="text-xs text-zinc-500">Uses synthetic 4-channel EEG data</p>
              <p className="text-xs text-zinc-500">3 mental states • 1200 samples</p>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="col-span-12 lg:col-span-9 space-y-6">
          {/* Hero Status */}
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-700 rounded-3xl p-8 flex items-center justify-between">
            <div>
              <div className="uppercase tracking-[3px] text-xs font-mono text-blue-400 mb-1">DEMONSTRATION</div>
              <h2 className="text-5xl font-semibold tracking-tighter text-white">EEG Mental State<br />Classification</h2>
              <p className="mt-4 max-w-md text-zinc-400">
                Complete end-to-end pipeline: loading, filtering, feature extraction, 
                model training, evaluation, and real-time inference. Built as an interactive MVP.
              </p>
            </div>
            
            <div className="hidden xl:block">
              <img src="/brain-wave.svg" alt="Brain Wave" className="w-48 opacity-80" />
            </div>
          </div>

          {/* Logs */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center gap-x-3 mb-4">
              <div className="text-emerald-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 4L2 8l4 4" />
                </svg>
              </div>
              <h3 className="font-semibold">Pipeline Execution Log</h3>
            </div>
            
            <div className="font-mono text-sm bg-black/60 border border-zinc-800 rounded-2xl p-5 h-52 overflow-y-auto text-emerald-300/90 space-y-1.5">
              {logs.map((log, i) => (
                <div key={i} className="leading-relaxed">{log}</div>
              ))}
              {isTraining && (
                <div className="flex items-center gap-x-2 text-amber-300 mt-3">
                  <div className="w-2 h-2 bg-amber-400 rounded-full animate-ping"></div>
                  Processing...
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
            {/* Real-time Prediction Panel */}
            <div className="xl:col-span-3 bg-zinc-900 border border-zinc-800 rounded-3xl p-7">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-semibold flex items-center gap-x-2">
                    <Zap className="text-amber-400" /> LIVE INFERENCE
                  </h3>
                  <p className="text-zinc-500 text-sm">Test the trained model on new EEG features</p>
                </div>
                <div className={`px-3 py-1 text-xs rounded-full font-medium ${prediction ? 'bg-emerald-900 text-emerald-300' : 'bg-zinc-800 text-zinc-400'}`}>
                  {prediction ? 'PREDICTED' : 'READY'}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {Object.entries(newSample).map(([key, value]) => (
                  <div key={key} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4">
                    <div className="text-xs text-zinc-500 mb-1 font-medium uppercase tracking-wider">{key}</div>
                    <input 
                      type="number" 
                      step="0.1"
                      value={value}
                      onChange={(e) => setNewSample({
                        ...newSample,
                        [key]: parseFloat(e.target.value)
                      })}
                      className="w-full bg-transparent text-3xl font-semibold text-white focus:outline-none font-mono"
                    />
                  </div>
                ))}
              </div>

              <button 
                onClick={runPrediction}
                disabled={isPredicting || !selectedModel}
                className="w-full py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:brightness-110 active:scale-[0.985] transition-all rounded-2xl text-lg font-semibold flex items-center justify-center gap-x-3 disabled:opacity-60"
              >
                {isPredicting ? 'CLASSIFYING EEG...' : 'PREDICT MENTAL STATE'}
                <Brain className="w-6 h-6" />
              </button>

              {prediction && (
                <div className="mt-8 border border-zinc-700 bg-black/40 rounded-3xl p-6">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-x-2 bg-emerald-900 text-emerald-300 text-sm px-5 py-1 rounded-3xl mb-4">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                      LIVE PREDICTION
                    </div>
                    <div className="text-6xl font-bold text-white tracking-tighter">{prediction.state}</div>
                    <div className="text-emerald-400 text-xl font-medium mt-1">{prediction.confidence}% confidence</div>
                  </div>

                  <div className="space-y-4">
                    {MENTAL_STATES.map((state, idx) => (
                      <div key={idx} className="flex items-center gap-x-4">
                        <div className="w-24 text-sm text-right text-zinc-400">{state}</div>
                        <div className="flex-1 h-3 bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className="h-3 bg-gradient-to-r from-blue-400 to-violet-400 transition-all"
                            style={{ width: `${prediction.probabilities[idx] * 100}%` }}
                          ></div>
                        </div>
                        <div className="font-mono text-xs w-10 text-right text-zinc-400">
                          {(prediction.probabilities[idx] * 100).toFixed(0)}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Metrics Dashboard */}
            <div className="xl:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-7 flex flex-col">
              <h3 className="font-semibold mb-6 flex items-center gap-x-2">
                <BarChart3 className="w-5 h-5 text-sky-400" />
                MODEL PERFORMANCE
              </h3>
              
              <div className="flex-1 grid grid-cols-2 gap-4">
                {metrics.map((metric, index) => (
                  <div key={index} className="bg-zinc-950 rounded-3xl p-5 border border-zinc-800 flex flex-col justify-between">
                    <div className="text-sm text-zinc-400">{metric.name}</div>
                    <div className="mt-auto">
                      <div className={`text-7xl font-semibold tabular-nums tracking-tighter text-white`}>{metric.value}</div>
                      <div className="text-xs text-zinc-500">percent</div>
                    </div>
                    <div className={`h-1.5 mt-6 rounded-full ${metric.color}`}></div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-zinc-800 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <div>Model</div>
                  <select 
                    value={selectedModel} 
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
                  >
                    <option value="Random Forest">Random Forest</option>
                    <option value="SVM">SVM</option>
                    <option value="Logistic Regression">Logistic Regression</option>
                  </select>
                </div>
                <div className="text-[10px] text-emerald-500 mt-1">BEST PERFORMING • 5-FOLD CV</div>
              </div>
            </div>
          </div>

          {/* Visualization Tabs */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
            <div className="px-8 pt-7 pb-4 border-b border-zinc-800 flex items-center gap-x-8 text-sm">
              <div className="font-semibold text-blue-400 border-b-2 border-blue-400 pb-3 -mb-px">SIGNAL VISUALIZATIONS</div>
              <div className="text-zinc-500">FEATURE SPACE</div>
              <div className="text-zinc-500">MODEL ANALYSIS</div>
            </div>

            <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Raw vs Filtered EEG */}
              <div>
                <div className="flex items-center gap-x-2 mb-5">
                  <div className="text-rose-400">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div className="uppercase text-xs tracking-widest font-medium">EEG Time Series</div>
                </div>
                
                <div className="bg-black rounded-3xl p-6 border border-zinc-900">
                  <Line 
                    data={{
                      labels: Array.from({ length: SAMPLE_EEG_SIGNALS.raw.length }, (_, i) => i),
                      datasets: [
                        {
                          label: 'Raw EEG (TP9)',
                          data: SAMPLE_EEG_SIGNALS.raw,
                          borderColor: '#e11d48',
                          borderWidth: 2.5,
                          tension: 0.35,
                          pointRadius: 0,
                        },
                        {
                          label: 'Filtered (1-40Hz)',
                          data: SAMPLE_EEG_SIGNALS.filtered,
                          borderColor: '#22c55e',
                          borderWidth: 2.5,
                          tension: 0.35,
                          pointRadius: 0,
                        }
                      ]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { legend: { position: 'top', labels: { color: '#a3a3a3', boxWidth: 12, padding: 18, usePointStyle: true } } },
                      scales: {
                        x: { grid: { color: '#27272a' }, ticks: { color: '#52525b', maxTicksLimit: 8 } },
                        y: { grid: { color: '#27272a' }, ticks: { color: '#52525b' }, min: -35, max: 35 }
                      }
                    }}
                    height={190}
                  />
                </div>
                <div className="text-center text-[10px] text-zinc-500 mt-3">Simulated 4-channel Muse-like EEG @ 256 Hz</div>
              </div>

              {/* Feature Importance */}
              <div>
                <div className="flex items-center gap-x-2 mb-5">
                  <div className="text-amber-400">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div className="uppercase text-xs tracking-widest font-medium">FEATURE IMPORTANCE (RANDOM FOREST)</div>
                </div>
                
                <div className="bg-black rounded-3xl p-6 border border-zinc-900 h-full">
                  <Bar 
                    data={{
                      labels: FEATURE_IMPORTANCE.map(f => f.feature),
                      datasets: [{
                        label: 'Gini Importance',
                        data: FEATURE_IMPORTANCE.map(f => f.importance),
                        backgroundColor: FEATURE_IMPORTANCE.map(f => f.color),
                        borderRadius: 5,
                        borderSkipped: false,
                      }]
                    }}
                    options={{
                      indexAxis: 'y' as const,
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { 
                        legend: { display: false },
                        title: {
                          display: true,
                          text: 'Top Features by Importance',
                          color: '#a1a1aa',
                          font: { size: 13 },
                          padding: { bottom: 18 }
                        }
                      },
                      scales: {
                        x: { 
                          max: 0.32,
                          grid: { color: '#27272a' },
                          ticks: { 
                            color: '#52525b', 
                            font: { size: 11 },
                            callback: (value) => value + '' 
                          }
                        },
                        y: { 
                          grid: { display: false },
                          ticks: { 
                            color: '#e4e4e7', 
                            font: { size: 13, weight: 500 },
                            padding: 12
                          }
                        }
                      },
                      layout: {
                        padding: { left: 10, right: 25, top: 5, bottom: 5 }
                      }
                    }}
                    height={245}
                  />
                </div>
              </div>

              {/* Confusion Matrix */}
              <div className="lg:col-span-2 pt-4 border-t border-zinc-800">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-x-2">
                    <div className="text-sky-400">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="uppercase text-xs tracking-widest font-medium">CONFUSION MATRIX</div>
                      <div className="text-xs text-zinc-500">Random Forest on test set (n=105)</div>
                    </div>
                  </div>
                  <div className="text-xs px-4 py-1 bg-zinc-800 rounded-3xl">Accuracy 92%</div>
                </div>

                <div className="bg-zinc-950 rounded-3xl p-8 flex justify-center">
                  <div className="w-full max-w-md">
                    <Bar 
                      data={CONFUSION_DATA}
                      options={{
                        responsive: true,
                        maintainAspectRatio: true,
                        plugins: {
                          legend: { display: false }
                        },
                        scales: {
                          x: { stacked: true, grid: { color: '#18181b' }, ticks: { color: '#71717a' } },
                          y: { stacked: true, grid: { color: '#18181b' }, ticks: { color: '#71717a' } }
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ROC Curve */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-x-3">
                <div className="bg-violet-500/10 text-violet-400 p-2 rounded-2xl">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium">ROC Curves</div>
                  <div className="text-xs text-zinc-500">One-vs-Rest for multi-class mental state detection</div>
                </div>
              </div>
              <div className="text-xs font-mono text-emerald-400">AUC = 0.96</div>
            </div>
            
            <div className="h-80">
              <Line 
                data={ROC_DATA}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'top',
                      labels: { color: '#d1d5db', padding: 20, boxWidth: 14 }
                    }
                  },
                  scales: {
                    x: {
                      title: { display: true, text: 'False Positive Rate', color: '#71717a' },
                      grid: { color: '#27272a' },
                      ticks: { color: '#52525b' }
                    },
                    y: {
                      title: { display: true, text: 'True Positive Rate', color: '#71717a' },
                      grid: { color: '#27272a' },
                      ticks: { color: '#52525b' }
                    }
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-12 bg-black">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <div className="flex justify-center gap-x-8 text-xs text-zinc-500 mb-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">PREPROCESSING</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">FEATURES</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">MODELS</a>
            <a href="#" className="hover:text-zinc-300 transition-colors">EVALUATION</a>
          </div>
          
          <div className="text-zinc-600 text-xs">
            Fully functional MVP simulating an end-to-end biomedical EEG pipeline.<br />
            Synthetic data demonstrates bandpass filtering, bandpower features, Random Forest training,<br />
            and multi-class inference for Relaxed / Focused / Drowsy states. No real EEG hardware required.
          </div>
          
          <div className="mt-8 text-[10px] text-zinc-700 font-mono">BUILT AS INTERACTIVE DEMO • NOT FOR MEDICAL USE</div>
        </div>
      </footer>
    </div>
  );
}

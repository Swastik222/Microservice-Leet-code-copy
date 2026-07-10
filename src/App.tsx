import React, { useState, useEffect } from 'react';
import { Play, CheckCircle2, XCircle, Clock, AlertTriangle, Code2, Server, Download, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import Editor from '@monaco-editor/react';

interface TestCase {
  input: string;
  expectedOutput: string;
  isHidden: boolean;
  points: number;
}

interface Question {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  methodSignature: string;
  testCases: TestCase[];
}

export default function App() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<Question | null>(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [submissionHistory, setSubmissionHistory] = useState<any[]>([]);

  // Sliding Pane State
  const [sidebarWidth, setSidebarWidth] = useState(256);
  const [leftPaneWidth, setLeftPaneWidth] = useState(50); // Percentage
  const [resultsHeight, setResultsHeight] = useState(40); // Percentage
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  const handleSidebarDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    const handleMouseMove = (moveEvent: MouseEvent) => {
      setSidebarWidth(Math.max(150, Math.min(moveEvent.clientX, 600)));
    };
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'default';
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = 'col-resize';
  };

  const handlePaneDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;
    const containerWidth = mainContent.offsetWidth;
    const handleMouseMove = (moveEvent: MouseEvent) => {
      const newWidthPercent = ((moveEvent.clientX - sidebarWidth) / containerWidth) * 100;
      setLeftPaneWidth(Math.max(10, Math.min(newWidthPercent, 90)));
    };
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'default';
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = 'col-resize';
  };

  const handleResultsDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    const rightPane = document.getElementById('right-pane');
    if (!rightPane) return;
    const containerHeight = rightPane.offsetHeight;
    const topOffset = rightPane.getBoundingClientRect().top;
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      const newHeightPercent = 100 - (((moveEvent.clientY - topOffset) / containerHeight) * 100);
      setResultsHeight(Math.max(5, Math.min(newHeightPercent, 95)));
    };
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'default';
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.body.style.cursor = 'row-resize';
  };

  const getLanguageSnippet = (lang: string, signature: string) => {
    if (lang === 'javascript') return signature;
    
    const match = signature.match(/function\s+([a-zA-Z0-9_]+)\((.*?)\)/);
    if (!match) return '// write your code here';
    
    const funcName = match[1];
    const args = match[2];
    
    if (lang === 'python') {
      return `def ${funcName}(${args}):\n    # write your code here\n    pass`;
    }
    
    if (lang === 'java') {
      const javaArgs = args.split(',').map(a => `Object ${a.trim()}`).join(', ');
      return `class Solution {\n    public Object ${funcName}(${javaArgs}) {\n        // write your code here\n        return null;\n    }\n}`;
    }
    
    if (lang === 'cpp') {
      const cppArgs = args.split(',').map(a => `auto ${a.trim()}`).join(', ');
      return `class Solution {\npublic:\n    auto ${funcName}(${cppArgs}) {\n        // write your code here\n        return 0;\n    }\n};`;
    }
    
    return signature;
  };

  useEffect(() => {
    fetch('http://localhost:8080/api/questions')
      .then(res => res.json())
      .then(data => {
        setQuestions(data);
        if (data.length > 0) {
          selectQuestion(data[0]);
        }
      });
  }, []);

  const selectQuestion = (q: Question) => {
    setActiveQuestion(q);
    setCode(getLanguageSnippet(language, q.methodSignature));
    setResult(null);
  };

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    if (activeQuestion) {
      setCode(getLanguageSnippet(lang, activeQuestion.methodSignature));
    }
  };

  const submitCode = async () => {
    if (!activeQuestion) return;
    setIsSubmitting(true);
    setResult(null);

    try {
      const response = await fetch('http://localhost:8080/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: activeQuestion.id,
          userId: 'user123',
          language: language,
          sourceCode: code
        })
      });
      
      const data = await response.json();
      setResult(data);
      setSubmissionHistory(prev => {
        const newHistory = [...prev, { submission: prev.length + 1, score: data.score }];
        if (newHistory.length > 10) return newHistory.slice(newHistory.length - 10);
        return newHistory;
      });
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACCEPTED': return 'text-green-500 bg-green-500/10 border-green-500/20';
      case 'PARTIAL': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'WRONG_ANSWER': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'TIME_LIMIT_EXCEEDED': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <div className="flex h-screen bg-[#0E1117] text-gray-300 font-sans">
      {/* Sidebar Navigation */}
      <div 
        className="border-r border-white/10 bg-[#161B22] flex flex-col shrink-0 relative"
        style={{ width: sidebarWidth }}
      >
        <div 
          className="absolute right-[-2px] top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 z-10 transition-colors"
          onMouseDown={handleSidebarDrag}
        />
        <div className="p-4 border-b border-white/10 flex items-center gap-2">
          <Code2 className="text-blue-500 shrink-0" size={24} />
          <h1 className="font-semibold text-white whitespace-nowrap overflow-hidden text-ellipsis">Code Judge</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 flex items-center justify-between border-b border-white/5">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
              Problem Bank
            </div>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="bg-black/50 text-gray-300 text-xs border border-white/10 rounded px-2 py-1 focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
              style={{ paddingRight: '20px' }}
            >
              <option value="All">All</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          {questions.filter(q => difficultyFilter === 'All' || q.difficulty === difficultyFilter).map((q) => (
            <button
              key={q.id}
              onClick={() => selectQuestion(q)}
              className={`w-full text-left px-4 py-3 hover:bg-white/5 transition-colors flex flex-col gap-1 ${
                activeQuestion?.id === q.id ? 'bg-white/10 border-r-2 border-blue-500' : ''
              }`}
            >
              <div className="text-sm font-medium text-white whitespace-nowrap overflow-hidden text-ellipsis">{q.title}</div>
              <div className={`text-xs ${
                q.difficulty === 'Easy' ? 'text-green-400' : 
                q.difficulty === 'Medium' ? 'text-yellow-400' : 'text-red-400'
              }`}>{q.difficulty}</div>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-white/10 bg-blue-500/10 rounded-t-xl mx-2 mb-0 border border-b-0 overflow-hidden">
          <div className="flex items-center gap-2 text-sm text-blue-400 font-medium mb-2 whitespace-nowrap">
            <Server size={16} className="shrink-0" />
            <span className="overflow-hidden text-ellipsis">Architecture Notice</span>
          </div>
          <p className="text-xs text-blue-300/80 leading-relaxed overflow-hidden text-ellipsis">
            The <strong>Spring Boot Microservices</strong> you requested have been fully generated in the <code className="bg-black/30 px-1 py-0.5 rounded">/spring-backend</code> directory.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div id="main-content" className="flex-1 flex overflow-hidden">
        {/* Left Pane: Question Description */}
        <div 
          className="border-r border-white/10 flex flex-col bg-[#0D1117] overflow-y-auto shrink-0 relative"
          style={{ width: `${leftPaneWidth}%` }}
        >
          <div 
            className="absolute right-[-2px] top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500 z-10 transition-colors"
            onMouseDown={handlePaneDrag}
          />
          {activeQuestion ? (
            <div className="p-8 max-w-3xl mx-auto w-full">
              <h2 className="text-2xl font-bold text-white mb-2">{activeQuestion.title}</h2>
              <div className="flex gap-2 mb-8">
                <span className="px-2.5 py-1 text-xs font-medium bg-white/5 text-gray-300 rounded-full border border-white/10">
                  {activeQuestion.difficulty}
                </span>
              </div>
              
              <div className="prose prose-invert prose-sm max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-gray-300 bg-transparent p-0 mb-8 text-base">
                  {activeQuestion.description}
                </pre>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-semibold text-white mb-4">Public Test Cases</h3>
                <div className="space-y-4">
                  {activeQuestion.testCases.map((tc, idx) => (
                    <div key={idx} className="bg-white/5 rounded-lg p-4 border border-white/5">
                      <div className="grid grid-cols-[100px_1fr] gap-2 text-sm">
                        <span className="text-gray-500">Input:</span>
                        <code className="text-gray-300 font-mono">{tc.input}</code>
                        <span className="text-gray-500">Expected:</span>
                        <code className="text-green-400 font-mono">{tc.expectedOutput}</code>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              Select a problem to begin
            </div>
          )}
        </div>

        {/* Right Pane: Code Editor & Execution */}
        <div id="right-pane" className="flex-1 flex flex-col bg-[#010409] min-w-0 relative">
          <div className="border-b border-white/10 p-2 flex justify-between items-center bg-[#161B22]">
            <div className="flex gap-2">
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="text-xs font-medium text-gray-300 bg-black/50 px-3 py-1.5 rounded-md border border-white/5 focus:outline-none focus:ring-1 focus:ring-blue-500/50 hover:bg-white/5 transition-colors cursor-pointer appearance-none"
                style={{ paddingRight: '24px' }}
              >
                <option value="javascript">JavaScript (Node.js Engine)</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
              </select>
            </div>
            <button
              onClick={submitCode}
              disabled={isSubmitting || !activeQuestion}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
            >
              <Play size={16} className={isSubmitting ? "animate-pulse" : ""} fill="currentColor" />
              {isSubmitting ? 'Evaluating...' : 'Submit Code'}
            </button>
          </div>

          <div className="flex-1 relative overflow-hidden">
            <Editor
              height="100%"
              language={language}
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                scrollBeyondLastLine: false,
                padding: { top: 16 }
              }}
            />
          </div>

          {/* Results Panel */}
          {result && (
            <>
              <div 
                className="h-1 w-full cursor-row-resize hover:bg-blue-500 z-10 -mt-1 relative transition-colors"
                onMouseDown={handleResultsDrag}
              />
              <div 
                className="border-t border-white/10 bg-[#0D1117] flex flex-col shrink-0"
                style={{ height: `${resultsHeight}%` }}
              >
                <div className="p-3 border-b border-white/10 bg-[#161B22] flex justify-between items-center shrink-0">
                  <span className="text-sm font-medium text-gray-300">Execution Result & Progress</span>
                </div>
                <div className="flex-1 flex overflow-hidden">
                <div className="w-2/3 p-4 overflow-y-auto border-r border-white/10">
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-4 ${getStatusColor(result.status)}`}>
                    {result.status === 'ACCEPTED' && <CheckCircle2 size={16} />}
                    {result.status === 'WRONG_ANSWER' && <XCircle size={16} />}
                    {result.status === 'TIME_LIMIT_EXCEEDED' && <Clock size={16} />}
                    {result.status === 'RUNTIME_ERROR' && <AlertTriangle size={16} />}
                    {result.status === 'PARTIAL' && <AlertTriangle size={16} />}
                    <span className="text-sm font-bold tracking-wide">{result.status.replace(/_/g, ' ')}</span>
                  </div>

                  <div className="text-sm text-gray-400 mb-4">
                    Score: <span className="text-white font-medium">{result.score}%</span> ({result.earnedPoints}/{result.totalPoints} points)
                  </div>

                  <div className="space-y-2">
                    {result.details.map((detail: any, idx: number) => (
                      <div key={idx} className="bg-white/5 rounded p-3 text-sm flex items-start gap-3">
                        {detail.passed ? (
                          <CheckCircle2 className="text-green-500 mt-0.5 shrink-0" size={16} />
                        ) : (
                          <XCircle className="text-red-500 mt-0.5 shrink-0" size={16} />
                        )}
                        {detail.isHidden ? (
                          <span className="text-gray-400 italic">Hidden Test Case</span>
                        ) : (
                          <div className="grid grid-cols-[80px_1fr] gap-1 w-full">
                            <span className="text-gray-500">Input:</span>
                            <code className="text-gray-300">{detail.input}</code>
                            <span className="text-gray-500">Expected:</span>
                            <code className="text-gray-300">{detail.expected}</code>
                            {!detail.passed && detail.actual && (
                              <>
                                <span className="text-red-400">Actual:</span>
                                <code className="text-red-400">{detail.actual}</code>
                              </>
                            )}
                            {!detail.passed && detail.error && (
                              <>
                                <span className="text-red-400">Error:</span>
                                <code className="text-red-400">{detail.error}</code>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                {/* Chart Area */}
                <div className="w-1/3 p-4 flex flex-col bg-[#010409]">
                   <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                     <Activity size={14} className="text-blue-500" /> 
                     Recent Scores
                   </h4>
                   <div className="flex-1 min-h-0">
                      {submissionHistory.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={submissionHistory} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis dataKey="submission" stroke="#ffffff50" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis domain={[0, 100]} stroke="#ffffff50" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#161B22', borderColor: '#ffffff10', fontSize: '12px', borderRadius: '6px' }}
                              itemStyle={{ color: '#3b82f6' }}
                              labelStyle={{ color: '#9ca3af' }}
                              formatter={(value: number) => [`${value}%`, 'Score']}
                              labelFormatter={(label: number) => `Submission ${label}`}
                            />
                            <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3, fill: '#3b82f6', strokeWidth: 0 }} activeDot={{ r: 5, strokeWidth: 0 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="h-full flex items-center justify-center text-xs text-gray-500 text-center">
                          Submit your code to see<br/>your progress over time
                        </div>
                      )}
                   </div>
                </div>
              </div>
            </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

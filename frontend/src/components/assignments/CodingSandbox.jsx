import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { Play, CheckCircle, XCircle, RotateCcw, Terminal, ChevronDown, ChevronUp } from 'lucide-react'
import Button from '../common/Button'
import Card from '../common/Card'

const defaultCode = `// Write your solution here
function twoSum(nums, target) {
  const map = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    
    map.set(nums[i], i);
  }
  
  return [];
}

// Test
console.log(twoSum([2, 7, 11, 15], 9));`

const testCases = [
  { input: 'nums = [2, 7, 11, 15], target = 9', expected: '[0, 1]', status: 'pending' },
  { input: 'nums = [3, 2, 4], target = 6', expected: '[1, 2]', status: 'pending' },
  { input: 'nums = [3, 3], target = 6', expected: '[0, 1]', status: 'pending' },
]

export default function CodingSandbox() {
  const [code, setCode] = useState(defaultCode)
  const [output, setOutput] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [showConsole, setShowConsole] = useState(true)
  const [results, setResults] = useState(testCases)

  const runCode = () => {
    setIsRunning(true)
    setOutput('Running tests...\n')
    
    setTimeout(() => {
      const newResults = results.map((tc, idx) => ({
        ...tc,
        status: idx === 2 ? 'failed' : 'passed',
        actual: idx === 2 ? '[1, 0]' : tc.expected,
      }))
      
      setResults(newResults)
      setOutput(
        `Test 1: PASSED ✓\n  Input: ${newResults[0].input}\n  Expected: ${newResults[0].expected}\n  Output: ${newResults[0].actual}\n\n` +
        `Test 2: PASSED ✓\n  Input: ${newResults[1].input}\n  Expected: ${newResults[1].expected}\n  Output: ${newResults[1].actual}\n\n` +
        `Test 3: FAILED ✗\n  Input: ${newResults[2].input}\n  Expected: ${newResults[2].expected}\n  Output: ${newResults[2].actual}\n\n` +
        `2/3 tests passed. Review your logic for edge cases.`
      )
      setIsRunning(false)
    }, 1500)
  }

  const resetCode = () => {
    setCode(defaultCode)
    setOutput('')
    setResults(testCases.map(tc => ({ ...tc, status: 'pending', actual: '' })))
  }

  return (
    <div className="space-y-4">
      {/* Problem Statement */}
      <Card>
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-white mb-1">Two Sum</h3>
            <p className="text-sm text-slate-400">
              Given an array of integers <code>nums</code> and an integer <code>target</code>, 
              return indices of the two numbers such that they add up to target.
            </p>
          </div>
          <span className="text-xs bg-yellow-500/10 text-yellow-400 px-2 py-1 rounded border border-yellow-500/20">
            Medium
          </span>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Editor */}
        <div className="bg-eduverse-surface border border-eduverse-border rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-eduverse-border bg-eduverse-dark">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-300">solution.js</span>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={resetCode} icon={RotateCcw}>
                Reset
              </Button>
              <Button variant="primary" size="sm" onClick={runCode} disabled={isRunning} icon={Play}>
                {isRunning ? 'Running...' : 'Run Code'}
              </Button>
            </div>
          </div>
          <Editor
            height="400px"
            defaultLanguage="javascript"
            value={code}
            onChange={setCode}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              padding: { top: 16 },
              scrollBeyondLastLine: false,
              automaticLayout: true,
            }}
          />
        </div>

        {/* Test Cases & Output */}
        <div className="space-y-4">
          {/* Test Cases */}
          <Card>
            <h4 className="text-sm font-semibold text-white mb-3">Test Cases</h4>
            <div className="space-y-2">
              {results.map((tc, idx) => (
                <div 
                  key={idx} 
                  className={`p-3 rounded-lg border ${
                    tc.status === 'passed' ? 'bg-green-500/5 border-green-500/20' :
                    tc.status === 'failed' ? 'bg-red-500/5 border-red-500/20' :
                    'bg-eduverse-dark border-eduverse-border'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">Test {idx + 1}</span>
                    {tc.status === 'passed' && <CheckCircle className="w-4 h-4 text-green-400" />}
                    {tc.status === 'failed' && <XCircle className="w-4 h-4 text-red-400" />}
                    {tc.status === 'pending' && <div className="w-4 h-4 rounded-full border-2 border-slate-600" />}
                  </div>
                  <div className="text-xs space-y-0.5">
                    <div className="text-slate-300">Input: <span className="text-white">{tc.input}</span></div>
                    <div className="text-slate-300">Expected: <span className="text-white">{tc.expected}</span></div>
                    {tc.actual && (
                      <div className="text-slate-300">Output: <span className={tc.status === 'failed' ? 'text-red-400' : 'text-green-400'}>{tc.actual}</span></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Console Output */}
          <Card className="flex-1">
            <div 
              className="flex items-center justify-between mb-2 cursor-pointer"
              onClick={() => setShowConsole(!showConsole)}
            >
              <h4 className="text-sm font-semibold text-white">Console Output</h4>
              {showConsole ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>
            {showConsole && (
              <div className="bg-black rounded-lg p-3 font-mono text-xs h-32 overflow-y-auto">
                <pre className="text-green-400 whitespace-pre-wrap">{output || 'Click "Run Code" to see output...'}</pre>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}


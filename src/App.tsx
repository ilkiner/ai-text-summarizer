import { useState } from 'react'
import './App.css'
import { summarizeText } from './api'

function App() {
  const [text, setText] = useState('')
  const [summary, setSummary] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleReset = () => {
    setText('')
    setSummary('')
    setError('')
    setCopied(false)
    setLoading(false)
  }

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0

  async function handleSummarize() {
    setLoading(true)
    setError('')
    setSummary('')
    try {
      const result = await summarizeText(text)
      setSummary(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(summary)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="app">
      <header className="hero">
        <span className="badge">AI Powered</span>
        <h1>Text Summarizer</h1>
        <p className="subtitle">Paste any text and get a concise AI-generated summary in seconds</p>
      </header>

      <main className="card">
        <div className="field">
          <div className="field-header">
            <label htmlFor="input-text">Your Text</label>
            <span className="counter">{wordCount} words · {text.length} chars</span>
          </div>
          <textarea
            id="input-text"
            placeholder="Paste your article, document, or any text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
          />
        </div>

        <button
          type="button"
          className={`btn-primary${loading ? ' btn-loading' : ''}`}
          onClick={handleSummarize}
          disabled={loading || !text.trim()}
        >
          {loading ? (
            <><span className="spinner" />Summarizing...</>
          ) : (
            'Summarize'
          )}
        </button>
        {(text || summary || error) && (
          <button className='reset-btn' type="button" onClick={handleReset}>
            Reset
          </button>
        )}

        {error && (
          <div className="error-box">
            <strong>Error:</strong> {error}
          </div>
        )}

        {summary && (
          <div className="result">
            <div className="result-header">
              <h2>Summary</h2>
              <button className="btn-copy" onClick={handleCopy}>
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <p>{summary}</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App

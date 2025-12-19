import { useState } from 'react'
import './App.css'

const MAX_REFERENCE_DIGITS = 16

const formatReference = (rawDigits: string) => {
  const chunks = rawDigits.match(/.{1,4}/g)
  return chunks ? chunks.join('.') : ''
}

function App() {
  const [referenceDigits, setReferenceDigits] = useState('')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  )

  const formattedReference = formatReference(referenceDigits)

  const handleReferenceChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const nextDigits = event.target.value
      .replace(/\D/g, '')
      .slice(0, MAX_REFERENCE_DIGITS)
    setReferenceDigits(nextDigits)
    setCopyStatus('idle')
  }

  const handleCopy = async () => {
    if (!referenceDigits) {
      return
    }

    try {
      await navigator.clipboard.writeText(referenceDigits)
      setCopyStatus('copied')
      window.setTimeout(() => setCopyStatus('idle'), 1800)
    } catch {
      setCopyStatus('error')
      window.setTimeout(() => setCopyStatus('idle'), 2200)
    }
  }

  const copyMessage =
    copyStatus === 'copied'
      ? 'Copied to clipboard.'
      : copyStatus === 'error'
        ? 'Copy failed. Try again.'
        : ''

  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">Automation Helpers</p>
        <h1>Payment Reference Cleaner</h1>
        <p className="lead">
          Paste a formatted reference and grab the plain digits in one click.
        </p>
      </header>

      <section className="panel">
        <div className="field">
          <label htmlFor="reference">Payment reference</label>
          <input
            id="reference"
            name="reference"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="0000.0000.0000.0000"
            value={formattedReference}
            onChange={handleReferenceChange}
          />
          <div className="hint">
            16 digits total · {referenceDigits.length}/{MAX_REFERENCE_DIGITS}{' '}
            captured
          </div>
        </div>

        <div className="field">
          <label htmlFor="referencePlain">Plain digits</label>
          <div className="output-row">
            <input
              id="referencePlain"
              name="referencePlain"
              type="text"
              readOnly
              value={referenceDigits}
              placeholder="Digits will appear here"
            />
            <button
              type="button"
              onClick={handleCopy}
              disabled={!referenceDigits}
            >
              Copy
            </button>
          </div>
          {copyMessage ? (
            <div className={`copy-status ${copyStatus}`}>{copyMessage}</div>
          ) : null}
        </div>
      </section>
    </div>
  )
}

export default App

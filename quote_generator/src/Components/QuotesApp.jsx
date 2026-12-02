import {useState, useEffect, useCallback} from 'react'

const QuotesApp = () => {
    
    const [showFav, setShowFav] = useState(false);
    const [favQuotes, setFavQuotes] = useState(() => {
        try {
            const saved = localStorage.getItem('favoriteQuotes')
            if (!saved) return []

            const parsed = JSON.parse(saved)
            return Array.isArray(parsed)
                ? parsed.filter(
                    (quote) =>
                        typeof quote?.text === 'string' &&
                        typeof quote?.author === 'string'
                )
                : []
        } catch (error) {
            console.error('Could not load favorite quotes:', error)
            return []
        }
    })
    const [Quotes, setQuotes] = useState({ text: '', author: '' })
    const [quoteError, setQuoteError] = useState('')

    // const [Quotes, setQuotes] = useState({
    //     text:"I'm the God, God is great!",
    //     author:"Unkown"
    // })

    const toggleFav = () =>{
        setShowFav(!showFav);
    };

    const addToFav = () => {
        if (!Quotes.text) return

        setFavQuotes((current) => {
            const alreadySaved = current.some(
                (quote) =>
                    quote.text === Quotes.text &&
                    quote.author === Quotes.author
            )
            return alreadySaved ? current : [...current, Quotes]
        })
    }

    const fetchnewQuote = useCallback(async () => {
        setQuoteError('')

        try {
            const response = await fetch('/api/quotes/random')
            if (!response.ok) {
                throw new Error(`Quote request failed: ${response.status}`)
            }

            const data = await response.json()
            if (typeof data.quote !== 'string' ||
                typeof data.author?.name !== 'string') {
                throw new Error('Unexpected quote API response')
            }

            setQuotes({ text: data.quote, author: data.author.name })
        } catch (error) {
            console.error('Could not fetch a quote:', error)
            setQuoteError('Could not load a quote. Try again.')
        }
    }, [])

    useEffect(() => {
        void fetchnewQuote()
    }, [fetchnewQuote])

    useEffect(() => {
        try {
            localStorage.setItem('favoriteQuotes', JSON.stringify(favQuotes))
        } catch (error) {
            console.error('Could not save favorite quotes:', error)
        }
    }, [favQuotes])

  return (
    <div className='container'>
        <div className="quotes-app">
            <h1 className="app-heading">Quote.</h1>
            <i className="bx bxs-heart fav-icon" onClick={toggleFav}></i>
            <div className="quote">
                <i className="bx bxs-quote-alt-left left-quote"></i>
                <p className="quote-text">{Quotes.text || 'Loading quote...'}</p>
                {Quotes.author && <p className="quote-author">- {Quotes.author}</p>}
                {quoteError && <p role="alert">{quoteError}</p>}
                <i className="bx bxs-quote-alt-right right-quote"></i>
            </div>
            <div className="circles">
                <div className="circle-1"></div>    
                <div className="circle-2"></div>
                <div className="circle-3"></div>
                <div className="circle-4"></div>
            </div>
            <div className="buttons">
                <button className="btn btn-new" onClick={fetchnewQuote}>New Quote</button>
                <button className="btn btn-fav" onClick={addToFav}>Add to favorites</button>
            </div>
            {
                showFav && (
                    <div className="favorites">
                <button className="btn-close" onClick={toggleFav}>
                    <i className="bx bx-x"></i>
                </button>
                {favQuotes.map((quote, index) => (
                    <div className="fav-quote" key={index}>
                        <div className="fav-quote-delete">
                            <i className="bx bx-x-circle" onClick={() =>{
                                const updatedFavQuotes = favQuotes.filter((item, i) => i !== index);
                                setFavQuotes(updatedFavQuotes);
                            }}></i>
                        </div>
                        <div className="fav-quote-content" >
                            <div className="fav-quote-text">
                                {quote.text}    
                            </div>
                            <div className="fav-quote-author">
                                - {quote.author}
                            </div>
                        </div>
                    </div>   
                    ))}
            </div>
            )
            }
            
        </div>
    </div>
  )
}

export default QuotesApp
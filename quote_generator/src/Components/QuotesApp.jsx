import {useState} from 'react'

const QuotesApp = () => {

    const [Quotes, setQuotes] = useState({
        text:"I'm the God, God is great!",
        author:"Unkown"
    })

    const [showFav, setShowFav] = useState(false);
    const [favQuotes, setFavQuotes] = useState([]);

    const toggleFav = () =>{
        setShowFav(!showFav);
    };

    const addToFav = () =>{
        const isAlreadyFav = favQuotes.some((quote) => quote.text === Quotes.text && quote.author === Quotes.author);
        if (!isAlreadyFav) {
           setFavQuotes([...favQuotes, Quotes]);
        }
    }

    const fetchnewQuote = async () =>{
        const url = 'api/quotes/random';
        const response = await fetch(url);
        const data = await response.json();
        setQuotes({
            text:data.quote,
            author:data.author.name,
        })
    }
  return (
    <div className='container'>
        <div className="quotes-app">
            <h1 className="app-heading">Quote.</h1>
            <i className="bx bxs-heart fav-icon" onClick={toggleFav}></i>
            <div className="quote">
                <i className="bx bxs-quote-alt-left left-quote"></i>
                <p className="quote-text">{Quotes.text}</p>
                <p className="quote-author">- {Quotes.author}</p>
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
import {useState} from 'react'

const QuotesApp = () => {

    const [Quotes, setQuotes] = useState({
        text:"I'm the God, God is great!",
        author:"Unkown"
    })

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
            <i className="bx bxs-heart fav-icon"></i>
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
                <button className="btn btn-fav">Add to favroties</button>
            </div>
        </div>
    </div>
  )
}

export default QuotesApp
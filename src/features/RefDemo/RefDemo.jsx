import { useEffect, useRef } from "react";

function RefDemo(){
    const inputRef = useRef(null);
    const bottomRef = useRef(null);

    useEffect(()=>{
        inputRef.current.focus();
    }, [])

    const scrollToBottom = ()=>{
        bottomRef.current.scrollIntoView({behavior: "smooth"});
    }

    return (
        <div className="container my-5">
            <h4 className="mb-4">useRef Demo</h4>

            <input ref={inputRef} type="text" className="form-control" placeholder="I get focused on load" />

            <div className="text-center mt-4">
                <button type="button" onClick={scrollToBottom} className="btn btn-success">Scroll to bottom</button>
            </div>

            <div style={{height: "400px"}}></div>

            <div ref={bottomRef} className="alert alert-info text-center">
                You have reached the bottom
            </div>
        </div>
    )
}

export default RefDemo
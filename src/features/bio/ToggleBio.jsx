import { useState } from "react";

function ToggleBio(){

    const [showBio, setShowBio] = useState(false);
    const bio = "Hi, i am Ibn Issa, a React Enthusiast";

    return (
        <div className="card p-4 shadow-sm text-center">
            <h4 className="mb-3">About Me</h4>
            <button className="btn btn-info mb-3" onClick={()=> setShowBio(!showBio)}>
                {showBio ? "Hide Bio": "Show Bio"}
            </button>
            {showBio ? (
                <p className="text-muted">{bio}</p>
            ): (
                <p className="text-muted">Click the button to learn more</p>
            )
            }
        </div>
    )
}

export default ToggleBio
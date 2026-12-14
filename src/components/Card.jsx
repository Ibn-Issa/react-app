function Card({title, desc, emoji, showExtra}){
    return (
        <div className="card shadow-sm p-3 mb-3">
            <div className="card-body">
                <div className="card-title card-primary">
                    {emoji && <span className="me-2">{emoji}</span>}
                    {title}
                </div>
                <p className="card-text">{desc}</p>
                {showExtra && (
                    <p className="text-muted small">
                      ✅ You are seeing extra details because showExtra is set to true
                    </p>
                )}
            </div>
        </div>
    )
}

export default Card
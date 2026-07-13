const RatingStars = ({ rate, count, className="rating"}) => {
    return (
        <div className={className}>
            <span className="stars">
                {"⭐".repeat(Math.round(rate))}
            </span>
            <span className="rating-count">
                ({count})
            </span>
        </div>
    )
}
export default RatingStars;
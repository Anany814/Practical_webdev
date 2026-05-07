import { useState } from 'react'
import '../LikeButton.css'

function LikeButton() {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <button
      type="button"
      className="like-button"
      onClick={() => setIsLiked(!isLiked)}
    >
      {isLiked ? '❤️' : '🤍'}
    </button>
  )
}

export default LikeButton

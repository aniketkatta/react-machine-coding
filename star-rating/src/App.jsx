import { useState } from 'react'
import StarRating from "./component/StarRating.jsx"
function App() {

  return (
    <div>
      <StarRating maxrating={5} />
    </div>
  )
}

export default App

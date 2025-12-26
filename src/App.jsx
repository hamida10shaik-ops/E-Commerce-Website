import React from "react";
import { Suspense } from "react";
function App(){
  var Home =React.lazy(()=>import("./Home"))

  return(
    <div>

<Suspense fallback ={<h1 id="h1">Loading....</h1>}>
<Home/>
</Suspense>
    </div>
  )
}
export default App
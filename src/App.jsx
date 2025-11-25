import "./App.css"

function EmployeeAward({name, years}){
  return(
    <div className="card">
    <h1>{name}</h1>
    <p>Years at company: {years}</p>
    <p>{years >= 5 ? "Eligible for Long Service Award 🎉": "Not Eligible"}</p>
    </div>
    
  
  )
}




function App() {

  return (
    <div>
      <strong>Employee Awards</strong>
      <EmployeeAward name={"Alice Tan"} years={2}/>
      <EmployeeAward name={"Ben Wong"} years={6}/>
      <EmployeeAward name={"Chloe Lim"} years={10}/>
      <EmployeeAward name={"Daniel Lee"} years={4}/>
    </div>
  )
}

export default App

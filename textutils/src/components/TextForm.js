import React, {useState} from 'react'


export default function TextForm(props) {
  const handleUpClick = ()=>{
    // console.log("Uppercase was clicked: " + text);
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("Converted to uppercase!", "success");
  }
  
  const handleLowClick = ()=>{
    // console.log("Uppercase was clicked: " + text);
    let newText = text.toLowerCase();
    setText(newText)
    props.showAlert("Converted to lowercase!", "success");
  }
  
  const handleAltClick = ()=>{
    // console.log("Uppercase was clicked: " + text);
    let newText = text
    .split("") // Split the string into an array of individual characters
    .map((char, index) => {
      // if the index is even, make it lowercase; if odd, make it uppercase
      return index % 2 === 0 ?  char.toLowerCase() : char.toUpperCase();
    })
    .join(""); // Join the array back into a single string
    
    setText(newText)
    props.showAlert("Converted to alternatingcase!", "success");
  }
  
  const handleClearClick = ()=>{
    // console.log("Uppercase was clicked: " + text);
    let newText = '';
    setText(newText)
    props.showAlert("Cleared Text!", "success");
  }  

  const handleOnChange = (event)=>{
    // console.log("On change");
    setText(event.target.value);
  }


  const [text, setText] = useState('');
  // text = "new text"; // Wrong way to change the state
  // setText = ("new text"); // Correct way to change the state
  return (
    <>
    <div className='container' style={{color:props.mode==='dark'?'white':'black'}}>
    <h1 >{props.heading}</h1>
    <div className="mb-3">
    {/* <label for="myBox" class="form-label">Example textarea</label> */}
    <textarea className="form-control" value = {text} onChange={handleOnChange} style={{backgroundColor:props.mode==='light'?'white':'grey', color:props.mode==='dark'?'white':'black'}} id="myBox" rows="8"></textarea>
    </div>
    <button className="btn btn-primary mx-1" onClick={handleUpClick}  >Convert to Uppercase</button>
    <button className="btn btn-primary mx-1" onClick={handleLowClick}  >Convert to Lowercase</button>
    <button className="btn btn-primary mx-1" onClick={handleAltClick}  >Convert to AlTeRnAtInGcAsE</button>
    <button className="btn btn-primary mx-1" onClick={handleClearClick}  >Clear Text</button>
    </div>
    <div className="container my-3" style={{color:props.mode==='dark'?'white':'black'}}>
      <h2>Your text summary</h2>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").length } minutes read </p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter something to preview"}</p>
    </div>
    </>
  )
}

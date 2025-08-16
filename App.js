const heading = React.createElement("h1", {id:"heading", xyz:"raghu"},"RAGHU REACT RENDER IN CROSS ORGIN JS");
const root = ReactDOM.createRoot(document.getElementById("root"))
console.log(root) // This is an normal JS object - ReactDOM.createElement
 root.render(heading) // This render will convert OBJECT into HTML Element.


// RENDER NESTED DIV USING REACT CDN :

{/* <div id ="parent">
    <div id ="child">
        <h1>content</h1>
        <h2>content</h2>
    </div>
     <div id ="child">
        <h1>content</h1>
        <h2>content</h2>
    </div>
</div> */}
const parent = React.createElement("div",{id: "parent"},
    [React.createElement("div", {id : "child"},[
        React.createElement("h1", {id : "heading"},    
        " THIS IS h1 tag inside CHILD div"),
        React.createElement("h2", {id : "head2"},    
        " THIS IS h2 tag inside CHILD div")]),
        React.createElement("div", {id : "child2"},[
            React.createElement("h1", {id : "heading"},    
            " THIS IS h1 tag inside CHILD div"),
            React.createElement("h2", {id : "head2"},    
            " THIS IS h2 tag inside CHILD div")])]
);
console.log(parent) // This is an normal JS object - ReactDOM.createRoot

root.render(parent) 
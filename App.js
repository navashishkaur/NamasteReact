/*
<div id="parent">
    <div id="child">
        <h1> </h1>   to create this nested structure in react
        <h2> </h2> //sibling of h1
    </div>
     <div id="child2">
        <h1> </h1>   to create this nested structure in react
        <h2> </h2> //sibling of h1
    </div>
</div>
*/
//reactElement is creating object
const parent=React.createElement("div",{id:"parent"},
            [ React.createElement("div",{id:"child"},
            [React.createElement('h1',{id:"nestedHeading"},"I am in nested h1 tag"),
            React.createElement('h2',{id:"nestedHeading"},"I am sibling of h1 tag")]),
            React.createElement("div",{id:"child2"},
            [React.createElement('h1',{id:"nestedHeading"},"I am in nested h1 tag"),
            React.createElement('h2',{id:"nestedHeading"},"I am sibling of h1 tag")])]
            );//create array of children
const heading= React.createElement("h1",{id:"heading"},"Hello React from APP.js");
const root= ReactDOM.createRoot(document.getElementById('root'));
root.render(heading);//object
console.log(heading);
root.render(parent);
console.log(parent);
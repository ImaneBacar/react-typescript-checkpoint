import React, { JSX } from 'react'; 

type GreetingProps = {
    name:string;
}
const Greeting = ({ name }:GreetingProps) :JSX.Element => { 

return <div>Hello, {name} !</div>;

};

export default Greeting;

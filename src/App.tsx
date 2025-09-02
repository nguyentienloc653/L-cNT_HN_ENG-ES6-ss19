import { Component } from "react";
import Ex1 from "./component/Ex1";
import Ex3 from "./component/Ex3";
import Ex4 from "./component/Ex4";
import Ex5 from "./component/Ex5";
import Ex6 from "./component/Ex6";
import Ex8 from "./component/Ex8";

export default class App extends Component {
  render() {
    return (
      <div>
        <Ex1 />
        <Ex3 />
        <Ex4 />
        <Ex5 />
        <Ex6 />
        <Ex8 />
      </div>
    );
  }
}

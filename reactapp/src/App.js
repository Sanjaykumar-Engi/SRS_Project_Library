import React from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import BookProvider from "./context/BookContext";

import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import BookDetails from "./components/BookDetails";
import UpdateAvailability from "./components/UpdateAvailability";

function App() {
  return (
    <BookProvider>
      <BrowserRouter>
        <Switch>
          <Route exact path="/" component={BookList} />
          <Route path="/add" component={AddBook} />
          <Route path="/book/:id" component={BookDetails} />
          <Route path="/update/:id" component={UpdateAvailability} />
        </Switch>
      </BrowserRouter>
    </BookProvider>
  );
}

export default App;

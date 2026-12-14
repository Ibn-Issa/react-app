import Navbar from "./components/Navbar";
import AppHeader from "./components/AppHeader";
import Card from "./components/Card";
import Button from "./components/Button";
import UserCard from "./components/UserCard";
import LikeCard from "./features/like/LikeCard";
import ToggleBio from "./features/bio/ToggleBio";
import CounterApp from "./features/counter/CounterApp";
import GreetingApp from "./features/greeting/GreetingApp";
import NameContainer from "./features/greeting/NameContainer";
import ProductCard from "./products/ProductCard";
import { useState } from "react";
import StatusBanner from "./components/StatusBanner";
import ToggleCard from "./components/ToggleCard";
import PasswordInput from "./components/PasswordInput";
import BasicForm from "./features/forms/BasicForm";
import MultipleFieldForm from "./features/forms/MultipleFieldForm";
import ValidatedForm from "./features/forms/ValidatedForm";
import FeedbackForm from "./features/feedback/FeedbackForm";
import UserList from "./components/UserList";
import DigitalClock from "./features/clock/DigitalClock";
import ThemeToggle from "./features/theme/ThemeToggle";
import RefDemo from "./features/RefDemo/RefDemo";

const username = "Ibn Issa";
const day = new Date().toLocaleDateString();
function App() {
  const footer = (
    <footer>
      <p>Developed by Ibn Issa</p>
    </footer>
  );

  // List of users
  const users = [
    {
      name: "Manish sha",
      age: 26,
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Dev Patel",
      age: 30,
      image: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      name: "Rahul Singh",
      age: 27,
      image: "https://randomuser.me/api/portraits/women/46.jpg",
    },
  ];

  // List of products
  const products = [
    {
      id: 1,
      title: "Wireless Headphone",
      price: 200,
      status: "active",
      image: "https://picsum.photos/300/200?random=1",
    },
    {
      id: 2,
      title: "Mouse",
      price: 100,
      status: "soldout",
      image: "https://picsum.photos/300/200?random=2",
    },
    {
      id: 3,
      title: "Smart Phone",
      price: 300,
      status: "active",
      image: "https://picsum.photos/300/200?random=3",
    },
  ];

  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState("all");
  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((product) => product.status === filter);

  return (
    <>
      <Navbar />
      <AppHeader />
      <div className="container my-3">
        <div className="row justify-content-center">
          <div className="col-md-4">
            <Card
              title="React is component-based"
              desc="Build UIs from small, reusable pieces"
              emoji="😁😅"
              showExtra={true}
            />
          </div>
          <div className="col-md-4">
            <Card
              title="Props make components flexible"
              desc="Send dynamic data to customize each instance"
              emoji="😂"
              showExtra={false}
            />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <Button text="Learn More" variant="primary" />
            <Button text="Delete" variant="danger" />
            <Button text="Submit" variant="success" />
          </div>
        </div>

        <div className="row justify-content-center my-3">
          {users.map(({ name, age, image }, index) => {
            return (
              <div className="col-md-3" key={index}>
                <UserCard name={name} age={age} image={image} />
              </div>
            );
          })}
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <LikeCard />
          </div>
        </div>

        <div className="row justify-content-center my-3">
          <div className="col-md-6">
            <ToggleBio />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-4">
            <CounterApp />
          </div>
        </div>

        <div className="row justify-content-center my-3">
          <div className="col-md-6">
            <GreetingApp />
          </div>
        </div>

        <div className="row justify-content-center my-3">
          <div className="col-md-6">
            <NameContainer />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <h4 className="text-center mb-4">Featured Products</h4>
          </div>
        </div>

        <div className="row justify-content-center">
          {products.map(({ id, title, price, image }) => {
            return (
              <div className="col-md-4" key={id}>
                <ProductCard
                  title={title}
                  price={price}
                  image={image}
                  active={selectedId === id}
                  onClick={() => setSelectedId(id)}
                />
              </div>
            );
          })}
        </div>

        <div className="row justify-content-center">
          <div className="col text-center mt-3">
            <button
              className="btn btn-secondary"
              onClick={() => setSelectedId(null)}
            >
              Reset Selection
            </button>
          </div>
        </div>

        <div className="row justify-content-center my-3">
          <div className="col-md-6">
            <StatusBanner />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col text-center">
            <h4 className="text-center mb-4">Filter Products</h4>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col">
            <div className="text-center mb-3">
              <button
                className={`btn btn-outline-dark mx-1 ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={`btn btn-outline-success mx-1 ${filter === "active" ? "active" : ""}`}
                onClick={() => setFilter("active")}
              >
                Active
              </button>
              <button
                className={`btn btn-outline-danger mx-1 ${filter === "soldout" ? "soldout" : ""}`}
                onClick={() => setFilter("soldout")}
              >
                Sold-Out
              </button>
            </div>
          </div>
        </div>

        <div className="row justify-content-center my-3">
          {filteredProducts.map(({ id, title, price, status, image }) => {
            return (
              <div className="col-md-4" key={id}>
                <ProductCard
                  title={title}
                  price={price}
                  status={status}
                  image={image}
                />
              </div>
            );
          })}
        </div>

        <div className="row justify-content-center my-3">
          <div className="col-md-6">
            <ToggleCard />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <PasswordInput />
          </div>
        </div>

        <div className="row justify-content-center my-3">
          <div className="col-md-6">
            <BasicForm />
          </div>
        </div>

        <div className="row justify-content-center my-3">
          <div className="col-md-6">
            <MultipleFieldForm />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <ValidatedForm />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <FeedbackForm />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <UserList />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <DigitalClock />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <ThemeToggle />
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <RefDemo />
          </div>
        </div>
      </div>

      <p>Hello, {username}</p>
      <p>Today is {day}</p>
      {footer}
    </>
  );
}

export default App;

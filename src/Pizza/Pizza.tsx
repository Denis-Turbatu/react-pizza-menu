import "./Pizza.css";
import type { PizzaType } from "../Menu/Menu.tsx";

function Pizza(pizzaDesc: PizzaType) {
  console.log(pizzaDesc.pizzaDesc.photoName);
  return (
    <>
      <img src={pizzaDesc.pizzaDesc.photoName} alt={pizzaDesc.pizzaDesc.name} />
      <h1>{pizzaDesc.pizzaDesc.name}</h1>
      <p>{pizzaDesc.pizzaDesc.ingredients}</p>
      <p>{pizzaDesc.pizzaDesc.price}</p>
      <p>{pizzaDesc.pizzaDesc.soldOut ? "Available" : "Sold Out"}</p>
    </>
  );
}
export default Pizza;

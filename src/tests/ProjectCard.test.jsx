import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "../components/ProductCard";

test("renders product details correctly", () => {
  const product = { name: "Laptop", price: 50000 };
  render(<ProductCard product={product} onAddToCart={() => {}} />);

  expect(screen.getByText("Laptop")).toBeInTheDocument();
  expect(screen.getByText("Price: ₹50000")).toBeInTheDocument();
});

test("calls onAddToCart when button clicked", () => {
  const product = { name: "Laptop", price: 50000 };
  const mockFn = jest.fn();

  render(<ProductCard product={product} onAddToCart={mockFn} />);
  fireEvent.click(screen.getByText("Add to Cart"));

  expect(mockFn).toHaveBeenCalledTimes(1);
});
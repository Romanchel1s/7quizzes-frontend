import { act } from "react-dom/test-utils";
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

import Button from "../shared/ui/button/Button";

describe("Button component tests", () => {
  test("render correct", () => {
    const { getByText } = render(
      <Button className="button" disabled={false}>
        Test button
      </Button>
    );
    expect(getByText("Test button")).toBeInTheDocument();
  });

  test("enabled click correct", () => {
    const mockOnClick = vi.fn();
    const { getByText } = render(
      <Button className="button" disabled={false} onClick={mockOnClick}>
        Test button
      </Button>
    );

    act(() => {
      fireEvent.click(getByText("Test button"));
    });

    expect(getByText("Test button")).toBeInTheDocument();
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  test("disabled click correct", () => {
    const mockOnClick = vi.fn();
    const { getByText } = render(
      <Button className="button" disabled={true} onClick={mockOnClick}>
        Test button
      </Button>
    );

    act(() => {
      fireEvent.click(getByText("Test button"));
    });

    expect(getByText("Test button")).toBeInTheDocument();
    expect(mockOnClick).toHaveBeenCalledTimes(0);
  });
  test("disabled button has correct modifier class", () => {
    const { getByText } = render(
      <Button className="button-test" disabled={true}>
        Test button
      </Button>
    );

    const button = getByText("Test button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("button--disabled");
    expect(button).toHaveClass("button-test");
  });
});

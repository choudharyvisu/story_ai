import React from "react";
import { render, screen } from "@testing-library/react";

import { EmptyState } from "@/components/empty-state";
import { Progress } from "@/components/ui/progress";

describe("ui components", () => {
  it("renders empty states with copy", () => {
    render(<EmptyState title="No projects" description="Create one to begin." />);
    expect(screen.getByText("No projects")).toBeInTheDocument();
    expect(screen.getByText("Create one to begin.")).toBeInTheDocument();
  });

  it("renders progress width", () => {
    const { container } = render(<Progress value={60} />);
    const bar = container.querySelectorAll("div")[1] as HTMLDivElement;
    expect(bar.style.width).toBe("60%");
  });
});

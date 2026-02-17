import { describe, it, expect, mock } from "bun:test";

// Mock lucide-react module before importing services
mock.module("lucide-react", () => {
  return {
    Scissors: () => null,
    Sparkles: () => null,
    Heart: () => null,
    Star: () => null,
  };
});

describe("Services Data", async () => {
  // Dynamically import services to ensure mock is applied first
  const { services } = await import("./services");

  it("should be an array of services", () => {
    expect(Array.isArray(services)).toBe(true);
    expect(services.length).toBeGreaterThan(0);
  });

  it("should have correct properties for each service", () => {
    services.forEach((service) => {
      expect(service).toHaveProperty("name");
      expect(service).toHaveProperty("price");
      expect(service).toHaveProperty("duration");
      expect(service).toHaveProperty("icon");
    });
  });

  it("should have correctly formatted duration strings", () => {
    // Regex to match "60 min", "120 min", etc.
    const durationRegex = /^\d+ min$/;
    services.forEach((service) => {
      expect(service.duration).toMatch(durationRegex);
    });
  });

  it("should have specific known services with correct durations", () => {
    const corte = services.find((s) => s.name === "Corte y Peinado");
    expect(corte).toBeDefined();
    expect(corte?.duration).toBe("60 min");

    const coloracion = services.find((s) => s.name === "Coloración");
    expect(coloracion).toBeDefined();
    expect(coloracion?.duration).toBe("120 min");
  });
});

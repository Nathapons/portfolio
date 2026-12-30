import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CertificateList from "@/components/CertificateList";
import certificates from "@/data/Certificate.json";

describe("certificate cards", () => {
    it("certificate-title-color: shows titles in black on the light card", () => {
        render(<CertificateList isComp />);

        const title = screen.getByRole("heading", { name: certificates[0].title });

        expect(title.style.color).toBe("black");
    });
});

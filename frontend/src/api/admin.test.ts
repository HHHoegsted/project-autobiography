import { describe, expect, it, vi } from "vitest";
import {
  createAdminEducation,
  fetchAdminEducation,
  formatAdminError,
  loginAdmin,
} from "./admin";

describe("formatAdminError", () => {
  it("preserves backend error messages", () => {
    expect(
      formatAdminError("Administration authentication is not configured"),
    ).toBe("Administration authentication is not configured");
  });

  it("formats FastAPI validation details without object coercion", () => {
    expect(
      formatAdminError([
        {
          loc: ["body", "password"],
          msg: "String should have at least 1 character",
        },
      ]),
    ).toBe("Password is required.");
  });

  it("uses a safe fallback for unknown errors", () => {
    expect(formatAdminError({ unexpected: true })).toBe(
      "Administration request failed.",
    );
  });
});

describe("loginAdmin", () => {
  it("surfaces structured login errors as readable messages", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({
          detail: [
            {
              loc: ["body", "password"],
              msg: "String should have at least 1 character",
            },
          ],
        }),
      }),
    );

    await expect(loginAdmin("admin", "")).rejects.toThrow(
      "Password is required.",
    );
  });
});

describe("education administration", () => {
  it("loads education records from the authenticated endpoint", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          items: [
            {
              id: "education-1",
              title: "Databaser",
              category: "MODULE",
              group_label: "Akademiuddannelse i IT",
              date_value: "2018-06-14",
              date_precision: "DAY",
              period_start: null,
              period_end: null,
              display_order: 10,
              publication_status: "DRAFT",
              source_document_reference: null,
            },
          ],
        }),
      }),
    );

    await expect(fetchAdminEducation()).resolves.toMatchObject([
      {
        title: "Databaser",
        category: "MODULE",
        group_label: "Akademiuddannelse i IT",
      },
    ]);
  });

  it("posts a new education record", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        id: "education-1",
        title: "Laborant",
        description_da: null,
        description_en: null,
        category: "EDUCATION",
        group_label: null,
        date_value: "2006-08-01",
        date_precision: "MONTH",
        period_start: null,
        period_end: null,
        display_order: 0,
        publication_status: "DRAFT",
        source_document_reference: null,
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await createAdminEducation({
      title: "Laborant",
      description_da: null,
      description_en: null,
      category: "EDUCATION",
      group_label: null,
      date_value: "2006-08-01",
      date_precision: "MONTH",
      period_start: null,
      period_end: null,
      display_order: 0,
      publication_status: "DRAFT",
      source_document_reference: null,
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/v1/admin/education",
      expect.objectContaining({ method: "POST" }),
    );
  });
});
